import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import './ParticleBackground.css';

function createStarTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.28, 'rgba(240, 246, 255, 0.85)');
  gradient.addColorStop(0.6, 'rgba(130, 175, 255, 0.18)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Starfield({ count = 950, reducedMotion = false }) {
  const pointsRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  const starTexture = useMemo(() => createStarTexture(), []);

  useEffect(() => {
    return () => {
      starTexture.dispose();
    };
  }, [starTexture]);

  useEffect(() => {
    const onMouseMove = (e) => {
      targetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollRef.current = window.scrollY || 0;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const { positions, colors } = useMemo(() => {
    const rand = createSeededRandom(20260419);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#F8FAFC'), // Crisp white star
      new THREE.Color('#DBEAFE'), // Ice white-blue
      new THREE.Color('#4D8DFF'), // Electric blue
      new THREE.Color('#8B5CF6'), // Cosmic violet
      new THREE.Color('#67E8F9'), // Soft cyan
    ];

    for (let i = 0; i < count; i++) {
      // Distribute stars in a wide spherical shell around the camera
      const radius = 12 + rand() * 44;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = -Math.abs(radius * Math.cos(phi)) * 0.85 + 8;

      const r = rand();
      const tint =
        r < 0.56
          ? palette[0]
          : r < 0.74
          ? palette[1]
          : r < 0.86
          ? palette[2]
          : r < 0.94
          ? palette[3]
          : palette[4];

      const brightness = 0.55 + rand() * 0.45;
      col[i * 3] = tint.r * brightness;
      col[i * 3 + 1] = tint.g * brightness;
      col[i * 3 + 2] = tint.b * brightness;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    const desiredRotY = t * 0.014 + targetRef.current.x * 0.035;
    const desiredRotX =
      Math.sin(t * 0.05) * 0.02 +
      targetRef.current.y * 0.025 +
      scrollRef.current * 0.00008;

    pointsRef.current.rotation.y += (desiredRotY - pointsRef.current.rotation.y) * Math.min(1, dt * 2.2);
    pointsRef.current.rotation.x += (desiredRotX - pointsRef.current.rotation.x) * Math.min(1, dt * 2.2);
  });

  return (
    <points ref={pointsRef}>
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
      </bufferGeometry>
      <pointsMaterial
        map={starTexture}
        size={0.22}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleBackground() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <div className="cosmic-bg" aria-hidden="true">
      {/* Subtle static deep-space nebula gradients */}
      <div className="nebula-layer" />
      <div className="cosmic-grid-overlay" />

      {/* Three.js multi-depth starfield */}
      <Canvas
        camera={{ position: [0, 0, 12], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#05070D', 18, 60]} />
        <Starfield count={900} reducedMotion={reducedMotion} />
      </Canvas>

      {/* Subtle bottom vignette to anchor content readability */}
      <div className="cosmic-vignette" />
    </div>
  );
}
