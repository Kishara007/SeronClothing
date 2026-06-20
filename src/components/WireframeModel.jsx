"use client";

import React, { useRef, useMemo, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';

const WireframeModel = ({ progressRef }) => {
  const group = useRef();
  const { scene } = useGLTF('/seron.glb');
  const { camera } = useThree();

  const solidMaterials = useRef([]);
  const wireframeMaterials = useRef([]);

  // Create two distinct clones of the scene graph
  const { wireframeScene, solidScene } = useMemo(() => {
    solidMaterials.current = [];
    wireframeMaterials.current = [];

    // Clone 1: The Blueprint (Wireframe)
    const wireScene = scene.clone();
    wireScene.traverse((child) => {
      if (child.isMesh) {
        const wireMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color('#88ccff'), // Glowing blueprint cyan
          wireframe: true,
          transparent: true,
          opacity: 0.8
        });
        child.material = wireMat;
        wireframeMaterials.current.push(wireMat);
      }
    });

    // Clone 2: The Reality (Solid Textures)
    const solScene = scene.clone();
    solScene.traverse((child) => {
      if (child.isMesh) {
        child.material = child.material.clone();
        child.material.transparent = true;
        child.material.opacity = 0;
        child.material.depthWrite = false; // Prevent Z-fighting during fade
        solidMaterials.current.push(child.material);
      }
    });

    return { wireframeScene: wireScene, solidScene: solScene };
  }, [scene]);

  useLayoutEffect(() => {
    if (!group.current) return;
    
    // Position model comfortably
    group.current.position.set(0, -1.4, 0);
    // Move camera to frame it correctly
    camera.position.set(0, 0, 3.5);
  }, [camera, scene]);

  useFrame((state, delta) => {
    if (!group.current) return;
    
    // Slow elegant continuous rotation
    group.current.rotation.y += delta * 0.2;

    // Read scroll progress (0 to 1) passed from DOM ScrollTrigger
    const progress = progressRef?.current || 0;

    // Smoothly animate the solid materials fading in
    solidMaterials.current.forEach(mat => {
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, progress, 0.1);
      
      // Restore depth writing when it becomes mostly solid
      if (mat.opacity > 0.95) mat.depthWrite = true; 
      else mat.depthWrite = false;
    });

    // Fade out the wireframe smoothly as the solid fills in (from 0.5 to 1.0 progress)
    const targetWireOpacity = progress < 0.5 ? 0.8 : THREE.MathUtils.mapLinear(progress, 0.5, 1.0, 0.8, 0);
    wireframeMaterials.current.forEach(mat => {
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetWireOpacity, 0.1);
    });
  });

  return (
    <group ref={group} dispose={null}>
      <primitive object={wireframeScene} />
      <primitive object={solidScene} />
    </group>
  );
};

export default WireframeModel;
