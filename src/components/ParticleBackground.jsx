import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ParticleBackground.css';

gsap.registerPlugin(ScrollTrigger);



/* Tiny sparkle particles */
function Particles({ count = 300 }) {
  const mesh = useRef();
  const mousePos = useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouse = (e) => {
      mousePos.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePos.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;

      const r = Math.random();
      if (r < 0.5) {
        // Deep Blue
        col[i * 3] = 0.1; col[i * 3 + 1] = 0.3; col[i * 3 + 2] = 1.0;
      } else if (r < 0.8) {
        // Cyan
        col[i * 3] = 0.0; col[i * 3 + 1] = 0.7; col[i * 3 + 2] = 0.9;
      } else {
        // Light Blue/White
        col[i * 3] = 0.6; col[i * 3 + 1] = 0.8; col[i * 3 + 2] = 1.0;
      }

      siz[i] = Math.random() * 1.8 + 0.3;
    }
    return [pos, col, siz];
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    const time = state.clock.getElapsedTime();

     mesh.current.rotation.y = time * 0.006 + mousePos.current.x * 0.02;
    mesh.current.rotation.x = time * 0.004 + mousePos.current.y * 0.01;

    // Remove per-particle position updates for better performance
    // mesh.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function ParticleBackground() {
  // Set up global scroll scrub for the background 3D shapes
  useEffect(() => {
    const ctx = gsap.context(() => {
      const shapes = document.querySelectorAll('.parallax-shape');
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5, // Sync scrub across all background elements
        }
      });

      shapes.forEach((shape) => {
        const depth = parseFloat(shape.getAttribute('data-depth')) || 0.5;
        
        // Use pre-calculated document height for better performance
        const scrollRange = (document.body.scrollHeight - window.innerHeight);

        tl.to(shape, {
          y: -scrollRange * depth * 0.2, // Reduced intensity
          ease: 'none',
        }, 0);
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="particle-bg">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#030712']} />
        <fog attach="fog" args={['#030712', 10, 28]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />
        <Particles count={200} />
      </Canvas>

      {/* Global 3D Parallax Shapes */}
      <div className="parallax-layer">
        <div className="parallax-shape shape-orb" data-depth="0.4" style={{ top: '10vh', left: '-5vw' }}></div>
        <div className="parallax-shape shape-ring" data-depth="0.8" style={{ top: '80vh', right: '10vw' }}></div>
        <div className="parallax-shape shape-capsule" data-depth="1.2" style={{ top: '150vh', left: '15vw' }}></div>
        <div className="parallax-shape shape-giant" data-depth="0.2" style={{ top: '220vh', right: '-15vw' }}></div>
        <div className="parallax-shape shape-orb" data-depth="0.6" style={{ top: '350vh', left: '50vw', transform: 'scale(0.6)' }}></div>
        <div className="parallax-shape shape-ring" data-depth="1.5" style={{ top: '480vh', left: '-5vw', transform: 'scale(0.8)' }}></div>
        <div className="parallax-shape shape-capsule" data-depth="0.9" style={{ top: '600vh', right: '20vw', transform: 'scale(1.2)' }}></div>
      </div>
    </div>
  );
}
