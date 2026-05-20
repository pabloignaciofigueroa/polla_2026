/**
 * Material dorado procedural para el trofeo, sin textura externa.
 */

import * as THREE from "three";

export function createTrophyMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0xffd166,
    metalness: 1,
    roughness: 0.15,
    emissive: 0x4a2f00,
    emissiveIntensity: 0.25,
  });
}

export function createTrophyDarkMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0x6b4a0a,
    metalness: 1,
    roughness: 0.3,
  });
}
