'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

interface SceneProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: 'sphere' | 'torus' | 'torusKnot' | 'icosahedron';
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

export function Scene({ className, shape = 'sphere', ...props }: SceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setHasWebGL(false);
      return;
    }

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

    // Material - Enhanced for more realism
    const material = new THREE.MeshStandardMaterial({
      color: 0x00ffff, // --primary color
      metalness: 1.0, // More metallic
      roughness: 0.2, // A bit less rough for sharper reflections
      wireframe: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    scene.add(mesh);
    
    // A plane to receive shadows, but it's invisible
    const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(100, 100),
        new THREE.ShadowMaterial({ opacity: 0.3 }) // Increased shadow opacity
    );
    plane.receiveShadow = true;
    plane.position.z = -5; // Moved back to catch shadows better
    plane.rotation.x = -Math.PI / 8; // Tilted slightly
    scene.add(plane);

    // Lights - Adjusted for more dramatic effect
    const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x000000, 0.1);
    scene.add(hemisphereLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2); // Slightly brighter ambient
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xccff00, 10, 30); // --accent color, more intense
    pointLight.position.set(5, 5, 5);
    pointLight.castShadow = true;
    pointLight.shadow.mapSize.width = 2048; // Higher resolution shadow map
    pointLight.shadow.mapSize.height = 2048;
    pointLight.shadow.bias = -0.0001; // Mitigate shadow artifacts
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x00ffff, 8, 30); // --primary color
    pointLight2.position.set(-5, -5, -5);
    pointLight2.castShadow = false;
    scene.add(pointLight2);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(0, 0, 10);
    scene.add(directionalLight);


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
      if (currentMount && renderer.domElement.parentElement === currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      plane.geometry.dispose();
      (plane.material as THREE.Material).dispose();
    };
  }, [shape]);
  
  if (!hasWebGL) {
    return null; // Fallback to rendering nothing if WebGL is not supported
  }

  return <div ref={mountRef} className={cn("w-full h-full", className)} {...props} />;
}
