import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Hero from './components/Hero';
import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import ParticleBackground from './components/ParticleBackground';
import GlobalFlyingTags from './components/GlobalFlyingTags';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check mobile
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // --- Lenis Smooth Scroll ---
    const lenis = new Lenis({
      duration: 1.2, // Slightly snappier
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // --- Custom Cursor ---
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;

    const moveCursor = (e) => {
      if (cursor && cursorDot) {
        gsap.to(cursorDot, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.1,
          ease: 'power2.out',
        });
        gsap.to(cursor, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.35,
          ease: 'power2.out',
        });
      }
    };

    const handleHoverIn = () => cursor?.classList.add('hovering');
    const handleHoverOut = () => cursor?.classList.remove('hovering');

    window.addEventListener('mousemove', moveCursor);

    // Add hover listeners to all interactive elements
    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, .magnetic-btn, .project-card, .skill-tag'
      );
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', handleHoverIn);
        el.addEventListener('mouseleave', handleHoverOut);
      });
    };

    // Delay to let components mount
    setTimeout(addHoverListeners, 500);

    return () => {
      lenis.destroy();
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <>
      <Navbar />

      {/* Particle Background */}
      <ParticleBackground />
      <GlobalFlyingTags />

      {/* Custom Cursor */}
      {!isMobile && (
        <>
          <div ref={cursorRef} className="custom-cursor" />
          <div ref={cursorDotRef} className="custom-cursor-dot" />
        </>
      )}

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Timeline />
        <Contact />
      </main>
    </>
  );
}

export default App;
