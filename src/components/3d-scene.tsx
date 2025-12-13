'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

interface SceneProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: 'sphere' | 'torus' | 'torusKnot' | 'icosahedron';
}

export function Scene({ className, shape = 'sphere', ...props }: SceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    // Geometry
    let geometry: THREE.BufferGeometry;
    switch (shape) {
      case 'torus':
        geometry = new THREE.TorusGeometry(2, 0.5, 16, 100);
        break;
      case 'torusKnot':
        geometry = new THREE.TorusKnotGeometry(1.5, 0.4, 100, 16);
        break;
      case 'icosahedron':
        geometry = new THREE.IcosahedronGeometry(2);
        break;
      case 'sphere':
      default:
        geometry = new THREE.SphereGeometry(2, 32, 32);
        break;
    }

    // Material
    const material = new THREE.MeshStandardMaterial({
      color: 0x00ffff, // --primary color
      metalness: 0.7,
      roughness: 0.2,
      wireframe: true,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xccff00, 3, 100); // --accent color
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x00ffff, 3, 100); // --primary color
    pointLight2.position.set(-5, -5, -5);
    scene.add(pointLight2);


    // Animation
    const animate = () => {
      requestAnimationFrame(animate);
      mesh.rotation.x += 0.001;
      mesh.rotation.y += 0.002;
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (currentMount) {
        camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
    };
  }, [shape]);

  return <div ref={mountRef} className={cn("w-full h-full", className)} {...props} />;
}
