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
}

export class EffectsManager {
  private readonly skidPool: THREE.Mesh[] = [];
  private skidCursor = 0;

  private readonly particlePool: ParticleItem[] = [];
  private particleCursor = 0;

  constructor(scene: THREE.Scene) {
    const skidGeo = new THREE.PlaneGeometry(0.52, 2.1);
    const skidMat = new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.46,
      depthWrite: false
    });

    for (let i = 0; i < 140; i++) {
      const m = new THREE.Mesh(skidGeo, skidMat);
      m.rotation.order = "YXZ";
      m.rotation.x = -Math.PI / 2;
      m.visible = false;
      scene.add(m);
      this.skidPool.push(m);
    }

    const particleGeo = new THREE.BoxGeometry(0.40, 0.40, 0.40);
    for (let i = 0; i < 84; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.85 });
      const mesh = new THREE.Mesh(particleGeo, mat);
      mesh.visible = false;
      scene.add(mesh);
      this.particlePool.push({
        mesh,
        mat,
        life: 0,
        maxLife: 0.3,
        vx: 0,
        vy: 0,
        vz: 0,
        scaleStart: 1
      });
    }
  }

  spawnSkidMark(x: number, z: number, yaw: number): void {
    const m = this.skidPool[this.skidCursor];
    this.skidCursor = (this.skidCursor + 1) % this.skidPool.length;
    m.position.set(x, 0.05, z);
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
    scaleStart: number
  ): void {
    const p = this.particlePool[this.particleCursor];
    this.particleCursor = (this.particleCursor + 1) % this.particlePool.length;
    p.mesh.position.set(x, y, z);
    p.mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    p.mat.color.setHex(colorHex);
    p.mat.opacity = 0.88;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.life = maxLife;
    p.maxLife = maxLife;
    p.scaleStart = scaleStart;
    p.mesh.scale.setScalar(scaleStart);
    p.mesh.visible = true;
  }

  spawnWallSparks(x: number, z: number): void {
    for (let i = 0; i < 5; i++) {
      this.spawnParticle(
        x + (Math.random() - 0.5) * 0.8,
        0.75 + Math.random() * 0.4,
        z + (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 14,
        3.5 + Math.random() * 4.5,
        (Math.random() - 0.5) * 14,
        Math.random() > 0.4 ? 0xfde047 : 0xf97316,
        0.22 + Math.random() * 0.14,
        0.65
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
      p.vy -= 5.2 * dt;
      if (p.mesh.position.y < 0.14) p.mesh.position.y = 0.14;
      p.mesh.scale.setScalar(p.scaleStart * (0.35 + (1 - ratio) * 1.05));
      p.mat.opacity = ratio * 0.85;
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
