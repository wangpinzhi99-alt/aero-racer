import * as THREE from "three";

interface ParticleItem {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  life: number;
  maxLife: number;
  vx: number;
  vy: number;
  vz: number;
  scaleStart: number;
  isSmoke: boolean;
}

export class EffectsManager {
  private readonly skidPool: THREE.Mesh[] = [];
  private skidCursor = 0;

  private readonly particlePool: ParticleItem[] = [];
  private particleCursor = 0;

  constructor(scene: THREE.Scene) {
    // 280 段加長胎痕池，大型多彎賽道連甩整條彎道都看得到帥氣雙胎痕！
    const skidGeo = new THREE.PlaneGeometry(0.60, 2.4);
    const skidMat = new THREE.MeshBasicMaterial({
      color: 0x0b1120,
      transparent: true,
      opacity: 0.52,
      depthWrite: false
    });

    for (let i = 0; i < 280; i++) {
      const m = new THREE.Mesh(skidGeo, skidMat);
      m.rotation.order = "YXZ";
      m.rotation.x = -Math.PI / 2;
      m.visible = false;
      scene.add(m);
      this.skidPool.push(m);
    }

    // 160 顆高效率煙霧＋火花粒子池（街頭甩尾濃郁白煙＋藍金火花＋氮氣尾跡）
    const particleGeo = new THREE.DodecahedronGeometry(0.36, 0);
    for (let i = 0; i < 160; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.78 });
      const mesh = new THREE.Mesh(particleGeo, mat);
      mesh.visible = false;
      scene.add(mesh);
      this.particlePool.push({
        mesh,
        mat,
        life: 0,
        maxLife: 0.4,
        vx: 0,
        vy: 0,
        vz: 0,
        scaleStart: 1,
        isSmoke: true
      });
    }
  }

  spawnSkidMark(x: number, z: number, yaw: number): void {
    const m = this.skidPool[this.skidCursor];
    this.skidCursor = (this.skidCursor + 1) % this.skidPool.length;
    m.position.set(x, 0.055, z);
    m.rotation.y = yaw;
    m.visible = true;
  }

  spawnParticle(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    colorHex: number,
    maxLife: number,
    scaleStart: number,
    isSmoke = false
  ): void {
    const p = this.particlePool[this.particleCursor];
    this.particleCursor = (this.particleCursor + 1) % this.particlePool.length;
    p.mesh.position.set(x, y, z);
    p.mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    p.mat.color.setHex(colorHex);
    p.mat.opacity = isSmoke ? 0.62 : 0.92;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.life = maxLife;
    p.maxLife = maxLife;
    p.scaleStart = scaleStart;
    p.isSmoke = isSmoke;
    p.mesh.scale.setScalar(scaleStart);
    p.mesh.visible = true;
  }

  spawnWallSparks(x: number, z: number): void {
    for (let i = 0; i < 6; i++) {
      this.spawnParticle(
        x + (Math.random() - 0.5) * 0.8,
        0.75 + Math.random() * 0.4,
        z + (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 14,
        3.5 + Math.random() * 4.5,
        (Math.random() - 0.5) * 14,
        Math.random() > 0.4 ? 0xfde047 : 0xf97316,
        0.22 + Math.random() * 0.14,
        0.65,
        false
      );
    }
  }

  update(dt: number): void {
    for (const p of this.particlePool) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      const ratio = p.life / p.maxLife;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      if (p.isSmoke) {
        // 濃郁胎煙慢慢向上膨脹消散
        p.vx *= Math.exp(-2.8 * dt);
        p.vz *= Math.exp(-2.8 * dt);
        p.vy *= Math.exp(-1.5 * dt);
        p.mesh.scale.setScalar(p.scaleStart * (0.9 + (1 - ratio) * 2.1));
        p.mat.opacity = ratio * 0.58;
      } else {
        p.vy -= 5.8 * dt;
        if (p.mesh.position.y < 0.14) p.mesh.position.y = 0.14;
        p.mesh.scale.setScalar(p.scaleStart * (0.35 + ratio * 0.85));
        p.mat.opacity = ratio * 0.9;
      }
    }
  }

  clear(): void {
    for (const m of this.skidPool) m.visible = false;
    this.skidCursor = 0;
    for (const p of this.particlePool) {
      p.life = 0;
      p.mesh.visible = false;
    }
    this.particleCursor = 0;
  }
}
