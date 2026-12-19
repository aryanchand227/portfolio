import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_GROUPS } from '../data/portfolioData';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.skill-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section section-divider skills-section" id="skills">
      <div className="section-inner">
        <div className="skills-header-row skill-reveal">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-eyebrow">
              <span className="section-eyebrow-line" />
              <span>03 // Technical Stack</span>
            </div>
            <h2 className="section-title">
              Skills <span className="text-gradient">Orbit</span>
            </h2>
            <p className="section-subtitle">
              Tools, frameworks, and languages used to design, train, evaluate, and ship
              intelligent applications.
            </p>
          </div>

          <div className="skills-orbit-emblem" aria-hidden="true">
            <svg viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="48" stroke="rgba(77,141,255,0.22)" strokeDasharray="3 6" />
              <ellipse
                cx="60"
                cy="60"
                rx="50"
                ry="18"
                transform="rotate(-28 60 60)"
                stroke="rgba(139,92,246,0.35)"
              />
              <ellipse
                cx="60"
                cy="60"
                rx="42"
                ry="14"
                transform="rotate(32 60 60)"
                stroke="rgba(103,232,249,0.3)"
              />
              <circle cx="60" cy="60" r="6" fill="#4D8DFF" />
              <circle cx="102" cy="39" r="3" fill="#67E8F9" />
              <circle cx="24" cy="79" r="2.5" fill="#8B5CF6" />
            </svg>
          </div>
        </div>

        <div className="skills-bento-grid">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className={`skill-group-card cosmic-card skill-accent-${group.accent} skill-reveal`}
            >
              <div className="skill-group-top">
                <span className="skill-group-tag">{group.tag}</span>
                <span className="skill-group-count">{group.items.length} skills</span>
              </div>

              <h3 className="skill-group-title">{group.title}</h3>
              <p className="skill-group-desc">{group.description}</p>

              <div className="skill-chip-grid">
                {group.items.map((item) => (
                  <span key={item.name} className="skill-chip">
                    {item.icon ? (
                      <i className={`${item.icon} skill-chip-icon`} aria-hidden="true" />
                    ) : (
                      <span className="skill-chip-dot" aria-hidden="true" />
                    )}
                    <span>{item.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
