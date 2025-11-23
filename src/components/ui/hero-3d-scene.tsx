"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const Hero3DScene = () => {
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
    const geometry = new THREE.TorusKnotGeometry(1.5, 0.3, 100, 16);
    const material = new THREE.MeshStandardMaterial({
      color: 0x9400D3, // primary color
      roughness: 0.3,
      metalness: 0.8,
    });
    const torusKnot = new THREE.Mesh(geometry, material);
    scene.add(torusKnot);
    
    // Add smaller orbiting spheres
    const sphereGeometry = new THREE.SphereGeometry(0.2, 32, 32);
    const sphereMaterial1 = new THREE.MeshStandardMaterial({ color: 0x13E2F1, metalness: 0.7, roughness: 0.2 }); // accent blue
    const sphereMaterial2 = new THREE.MeshStandardMaterial({ color: 0xFF69B4, metalness: 0.7, roughness: 0.2 }); // accent pink
    const sphere1 = new THREE.Mesh(sphereGeometry, sphereMaterial1);
    const sphere2 = new THREE.Mesh(sphereGeometry, sphereMaterial2);
    scene.add(sphere1);
    scene.add(sphere2);


    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x13E2F1, 2, 10);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0xFF69B4, 2, 10);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(0, 1, 1);
    scene.add(directionalLight);

    // Handle mouse move
    let mouseX = 0, mouseY = 0;
    const handleMouseMove = (event: MouseEvent) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    }
    document.addEventListener('mousemove', handleMouseMove);

    // Animation
    const animate = () => {
      requestAnimationFrame(animate);

      torusKnot.rotation.x += 0.001;
      torusKnot.rotation.y += 0.005;

      const time = Date.now() * 0.0005;
      sphere1.position.x = Math.cos(time) * 3;
      sphere1.position.y = Math.sin(time) * 3;
      sphere1.position.z = Math.sin(time) * 3;
      
      sphere2.position.x = Math.cos(time + Math.PI) * 3.5;
      sphere2.position.y = Math.sin(time + Math.PI) * 3.5;
      sphere2.position.z = Math.cos(time + Math.PI) * 3.5;

      camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 2 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);
      
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', handleMouseMove);
      if(currentMount && renderer.domElement){
          currentMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0" />;
};

export default Hero3DScene;
