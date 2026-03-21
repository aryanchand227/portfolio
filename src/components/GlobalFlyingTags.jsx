import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const techTags = [
  "React", "Node.js", "Python", "Vite", "GSAP", 
  "Three.js", "MongoDB", "Figma", 
  "Next.js", "JavaScript", "TypeScript",
  "Pytorch", "FastAPI", "Docker", "Git"
];

export default function GlobalFlyingTags() {
  const containerRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tags = document.querySelectorAll('.global-float-tag');
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5, // Slightly higher for more "floaty" feel
        }
      });

      tags.forEach((tag, i) => {
        const scatterY = -(document.body.scrollHeight) * (0.3 + Math.random() * 0.5);
        const scatterX = (Math.random() - 0.5) * window.innerWidth * 0.4;
        
        // Add to main timeline instead of separate ScrollTriggers
        tl.to(tag, {
          y: scatterY,
          x: scatterX,
          rotation: (Math.random() - 0.5) * 120,
          ease: 'none',
        }, 0);

        // Individual continuous subtle wobble
        gsap.to(tag, {
          y: '+=10',
          x: '+=10',
          duration: 4 + Math.random() * 2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Generate random tags scattered virtually beyond the initial viewport
  const scatteredTags = techTags.map((text, i) => {
    // Spread them starting from 100vh down to 800vh
    const top = `${100 + Math.random() * 900}vh`; // Spread further down
    const left = `${2 + Math.random() * 96}vw`;
    const scale = 0.5 + Math.random() * 0.7;
    const opacity = 0.12 + Math.random() * 0.45; 
    
    return { text, top, left, scale, opacity, i };
  });

  return (
    <div ref={containerRef} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: 1, // Above particle BG but below main content
    }}>
      {scatteredTags.map((t) => (
        <div 
          key={t.i} 
          className="global-float-tag"
          style={{
            position: 'absolute',
            top: t.top,
            left: t.left,
            transform: `scale(${t.scale}) rotate(${(Math.random() - 0.5) * 40}deg)`,
            opacity: t.opacity,
            padding: '0.4rem 0.8rem',
            background: 'rgba(255, 255, 255, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            borderRadius: '50px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            willChange: 'transform, opacity',
          }}
        >
          {t.text}
        </div>
      ))}
    </div>
  );
}
