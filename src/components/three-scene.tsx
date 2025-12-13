"use client";

import { useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
import * as Tone from 'tone';
import { cn } from '@/lib/utils';

interface ThreeSceneProps {
  className?: string;
}

export function ThreeScene({ className }: ThreeSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const isInteractingRef = useRef(false);
  const synthRef = useRef<Tone.Synth | null>(null);

  const onMouseMove = useCallback((event: MouseEvent, camera: THREE.PerspectiveCamera, scene: THREE.Scene, raycaster: THREE.Raycaster) => {
    if (!mountRef.current) return;
    const bounds = mountRef.current.getBoundingClientRect();
    const mouse = new THREE.Vector2();
    mouse.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    mouse.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(scene.children);

    if (intersects.length > 0) {
      const crystal = intersects[0].object as THREE.Mesh<THREE.IcosahedronGeometry, THREE.MeshStandardMaterial>;
      if (crystal.name === 'crystal' && !isInteractingRef.current) {
        isInteractingRef.current = true;
        document.body.style.cursor = 'pointer';
        
        if (synthRef.current) {
          synthRef.current.triggerAttackRelease("C4", "8n", Tone.now());
        }

        // Pulse effect
        new THREE.Vector3(1, 1, 1).lerp(new THREE.Vector3(1.1, 1.1, 1.1), 1);
        crystal.scale.set(1.1, 1.1, 1.1);
        crystal.material.emissiveIntensity = 2;

      }
    } else {
      if (isInteractingRef.current) {
        isInteractingRef.current = false;
        document.body.style.cursor = 'default';
        scene.children.forEach(child => {
            if (child instanceof THREE.Mesh && child.name === 'crystal') {
                const crystal = child as THREE.Mesh<THREE.IcosahedronGeometry, THREE.MeshStandardMaterial>;
                crystal.scale.set(1, 1, 1);
                crystal.material.emissiveIntensity = 1;
            }
        });
      }
    }
  }, []);

  useEffect(() => {
    if (!mountRef.current) return;

    // Initialize Tone.js synth on client
    synthRef.current = new Tone.Synth({
        oscillator: { type: 'sine' },
        envelope: { attack: 0.005, decay: 0.1, sustain: 0.3, release: 1 },
    }).toDestination();


    const currentMount = mountRef.current;
    
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 2.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    // Crystal
    const geometry = new THREE.IcosahedronGeometry(1, 1);
    const material = new THREE.MeshStandardMaterial({
      color: '#00ffff',
      emissive: '#00ffff',
      emissiveIntensity: 1,
      metalness: 0.1,
      roughness: 0.2,
      transparent: true,
      opacity: 0.8,
    });
    const crystal = new THREE.Mesh(geometry, material);
    crystal.name = 'crystal';
    scene.add(crystal);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight('#ccff00', 10, 100);
    pointLight.position.set(2, 2, 2);
    scene.add(pointLight);

    // Raycaster for interaction
    const raycaster = new THREE.Raycaster();
    const boundOnMouseMove = (event: MouseEvent) => onMouseMove(event, camera, scene, raycaster);
    currentMount.addEventListener('mousemove', boundOnMouseMove);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      crystal.rotation.x += 0.001;
      crystal.rotation.y += 0.003;
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!currentMount) return;
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeEventListener('mousemove', boundOnMouseMove);
        currentMount.removeChild(renderer.domElement);
      }
      document.body.style.cursor = 'default';
      if(synthRef.current) {
        synthRef.current.dispose();
      }
    };
  }, [onMouseMove]);

  return <div ref={mountRef} className={cn("w-full h-full min-h-[300px]", className)} />;
}
