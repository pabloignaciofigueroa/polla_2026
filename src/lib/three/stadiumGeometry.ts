/**
 * Helper geometría low-poly de estadio (toroide para el anillo + cilindros para luces).
 */

import * as THREE from "three";

export function createStadiumGroup(): THREE.Group {
  const group = new THREE.Group();

  const ringGeo = new THREE.TorusGeometry(6, 1.4, 16, 64);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x1c2a3a,
    metalness: 0.7,
    roughness: 0.4,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  group.add(ring);

  const grassGeo = new THREE.CircleGeometry(4.6, 64);
  const grassMat = new THREE.MeshStandardMaterial({
    color: 0x1c8c3b,
    roughness: 1,
  });
  const grass = new THREE.Mesh(grassGeo, grassMat);
  grass.rotation.x = -Math.PI / 2;
  group.add(grass);

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const x = Math.cos(angle) * 7.4;
    const z = Math.sin(angle) * 7.4;
    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.2, 3.5, 8),
      new THREE.MeshStandardMaterial({ color: 0x2a3140 }),
    );
    tower.position.set(x, 1.75, z);
    group.add(tower);

    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 16, 16),
      new THREE.MeshStandardMaterial({
        color: 0xfff2c0,
        emissive: 0xfff2c0,
        emissiveIntensity: 1.5,
      }),
    );
    lamp.position.set(x, 3.5, z);
    group.add(lamp);
  }

  return group;
}
