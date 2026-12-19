import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  const sectionRef = useRef(null);
  const orbitRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-enter', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-orbital-art', {
        scale: 0.92,
        opacity: 0,
        duration: 1.2,
        ease: 'power2.out',
        delay: 0.15,
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    const handleMouseMove = (e) => {
      if (!orbitRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      gsap.to(orbitRef.current, {
        x,
        y,
        duration: 1.2,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero-section" id="hero">
      {/* Subtle abstract cosmic orbital background visual (no profile photo) */}
      <div className="hero-orbital-wrap" aria-hidden="true">
        <div ref={orbitRef} className="hero-orbital-art">
          <svg
            viewBox="0 0 640 640"
            fill="none"
            className="hero-orbital-svg"
          >
            <defs>
              <linearGradient id="orbit-grad-1" x1="0" y1="0" x2="640" y2="640" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4D8DFF" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="orbit-grad-2" x1="640" y1="0" x2="0" y2="640" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.35" />
                <stop offset="60%" stopColor="#4D8DFF" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.06" />
              </linearGradient>
              <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4D8DFF" stopOpacity="0.22" />
                <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#05070D" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="320" cy="320" r="210" fill="url(#core-glow)" />

            {/* Concentric precision rings */}
            <g className="orbit-ring-slow">
              <circle
                cx="320"
                cy="320"
                r="268"
                stroke="url(#orbit-grad-1)"
                strokeWidth="1"
                strokeDasharray="4 10"
              />
              <circle cx="320" cy="52" r="3.5" fill="#67E8F9" />
              <circle cx="588" cy="320" r="2.5" fill="#4D8DFF" />
              <circle cx="130" cy="509" r="2.5" fill="#8B5CF6" />
            </g>

            {/* Tilted orbital ellipse A */}
            <g className="orbit-ring-medium">
              <ellipse
                cx="320"
                cy="320"
                rx="235"
                ry="96"
                transform="rotate(-24 320 320)"
                stroke="url(#orbit-grad-1)"
                strokeWidth="1.15"
              />
              <circle cx="534" cy="225" r="4" fill="#4D8DFF" />
              <circle cx="106" cy="415" r="3" fill="#67E8F9" opacity="0.85" />
            </g>

            {/* Tilted orbital ellipse B */}
            <g className="orbit-ring-reverse">
              <ellipse
                cx="320"
                cy="320"
                rx="208"
                ry="84"
                transform="rotate(34 320 320)"
                stroke="url(#orbit-grad-2)"
                strokeWidth="1"
              />
              <circle cx="492" cy="436" r="3.5" fill="#8B5CF6" />
              <circle cx="148" cy="204" r="2.5" fill="#F8FAFC" opacity="0.8" />
            </g>

            {/* Subtle inner neural constellation */}
            <g opacity="0.55">
              <line x1="252" y1="268" x2="320" y2="232" stroke="#4D8DFF" strokeOpacity="0.35" strokeWidth="0.8" />
              <line x1="320" y1="232" x2="394" y2="282" stroke="#8B5CF6" strokeOpacity="0.35" strokeWidth="0.8" />
              <line x1="394" y1="282" x2="362" y2="386" stroke="#67E8F9" strokeOpacity="0.3" strokeWidth="0.8" />
              <line x1="362" y1="386" x2="262" y2="372" stroke="#4D8DFF" strokeOpacity="0.3" strokeWidth="0.8" />
              <line x1="262" y1="372" x2="252" y2="268" stroke="#8B5CF6" strokeOpacity="0.3" strokeWidth="0.8" />
              <line x1="252" y1="268" x2="362" y2="386" stroke="#4D8DFF" strokeOpacity="0.18" strokeWidth="0.7" />
              <line x1="394" y1="282" x2="262" y2="372" stroke="#8B5CF6" strokeOpacity="0.18" strokeWidth="0.7" />
              <circle cx="252" cy="268" r="3" fill="#4D8DFF" />
              <circle cx="320" cy="232" r="2.5" fill="#67E8F9" />
              <circle cx="394" cy="282" r="3" fill="#8B5CF6" />
              <circle cx="362" cy="386" r="2.5" fill="#67E8F9" />
              <circle cx="262" cy="372" r="2.5" fill="#4D8DFF" />
            </g>

            {/* Inner horizon circle */}
            <circle
              cx="320"
              cy="320"
              r="118"
              stroke="rgba(148, 163, 184, 0.14)"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      {/* Main Typography-Driven Content */}
      <div className="hero-inner">
        <div className="hero-status-pill hero-enter">
          <span className="hero-status-dot" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </div>

        <h1 className="hero-name hero-enter">
          <span>ARYAN </span>
          <span className="text-gradient">CHAND</span>
        </h1>

        <p className="hero-role hero-enter">{PROFILE.roleLine}</p>

        <h2 className="hero-headline hero-enter">{PROFILE.headline}</h2>

        <p className="hero-description hero-enter">{PROFILE.heroDescription}</p>

        <div className="hero-cta-row hero-enter">
          <a href="#projects" className="btn btn-primary">
            <span>View Projects</span>
            <ArrowDownRight size={17} />
          </a>
          <a href={PROFILE.resumeUrl} download className="btn btn-secondary">
            <Download size={16} />
            <span>Download Resume</span>
          </a>
        </div>

        <div className="hero-socials hero-enter">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-link"
            aria-label="GitHub profile"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>
          <span className="hero-social-sep" aria-hidden="true" />
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-link"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={16} />
            <span>LinkedIn</span>
          </a>
          <span className="hero-social-sep" aria-hidden="true" />
          <a
            href={`mailto:${PROFILE.email}`}
            className="hero-social-link"
            aria-label="Send email"
          >
            <Mail size={16} />
            <span>{PROFILE.email}</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a href="#about" className="hero-scroll-cue" aria-label="Scroll to About section">
        <span className="hero-scroll-line" aria-hidden="true" />
        <span className="hero-scroll-label">Scroll to explore</span>
      </a>
    </section>
  );
}
