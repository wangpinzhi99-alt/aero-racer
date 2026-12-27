import Peer, { type DataConnection } from "peerjs";
import { sanitizeCarMods } from "./mods";
import type { CarModConfig, MapId, MpPlayerInfo, MpRacerSnapshot, SpeedPresetId, VehicleId } from "./types";

export const DEFAULT_MP_PLAYERS = 16;
export const MAX_MP_PLAYERS = 20;

const PEER_PREFIX = "aeroracer-v5-";
const PEER_OPTIONS = {
  config: {
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" }
    ]
  }
};

export interface MpCallbacks {
  onStatus: (msg: string) => void;
  onRosterChange: (roster: MpPlayerInfo[], isHost: boolean, myId: string, maxPlayers: number) => void;
  onRoomCreated: (code: string) => void;
  onDisconnectedToMenu: () => void;
  onStartRace: (roster: MpPlayerInfo[], mapId: MapId, speedPreset: SpeedPresetId) => void;
  onRemoteState: (id: string, snapshot: MpRacerSnapshot) => void;
  onRemoteFinish: (id: string, finishTime: number) => void;
  onPeerLeftDuringRace: (id: string) => void;
  isInMenu: () => boolean;
}

export class MultiplayerManager {
  active = false;
  isHost = false;
  roomCode = "";
  myId = "";
  maxPlayers = DEFAULT_MP_PLAYERS;
  roster: MpPlayerInfo[] = [];

  private peer: Peer | null = null;
  private hostConn: DataConnection | null = null;
  private guestConns = new Map<string, DataConnection>();
  private syncAccum = 0;
  private readonly cb: MpCallbacks;

  constructor(cb: MpCallbacks) {
    this.cb = cb;
  }

  private generateRoomCode(): string {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }

  resetSyncTimer(): void {
    this.syncAccum = 0;
  }

  setMaxPlayers(limit: number): void {
    const clamped = Math.max(2, Math.min(MAX_MP_PLAYERS, Math.round(limit)));
    this.maxPlayers = Math.max(clamped, this.roster.length);
    if (this.active && this.isHost && this.cb.isInMenu()) {
      this.cb.onRosterChange(this.roster, true, this.myId, this.maxPlayers);
      this.cb.onStatus(`房間人數上限已調整為 ${this.maxPlayers} 人（目前 ${this.roster.length} / ${this.maxPlayers} 人）。`);
      this.broadcastFromHost({
        type: "LOBBY_UPDATE",
        roster: this.roster,
        maxPlayers: this.maxPlayers
      });
    }
  }

  leave(): void {
    if (this.hostConn) {
      try { this.hostConn.close(); } catch { /* ignore */ }
    }
    this.guestConns.forEach((conn) => {
      try { conn.close(); } catch { /* ignore */ }
    });
    this.guestConns.clear();
    if (this.peer) {
      try { this.peer.destroy(); } catch { /* ignore */ }
    }
    this.active = false;
    this.isHost = false;
    this.roomCode = "";
    this.myId = "";
    this.peer = null;
    this.hostConn = null;
    this.roster = [];
  }

  broadcastFromHost(payload: unknown): void {
    this.guestConns.forEach((conn) => {
      if (conn.open) {
        try { conn.send(payload); } catch { /* ignore */ }
      }
    });
  }

  createRoom(
    myName: string,
    vehicleId: VehicleId,
    paintId: string,
    mods?: CarModConfig,
    maxPlayers = DEFAULT_MP_PLAYERS
  ): void {
    this.leave();
    this.isHost = true;
    this.active = true;
    this.maxPlayers = Math.max(2, Math.min(MAX_MP_PLAYERS, Math.round(maxPlayers)));
    this.roomCode = this.generateRoomCode();
    const peerId = PEER_PREFIX + this.roomCode;
    this.myId = peerId;
    this.cb.onStatus("正在建立連線房間...");

    const peer = new Peer(peerId, PEER_OPTIONS);
    this.peer = peer;

    peer.on("open", () => {
      this.roster = [{ id: peerId, name: myName, vehicleId, paintId, mods }];
      this.cb.onRoomCreated(this.roomCode);
      this.cb.onRosterChange(this.roster, true, this.myId, this.maxPlayers);
      this.cb.onStatus(`房間已建立（最多 ${this.maxPlayers} 人）！分享代碼或邀請連結給朋友加入。`);
    });

    peer.on("connection", (conn) => {
      this.guestConns.set(conn.peer, conn);
      conn.on("data", (data) => this.handleIncoming(conn.peer, data as Record<string, unknown>));
      conn.on("close", () => {
        this.guestConns.delete(conn.peer);
        if (this.cb.isInMenu()) {
          this.roster = this.roster.filter((p) => p.id !== conn.peer);
          this.cb.onRosterChange(this.roster, true, this.myId, this.maxPlayers);
          this.broadcastFromHost({
            type: "LOBBY_UPDATE",
            roster: this.roster,
            maxPlayers: this.maxPlayers
          });
        } else {
          this.cb.onPeerLeftDuringRace(conn.peer);
        }
      });
    });

    peer.on("error", (err: { type?: string }) => {
      if (err && err.type === "unavailable-id") {
        this.createRoom(myName, vehicleId, paintId, mods, this.maxPlayers);
        return;
      }
      this.cb.onStatus("連線發生錯誤（可能網路受限），請重試或改玩單人模式。");
    });
  }

  joinRoom(codeRaw: string, myName: string, vehicleId: VehicleId, paintId: string, mods?: CarModConfig): void {
    const code = codeRaw.trim().toUpperCase();
    if (code.length < 4) {
      this.cb.onStatus("請先輸入 4 碼房間代碼。");
      return;
    }

    this.leave();
    this.isHost = false;
    this.active = true;
    this.roomCode = code;
    this.cb.onStatus(`正在連線至房間 ${code}...`);

    const peer = new Peer(PEER_OPTIONS);
    this.peer = peer;

    peer.on("open", (id) => {
      this.myId = id;
      const conn = peer.connect(PEER_PREFIX + code, { reliable: true });
      this.hostConn = conn;

      conn.on("open", () => {
        conn.send({ type: "HELLO", name: myName, vehicleId, paintId, mods });
        this.cb.onStatus("已連線房主，正在同步玩家名單...");
      });

      conn.on("data", (data) => this.handleIncoming(PEER_PREFIX + code, data as Record<string, unknown>));

      conn.on("close", () => {
        if (this.cb.isInMenu()) {
          this.cb.onStatus("與房主的連線已中斷。");
          this.leave();
          this.cb.onDisconnectedToMenu();
        } else {
          this.cb.onStatus("與房主的連線已中斷");
        }
      });

      conn.on("error", () => {
        this.cb.onStatus("無法連上該房間，請確認房號是否正確。");
      });
    });

    peer.on("error", () => {
      this.cb.onStatus("找不到此房間或連線逾時，請確認房號後再試一次。");
      this.leave();
      this.cb.onDisconnectedToMenu();
    });
  }

  updateMyLoadout(vehicleId: VehicleId, paintId: string, mods?: CarModConfig): void {
    if (!this.active || !this.cb.isInMenu()) return;
    if (this.isHost) {
      const me = this.roster.find((p) => p.id === this.myId);
      if (me) {
        me.vehicleId = vehicleId;
        me.paintId = paintId;
        me.mods = mods;
      }
      this.cb.onRosterChange(this.roster, true, this.myId, this.maxPlayers);
      this.broadcastFromHost({
        type: "LOBBY_UPDATE",
        roster: this.roster,
        maxPlayers: this.maxPlayers
      });
    } else if (this.hostConn && this.hostConn.open) {
      try {
        this.hostConn.send({ type: "SET_LOADOUT", vehicleId, paintId, mods });
      } catch { /* ignore */ }
    }
  }

  hostStartRace(mapId: MapId, speedPreset: SpeedPresetId): void {
    if (!this.isHost || this.roster.length < 2) return;
    this.broadcastFromHost({
      type: "START_RACE",
      roster: this.roster,
      mapId,
      speedPreset
    });
    this.cb.onStartRace(this.roster, mapId, speedPreset);
  }

  sendFinish(id: string, finishTime: number): void {
    if (!this.active) return;
    const payload = { type: "PLAYER_FINISH", id, finishTime };
    if (this.isHost) {
      this.broadcastFromHost(payload);
    } else if (this.hostConn && this.hostConn.open) {
      try { this.hostConn.send(payload); } catch { /* ignore */ }
    }
  }

  tickSync(dt: number, mySnapshot: MpRacerSnapshot, allStates: MpRacerSnapshot[]): void {
    if (!this.active) return;
    this.syncAccum += dt;
    // 超過 10 人同場時平滑降頻至 15Hz，避免房主 WebRTC 頻寬擁擠
    const syncInterval = this.roster.length > 10 ? 0.066 : 0.05;
    if (this.syncAccum < syncInterval) return;
    this.syncAccum = 0;

    if (this.isHost) {
      this.broadcastFromHost({ type: "WORLD_STATES", states: allStates });
    } else if (this.hostConn && this.hostConn.open) {
      try {
        this.hostConn.send({ type: "PLAYER_STATE", state: mySnapshot });
      } catch { /* ignore */ }
    }
  }

  private handleIncoming(fromPeerId: string, data: Record<string, unknown>): void {
    if (!data || typeof data.type !== "string") return;

    if (this.isHost) {
      if (data.type === "HELLO") {
        const conn = this.guestConns.get(fromPeerId);
        if (!this.cb.isInMenu()) {
          if (conn && conn.open) conn.send({ type: "RACE_IN_PROGRESS" });
          return;
        }
        if (this.roster.length >= this.maxPlayers) {
          if (conn && conn.open) conn.send({ type: "ROOM_FULL", maxPlayers: this.maxPlayers });
          return;
        }
        if (!this.roster.some((p) => p.id === fromPeerId)) {
          this.roster.push({
            id: fromPeerId,
            name: String(data.name || "車手").slice(0, 10),
            vehicleId: (data.vehicleId as VehicleId) || "formula",
            paintId: String(data.paintId || "azure"),
            mods: sanitizeCarMods(data.mods)
          });
        }
        this.cb.onRosterChange(this.roster, true, this.myId, this.maxPlayers);
        this.cb.onStatus(`房間已就緒！目前 ${this.roster.length} / ${this.maxPlayers} 位玩家連線。`);
        this.broadcastFromHost({
          type: "LOBBY_UPDATE",
          roster: this.roster,
          maxPlayers: this.maxPlayers
        });
      } else if (data.type === "SET_LOADOUT") {
        const item = this.roster.find((p) => p.id === fromPeerId);
        if (item) {
          item.vehicleId = (data.vehicleId as VehicleId) || item.vehicleId;
          item.paintId = String(data.paintId || item.paintId);
          if (data.mods) item.mods = sanitizeCarMods(data.mods);
          this.cb.onRosterChange(this.roster, true, this.myId, this.maxPlayers);
          this.broadcastFromHost({
            type: "LOBBY_UPDATE",
            roster: this.roster,
            maxPlayers: this.maxPlayers
          });
        }
      } else if (data.type === "PLAYER_STATE" && data.state) {
        this.cb.onRemoteState(fromPeerId, data.state as MpRacerSnapshot);
      } else if (data.type === "PLAYER_FINISH") {
        const ft = Number(data.finishTime || 0);
        this.cb.onRemoteFinish(fromPeerId, ft);
        this.broadcastFromHost({ type: "PLAYER_FINISH", id: fromPeerId, finishTime: ft });
      }
    } else {
      if (data.type === "ROOM_FULL") {
        const cap = Number(data.maxPlayers) || MAX_MP_PLAYERS;
        this.cb.onStatus(`該房間已滿（最多 ${cap} 人）。`);
        this.leave();
        this.cb.onDisconnectedToMenu();
      } else if (data.type === "RACE_IN_PROGRESS") {
        this.cb.onStatus("該房間的比賽已經開始，請等本場結束後再加入。");
        this.leave();
        this.cb.onDisconnectedToMenu();
      } else if (data.type === "LOBBY_UPDATE") {
        this.roster = (data.roster as MpPlayerInfo[]) || [];
        if (typeof data.maxPlayers === "number" && data.maxPlayers >= 2) {
          this.maxPlayers = Math.min(MAX_MP_PLAYERS, Math.round(data.maxPlayers));
        }
        this.cb.onRosterChange(this.roster, false, this.myId, this.maxPlayers);
        this.cb.onStatus(
          `已加入房間（目前 ${this.roster.length} / ${this.maxPlayers} 人）！可到「車庫改裝」換車，等待房主開賽...`
        );
      } else if (data.type === "START_RACE") {
        this.roster = (data.roster as MpPlayerInfo[]) || this.roster;
        this.cb.onStartRace(
          this.roster,
          (data.mapId as MapId) || "silver",
          (data.speedPreset as SpeedPresetId) || "standard"
        );
      } else if (data.type === "WORLD_STATES" && Array.isArray(data.states)) {
        for (const st of data.states as MpRacerSnapshot[]) {
          if (st.id !== this.myId) this.cb.onRemoteState(st.id, st);
        }
      } else if (data.type === "PLAYER_FINISH") {
        this.cb.onRemoteFinish(String(data.id), Number(data.finishTime || 0));
      }
    }
  }
}
