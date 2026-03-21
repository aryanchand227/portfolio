import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const techTags = [
  "React", "Node.js", "Python", "Vite", "GSAP", 
  "Three.js", "MongoDB", "TailwindCSS", "Figma", 
  "Web3", "Next.js", "CSS3", "JavaScript", "TypeScript",
  "LLMs", "Pytorch", "TensorFlow", "FastAPI", "Docker",
  "Git", "AWS", "SQL", "OpenCV", "NLP"
];

export default function GlobalFlyingTags() {
  const containerRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tags = document.querySelectorAll('.global-float-tag');
      
      tags.forEach((tag, i) => {
        // Scroll scatter
        gsap.to(tag, {
          y: () => -(document.body.scrollHeight) * (0.5 + Math.random() * 0.8),
          x: () => (Math.random() - 0.5) * window.innerWidth * 0.5,
          rotation: (Math.random() - 0.5) * 180,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.5,
          },
        });

        // Continuous delicate wobble
        gsap.to(tag, {
          y: '+=20',
          x: '+=15',
          rotation: '+=10',
          duration: 3 + Math.random() * 3,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: Math.random() * 2,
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
