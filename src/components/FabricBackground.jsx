"use client";

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';

const vibes = {
  everyday: {
    color: new THREE.Color('#333333'),
    roughness: 0.6,
    metalness: 0.2,
    distort: 0.3,
    speed: 1.5
  },
  afterhours: {
    color: new THREE.Color('#020205'), // Deep glossy dark
    roughness: 0.05,
    metalness: 0.9,
    distort: 0.7,
    speed: 3.0
  },
  tailoring: {
    color: new THREE.Color('#1a1a1a'), // Matte sharp dark grey
    roughness: 0.9,
    metalness: 0.1,
    distort: 0.02, // Very stiff, barely moving
    speed: 0.2
  }
};

const FabricBackground = ({ vibe = 'everyday' }) => {
  const materialRef = useRef();
  const targetColor = useRef(new THREE.Color('#333333'));

  useFrame((state, delta) => {
    if (!materialRef.current) return;

    const target = vibes[vibe] || vibes.everyday;
    targetColor.current.copy(target.color);

    // Smoothly interpolate values using frame rate independent damping
    materialRef.current.roughness = THREE.MathUtils.damp(materialRef.current.roughness, target.roughness, 4, delta);
    materialRef.current.metalness = THREE.MathUtils.damp(materialRef.current.metalness, target.metalness, 4, delta);
    materialRef.current.distort = THREE.MathUtils.damp(materialRef.current.distort, target.distort, 4, delta);
    materialRef.current.speed = THREE.MathUtils.damp(materialRef.current.speed, target.speed, 4, delta);
    
    // Smoothly interpolate color
    materialRef.current.color.lerp(targetColor.current, 4 * delta);
    
    // Gentle mouse interaction mapping to slight rotation/movement
    const pointer = state.pointer;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, pointer.x * 0.5, 2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, pointer.y * 0.5, 2, delta);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={2} />
      <directionalLight position={[-5, -10, -5]} intensity={0.5} />
      <pointLight position={[0, 0, 5]} intensity={1} color="#ffffff" />
      
      <mesh>
        <planeGeometry args={[25, 25, 128, 128]} />
        <MeshDistortMaterial 
          ref={materialRef}
          color={vibes.everyday.color.getHex()}
          roughness={vibes.everyday.roughness}
          metalness={vibes.everyday.metalness}
          distort={vibes.everyday.distort}
          speed={vibes.everyday.speed}
        />
      </mesh>
    </>
  );
};

export default FabricBackground;
