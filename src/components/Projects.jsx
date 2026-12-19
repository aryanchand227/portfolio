import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  Globe,
  Sparkles,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

function MultiAgentVisual() {
  // 14 outer agent nodes arranged around a central StateGraph hub
  const outerNodes = Array.from({ length: 14 }, (_, idx) => {
    const angle = (idx / 14) * Math.PI * 2 - Math.PI / 2;
    const rx = idx % 2 === 0 ? 112 : 84;
    const ry = idx % 2 === 0 ? 84 : 62;
    return {
      id: idx + 1,
      x: 160 + Math.cos(angle) * rx,
      y: 120 + Math.sin(angle) * ry,
      color: idx % 3 === 0 ? '#67E8F9' : idx % 3 === 1 ? '#4D8DFF' : '#8B5CF6',
    };
  });

  return (
    <div className="project-visual-panel" aria-hidden="true">
      <div className="visual-label-row">
        <span>ARCH // LANGGRAPH STATEGRAPH</span>
        <span className="visual-pill-live">14 AGENTS</span>
      </div>
      <svg viewBox="0 0 320 240" fill="none" className="project-visual-svg">
        <defs>
          <radialGradient id="ma-hub" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4D8DFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#4D8DFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="120" r="64" fill="url(#ma-hub)" />
        <ellipse cx="160" cy="120" rx="112" ry="84" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 5" />
        <ellipse cx="160" cy="120" rx="84" ry="62" stroke="rgba(77,141,255,0.18)" />

        {outerNodes.map((node, i) => {
          const next = outerNodes[(i + 1) % outerNodes.length];
          return (
            <g key={node.id}>
              <line
                x1="160"
                y1="120"
                x2={node.x}
                y2={node.y}
                stroke={node.color}
                strokeOpacity="0.28"
                strokeWidth="0.9"
              />
              {i % 2 === 0 && (
                <line
                  x1={node.x}
                  y1={node.y}
                  x2={next.x}
                  y2={next.y}
                  stroke="rgba(148,163,184,0.16)"
                  strokeWidth="0.7"
                />
              )}
              <circle cx={node.x} cy={node.y} r="6.5" fill="#0B1020" stroke={node.color} strokeWidth="1.2" />
              <circle cx={node.x} cy={node.y} r="2.2" fill={node.color} />
            </g>
          );
        })}

        <circle cx="160" cy="120" r="24" fill="#0B1020" stroke="rgba(103,232,249,0.55)" strokeWidth="1.4" />
        <text
          x="160"
          y="117"
          textAnchor="middle"
          fill="#F8FAFC"
          fontFamily="JetBrains Mono, monospace"
          fontSize="7.5"
          fontWeight="600"
        >
          STATE
        </text>
        <text
          x="160"
          y="128"
          textAnchor="middle"
          fill="#67E8F9"
          fontFamily="JetBrains Mono, monospace"
          fontSize="7"
        >
          GRAPH
        </text>
      </svg>
      <div className="visual-footer-meta">
        <span>Shared State · Conditional Routing</span>
        <span>Groq + SSE</span>
      </div>
    </div>
  );
}

function ClassifierVisual() {
  const circumference = 2 * Math.PI * 36;
  const accOffset = circumference * (1 - 0.9856);
  const f1Offset = circumference * (1 - 0.9755);

  return (
    <div className="project-visual-panel" aria-hidden="true">
      <div className="visual-label-row">
        <span>EVAL // DISTILBERT TEST SET</span>
        <span className="visual-pill-live">PYTORCH</span>
      </div>

      <div className="classifier-rings">
        <div className="metric-ring-card">
          <svg viewBox="0 0 96 96" className="metric-ring-svg">
            <defs>
              <linearGradient id="ring-acc" x1="0" y1="0" x2="96" y2="96">
                <stop offset="0%" stopColor="#4D8DFF" />
                <stop offset="100%" stopColor="#67E8F9" />
              </linearGradient>
            </defs>
            <circle cx="48" cy="48" r="36" fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="6" />
            <circle
              cx="48"
              cy="48"
              r="36"
              fill="none"
              stroke="url(#ring-acc)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={accOffset}
              transform="rotate(-90 48 48)"
            />
            <text
              x="48"
              y="52"
              textAnchor="middle"
              fill="#F8FAFC"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="14"
              fontWeight="700"
            >
              98.56%
            </text>
          </svg>
          <span className="metric-ring-label">Accuracy</span>
        </div>

        <div className="metric-ring-card">
          <svg viewBox="0 0 96 96" className="metric-ring-svg">
            <defs>
              <linearGradient id="ring-f1" x1="0" y1="0" x2="96" y2="96">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#67E8F9" />
              </linearGradient>
            </defs>
            <circle cx="48" cy="48" r="36" fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="6" />
            <circle
              cx="48"
              cy="48"
              r="36"
              fill="none"
              stroke="url(#ring-f1)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={f1Offset}
              transform="rotate(-90 48 48)"
            />
            <text
              x="48"
              y="52"
              textAnchor="middle"
              fill="#F8FAFC"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="14"
              fontWeight="700"
            >
              97.55%
            </text>
          </svg>
          <span className="metric-ring-label">F1-Score</span>
        </div>
      </div>

      <div className="classifier-pipeline">
        <span>Email · SMS · Phishing</span>
        <span className="pipeline-arrow">→</span>
        <span>DistilBERT</span>
        <span className="pipeline-arrow">→</span>
        <span className="pipeline-output">Spam / Ham</span>
      </div>

      <div className="visual-footer-meta">
        <span>Class Probabilities & Confidence</span>
        <span>HF Hub</span>
      </div>
    </div>
  );
}

function SentinelVisual() {
  const stages = [
    { step: '01', name: 'Natural-Language Query', detail: 'Groq LLM + Pydantic Spec', color: '#4D8DFF' },
    { step: '02', name: 'Query DSL Compiler', detail: 'Elasticsearch 8.x + Allowlist', color: '#67E8F9' },
    { step: '03', name: 'Wazuh Normalization', detail: 'JWT Auth · Alert Correlation', color: '#8B5CF6' },
    { step: '04', name: 'Risk Score & Reports', detail: 'MITRE ATT&CK · 0–100 · SHA-256', color: '#34D399' },
  ];

  return (
    <div className="project-visual-panel" aria-hidden="true">
      <div className="visual-label-row">
        <span>PIPELINE // SIEM ASSISTANT</span>
        <span className="visual-pill-live">134 TESTS</span>
      </div>

      <div className="sentinel-pipeline">
        {stages.map((stage, i) => (
          <div key={stage.step} className="sentinel-stage">
            <span className="sentinel-dot" style={{ background: stage.color, boxShadow: `0 0 10px ${stage.color}` }} />
            <div className="sentinel-stage-copy">
              <div className="sentinel-stage-title">{stage.name}</div>
              <div className="sentinel-stage-detail">{stage.detail}</div>
            </div>
            <span className="sentinel-step">{stage.step}</span>
            {i < stages.length - 1 && <span className="sentinel-connector" />}
          </div>
        ))}
      </div>

      <div className="visual-footer-meta">
        <span>Export: PDF · JSON · CSV</span>
        <span>PostgreSQL</span>
      </div>
    </div>
  );
}

function ProjectVisual({ type }) {
  if (type === 'multi-agent') return <MultiAgentVisual />;
  if (type === 'classifier') return <ClassifierVisual />;
  return <SentinelVisual />;
}

function ProjectCard({ project }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      ref={cardRef}
      className="featured-project-card cosmic-card project-reveal"
      onMouseMove={handleMouseMove}
    >
      <div className="project-spotlight" aria-hidden="true" />

      {/* Header bar */}
      <div className="project-meta-bar">
        <div className="project-meta-left">
          <span className="project-num">{project.number}</span>
          <span className="project-category-badge">{project.category}</span>
          {project.sourceNote && (
            <span className="project-source-note">{project.sourceNote}</span>
          )}
        </div>
        <div className="project-duration">
          <Clock size={13} />
          <span>{project.duration}</span>
        </div>
      </div>

      {/* Main 2-column content */}
      <div className="project-body-grid">
        <div className="project-info">
          <h3 className="project-heading">{project.title}</h3>
          <p className="project-summary">{project.description}</p>

          {/* Metrics strip */}
          <div className="project-metrics-grid">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="project-metric-box">
                <span className="project-metric-value">{metric.value}</span>
                <span className="project-metric-label">{metric.label}</span>
              </div>
            ))}
          </div>

          {/* Key features */}
          <div className="project-features-block">
            <div className="project-block-label">Key Capabilities</div>
            <ul className="project-features-list">
              {project.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={14} className="feature-check" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div className="project-stack-block">
            <div className="project-block-label">Technology Stack</div>
            <div className="project-stack-list">
              {project.stack.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Deployment & Links */}
          <div className="project-footer-bar">
            <div className="project-actions">
              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary project-action-btn"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                  <ExternalLink size={13} />
                </a>
              ) : (
                <span
                  className="btn btn-placeholder"
                  role="note"
                  title="Placeholder: add the verified GitHub repository URL in src/data/portfolioData.js"
                >
                  <Github size={14} />
                  <span>GitHub · URL Pending</span>
                </span>
              )}

              {project.links.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary project-action-btn"
                >
                  <Globe size={15} />
                  <span>Live Demo</span>
                  <ExternalLink size={13} />
                </a>
              ) : (
                <span
                  className="btn btn-placeholder"
                  role="note"
                  title="Placeholder: add the verified Live Demo URL in src/data/portfolioData.js"
                >
                  <Globe size={14} />
                  <span>Live Demo · URL Pending</span>
                </span>
              )}

              {project.visualType === 'classifier' && (
                project.links.model ? (
                  <a
                    href={project.links.model}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost project-action-btn"
                  >
                    <Sparkles size={14} />
                    <span>HF Model</span>
                    <ExternalLink size={12} />
                  </a>
                ) : (
                  <span
                    className="btn btn-placeholder"
                    role="note"
                    title="Placeholder: add the verified Hugging Face Hub model URL in src/data/portfolioData.js"
                  >
                    <Sparkles size={14} />
                    <span>HF Hub · URL Pending</span>
                  </span>
                )
              )}
            </div>

            {project.deployment && (
              <span className="project-deployment">{project.deployment}</span>
            )}
          </div>
        </div>

        {/* Architectural visual schematic */}
        <div className="project-visual-col">
          <ProjectVisual type={project.visualType} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.project-reveal');
      cards.forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section section-divider projects-section" id="projects">
      <div className="section-inner">
        <div className="section-header project-reveal">
          <div className="section-eyebrow">
            <span className="section-eyebrow-line" />
            <span>02 // Selected Projects</span>
          </div>
          <h2 className="section-title">
            Featured <span className="text-gradient">AI Systems</span>
          </h2>
          <p className="section-subtitle">
            Production-oriented applications spanning multi-agent LLM orchestration,
            transformer-based NLP classification, and conversational security analytics.
          </p>
        </div>

        <div className="projects-stack">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
