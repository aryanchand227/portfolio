import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Cpu,
  Download,
  ExternalLink,
  GraduationCap,
  Layers,
  Trophy,
} from 'lucide-react';
import { ABOUT, PROFILE } from '../data/portfolioData';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHT_ICONS = [GraduationCap, Cpu, Layers, Trophy];

const SYSTEM_TELEMETRY = [
  { key: 'ROLE', value: 'AI / ML Engineer' },
  { key: 'DEGREE', value: 'B.Tech CSE · LPU' },
  { key: 'DOMAINS', value: 'LLMs · NLP · Agentic AI' },
  { key: 'BASE', value: 'Hyderabad & Punjab, IN' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section section-divider about-section" id="about">
      <div className="section-inner">
        <div className="section-header about-reveal">
          <div className="section-eyebrow">
            <span className="section-eyebrow-line" />
            <span>01 // About</span>
          </div>
          <h2 className="section-title">
            Engineering Intelligent Systems{' '}
            <span className="text-gradient">End to End.</span>
          </h2>
        </div>

        <div className="about-layout">
          {/* Editorial copy */}
          <div className="about-editorial about-reveal">
            {ABOUT.paragraphs.map((text, index) => (
              <p
                key={index}
                className={index === 0 ? 'about-lead' : 'about-paragraph'}
              >
                {text}
              </p>
            ))}

            <div className="about-actions">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>View Resume</span>
                <ExternalLink size={15} />
              </a>
              <a href={PROFILE.resumeUrl} download className="btn btn-ghost">
                <Download size={15} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Abstract cosmic mission panel (replaces profile picture) */}
          <aside className="about-panel cosmic-card about-reveal" aria-label="Engineer profile overview">
            <div className="about-panel-header">
              <span className="about-panel-dot" aria-hidden="true" />
              <span className="about-panel-code">SYSTEM // PROFILE</span>
            </div>

            <div className="about-orbital-graphic" aria-hidden="true">
              <svg viewBox="0 0 280 180" fill="none" className="about-orbital-svg">
                <defs>
                  <linearGradient id="about-arc" x1="0" y1="0" x2="280" y2="180" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#4D8DFF" />
                    <stop offset="55%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#67E8F9" />
                  </linearGradient>
                  <radialGradient id="about-node-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#4D8DFF" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#4D8DFF" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="140" cy="90" r="68" fill="url(#about-node-glow)" />
                <ellipse
                  cx="140"
                  cy="90"
                  rx="116"
                  ry="42"
                  transform="rotate(-14 140 90)"
                  stroke="url(#about-arc)"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
                <ellipse
                  cx="140"
                  cy="90"
                  rx="92"
                  ry="32"
                  transform="rotate(20 140 90)"
                  stroke="url(#about-arc)"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
                <circle cx="140" cy="90" r="22" stroke="rgba(103, 232, 249, 0.45)" strokeWidth="1" />
                <circle cx="140" cy="90" r="6" fill="#67E8F9" />
                <circle cx="242" cy="64" r="3.5" fill="#4D8DFF" />
                <circle cx="62" cy="62" r="3" fill="#8B5CF6" />
                <circle cx="188" cy="134" r="3" fill="#67E8F9" />
                <line x1="140" y1="90" x2="242" y2="64" stroke="#4D8DFF" strokeOpacity="0.28" strokeWidth="0.9" />
                <line x1="140" y1="90" x2="62" y2="62" stroke="#8B5CF6" strokeOpacity="0.28" strokeWidth="0.9" />
                <line x1="140" y1="90" x2="188" y2="134" stroke="#67E8F9" strokeOpacity="0.28" strokeWidth="0.9" />
              </svg>
            </div>

            <dl className="about-telemetry-list">
              {SYSTEM_TELEMETRY.map((item) => (
                <div key={item.key} className="about-telemetry-row">
                  <dt>{item.key}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        {/* Concise highlight cards */}
        <div className="about-highlights about-reveal">
          {ABOUT.highlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
            return (
              <div key={item.label} className="about-highlight-card cosmic-card">
                <div className="about-highlight-icon">
                  <Icon size={18} />
                </div>
                <div className="about-highlight-label">{item.label}</div>
                <div className="about-highlight-value">{item.value}</div>
                <div className="about-highlight-detail">{item.detail}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
