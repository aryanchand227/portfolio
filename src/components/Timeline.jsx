import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION } from '../data/portfolioData';
import './Timeline.css';

gsap.registerPlugin(ScrollTrigger);

export default function Timeline() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.journey-reveal', {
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
    <section ref={sectionRef} className="section section-divider journey-section" id="journey">
      <div className="section-inner">
        <div className="journey-header-row journey-reveal">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-eyebrow">
              <span className="section-eyebrow-line" />
              <span>05 // Event Horizon</span>
            </div>
            <h2 className="section-title">
              Education &amp; <span className="text-gradient">Milestones</span>
            </h2>
            <p className="section-subtitle">
              Academic trajectory and competitive engineering milestones shaping my foundation
              in computer science and AI.
            </p>
          </div>

          {/* Minimalist cosmic singularity emblem preserving the site's signature motif */}
          <div className="singularity-emblem" aria-hidden="true">
            <div className="singularity-halo" />
            <div className="singularity-disk" />
            <div className="singularity-core" />
          </div>
        </div>

        <div className="journey-grid">
          {/* Education column */}
          <div className="journey-column">
            <div className="journey-col-heading journey-reveal">
              <GraduationCap size={17} />
              <span>Education</span>
            </div>

            <div className="orbital-timeline">
              {EDUCATION.map((item) => (
                <div key={item.institution} className="timeline-item journey-reveal">
                  <div className="timeline-node" aria-hidden="true">
                    <span className="timeline-node-dot" />
                  </div>
                  <div className="timeline-card cosmic-card">
                    <div className="timeline-card-top">
                      <span className="timeline-period">{item.period}</span>
                      <span
                        className={`timeline-status ${
                          item.status === 'Current' ? 'is-current' : ''
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="timeline-institution">{item.institution}</h3>
                    <p className="timeline-program">{item.program}</p>
                    <div className="timeline-card-footer">
                      <span className="timeline-score">{item.score}</span>
                      <span className="timeline-location">
                        <MapPin size={12} />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements column */}
          <div className="journey-column">
            <div className="journey-col-heading journey-reveal">
              <Trophy size={17} />
              <span>Hackathons &amp; Recognition</span>
            </div>

            <div className="orbital-timeline">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.title} className="timeline-item journey-reveal">
                  <div className="timeline-node timeline-node-violet" aria-hidden="true">
                    <span className="timeline-node-dot" />
                  </div>
                  <div className="timeline-card cosmic-card">
                    <div className="timeline-card-top">
                      <span className="timeline-period">{item.period}</span>
                      <span className="timeline-status is-award">{item.placement}</span>
                    </div>
                    <h3 className="timeline-institution">{item.title}</h3>
                    <p className="timeline-program">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
