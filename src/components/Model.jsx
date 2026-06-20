"use client";

import React, { useRef, useLayoutEffect } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import { useGSAP } from '@gsap/react';

  import { useFrame } from '@react-three/fiber';

  const Model = () => {
    const group = useRef();
    const { scene, animations } = useGLTF('/seron.glb');
    const { actions } = useAnimations(animations, group);
    const { camera } = useThree();

    useLayoutEffect(() => {
      if (!group.current) return;
      
      // Center the model in the local canvas
      group.current.position.set(0, -1.4, 0);
      group.current.rotation.set(0, 0, 0);
      
      // Set camera zoom perfectly for the model
      camera.position.set(0, 0, 3.5);
    }, [camera, scene]);

    useFrame((state, delta) => {
      if (group.current) {
        group.current.rotation.y += delta * 0.2; // Slow continuous rotation
      }
    });

  return (
    <group ref={group} dispose={null}>
      <primitive object={scene} />
    </group>
  );
};

useGLTF.preload('/seron.glb');

export default Model;
