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
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);

    // Geometry
    let geometry: THREE.BufferGeometry;
    switch (shape) {
      case 'torus':
        geometry = new THREE.TorusGeometry(2, 0.5, 32, 100);
        break;
      case 'torusKnot':
        geometry = new THREE.TorusKnotGeometry(1.5, 0.4, 128, 16);
        break;
      case 'icosahedron':
        geometry = new THREE.IcosahedronGeometry(2.2);
        break;
      case 'sphere':
      default:
        geometry = new THREE.SphereGeometry(2, 64, 64);
        break;
    }

    // Material
    const material = new THREE.MeshStandardMaterial({
      color: 0x00ffff, // --primary color
      metalness: 0.9,
      roughness: 0.1,
      wireframe: false, // Changed for solid, realistic look
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    scene.add(mesh);
    
    // A plane to receive shadows, but it's invisible
    const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(100, 100),
        new THREE.ShadowMaterial({ opacity: 0.2 })
    );
    plane.receiveShadow = true;
    plane.position.z = -2;
    scene.add(plane);

    // Lights
    const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x000000, 0.2);
    scene.add(hemisphereLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xccff00, 5, 20); // --accent color
    pointLight.position.set(2, 4, 6);
    pointLight.castShadow = true;
    pointLight.shadow.mapSize.width = 1024;
    pointLight.shadow.mapSize.height = 1024;
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x00ffff, 4, 20); // --primary color
    pointLight2.position.set(-5, -3, -4);
    pointLight2.castShadow = false; // Only one light needs to cast shadow for performance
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
      plane.geometry.dispose();
      (plane.material as THREE.Material).dispose();
    };
  }, [shape]);

  return <div ref={mountRef} className={cn("w-full h-full", className)} {...props} />;
}
