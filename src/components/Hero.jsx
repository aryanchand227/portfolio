import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const floatingTags = [
  { text: '🐍 Python', top: '15%', left: '8%', delay: 0 },
  { text: '☕ Java', top: '22%', right: '12%', delay: 0.5 },
  { text: '💻 C++', bottom: '30%', left: '5%', delay: 1.2 },
  { text: '📱 Kotlin', bottom: '22%', right: '6%', delay: 0.8 },
  { text: '🧬 C', top: '55%', left: '15%', delay: 1.5 },
  { text: '🗄️ MySQL', top: '50%', right: '18%', delay: 2.0 },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const blobFilterRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title drops in with bounce on load
      gsap.from('.hero-bounce-target', {
        y: 120,
        opacity: 0,
        duration: 1.2,
        ease: 'back.out(1.7)',
        stagger: 0.15,
        delay: 0.3,
      });

      // Subtitle floats up
      gsap.from(subtitleRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.8,
      });

      // Floating tags bounce in one by one and float continuously
      const tagWrappers = sectionRef.current.querySelectorAll('.hero-scatter-wrapper');
      
      tagWrappers.forEach((wrapper, i) => {
        const innerTag = wrapper.querySelector('.hero-float-tag');
        
        // Initial entrance bounce
        gsap.from(innerTag, {
          scale: 0,
          opacity: 0,
          rotation: gsap.utils.random(-20, 20),
          duration: 0.6,
          ease: 'back.out(2)',
          delay: 1 + i * 0.2,
        });

        // Continuous floating
        gsap.to(innerTag, {
          y: gsap.utils.random(-12, 12),
          x: gsap.utils.random(-8, 8),
          rotation: gsap.utils.random(-5, 5),
          duration: gsap.utils.random(3, 5),
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: i * 0.3,
        });
      });

      // ==============================================
      // SCROLL: Title comes TOWARD the screen
      // + blurs heavily while scaling up massively
      // to pass "beyond the screen"
      // ==============================================
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1, // Smooth scrub so it reverses perfectly on scroll up
        }
      });

      // Force hardware acceleration
      gsap.set(titleRef.current, { willChange: 'transform, filter, opacity' });

      tl.to(titleRef.current, {
        scale: 12, // Reduced from 25 to 12 to prevent extreme layout recalculation glitches
        y: 200, 
        filter: 'blur(10px)', 
        ease: 'power2.in', 
      }, 0)
      .to(titleRef.current, {
        opacity: 0, 
        ease: 'power4.in',
      }, 0.5); 

      // Tags and Status scatter away on scroll (outer wrapper decoupling)
      tagWrappers.forEach((wrapper) => {
        gsap.to(wrapper, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '55% top',
            scrub: 1,
            overwrite: 'auto', // Ensure no conflicts
          },
          x: gsap.utils.random(-250, 250),
          y: gsap.utils.random(-180, 180),
          opacity: 0,
          scale: 0.4,
          rotation: gsap.utils.random(-40, 40),
        });
      });

      // Status bubble flies away
      gsap.to('.hero-status-wrapper', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '40% top',
          scrub: 1,
        },
        y: -100,
        opacity: 0,
        scale: 0.8,
      });

      // Subtitle rushes forward
      gsap.to(subtitleRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '55% top',
          scrub: 1,
        },
        scale: 1.8,
        opacity: 0,
        filter: 'blur(10px)',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hero-section section" id="hero">
      {/* Floating status */}
      <div className="hero-status-wrapper" style={{ position: 'absolute', top: '12%', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
        <div className="hero-status">
          <div className="hero-status-dot" />
          <span>Available for work</span>
          <span className="hero-status-divider">·</span>
          <span>B.Tech CSE — AI & ML</span>
        </div>
      </div>

      {/* Floating tag pills (decoupled inner/outer) */}
      {floatingTags.map((tag, i) => (
        <div
          key={i}
          className="hero-scatter-wrapper"
          style={{
            position: 'absolute',
            top: tag.top,
            bottom: tag.bottom,
            left: tag.left,
            right: tag.right,
            zIndex: 5,
          }}
        >
          <div className="hero-float-tag">
            {tag.text}
          </div>
        </div>
      ))}

      {/* Main title */}
      <div ref={titleRef} className="hero-title-container">
        <h1 className="hero-title hero-bounce-target">
          <span className="hero-title-line">ARYAN</span>
          <span className="hero-title-line hero-title-second">CHAND</span>
        </h1>

        <div className="hero-subtitle-inline hero-bounce-target">
          <span className="text-accent">MACHINE LEARNING</span>
          <span className="hero-year">© 2026</span>
        </div>
      </div>

      {/* Subtitle */}
      <div ref={subtitleRef} className="hero-subtitle">
        <p>B.Tech Computer Science & Engineering — AI & Machine Learning Specialization</p>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator">
        <div className="hero-scroll-bounce">↓</div>
        <span>scroll to explore</span>
      </div>
    </section>
  );
}
