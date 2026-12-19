import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { CERTIFICATES, TRAINING } from '../data/portfolioData';
import './Credentials.css';

gsap.registerPlugin(ScrollTrigger);

export default function Credentials() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.cred-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.7,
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
    <section
      ref={sectionRef}
      className="section section-divider credentials-section"
      id="credentials"
    >
      <div className="section-inner">
        <div className="section-header cred-reveal">
          <div className="section-eyebrow">
            <span className="section-eyebrow-line" />
            <span>04 // Credentials</span>
          </div>
          <h2 className="section-title">
            Training &amp; <span className="text-gradient">Certifications</span>
          </h2>
        </div>

        {/* Summer training featured row */}
        {TRAINING.map((item) => (
          <div key={item.title} className="training-card cosmic-card cred-reveal">
            <div className="training-icon">
              <GraduationCap size={22} />
            </div>
            <div className="training-body">
              <div className="training-header">
                <div>
                  <div className="training-issuer">{item.issuer}</div>
                  <h3 className="training-title">{item.title}</h3>
                </div>
                <span className="cred-date">{item.duration}</span>
              </div>
              <p className="training-summary">{item.summary}</p>
              <div className="training-footer">
                <div className="training-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tech-badge">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cred-link"
                >
                  <span>View Certificate</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* DeepLearning.AI Certifications grid */}
        <div className="certificates-grid">
          {CERTIFICATES.map((cert) => (
            <a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card cosmic-card cred-reveal"
            >
              <div className="cert-top">
                <div className="cert-icon">
                  <Award size={18} />
                </div>
                <ExternalLink size={15} className="cert-arrow" />
              </div>
              <div className="cert-issuer">{cert.issuer}</div>
              <h3 className="cert-title">{cert.title}</h3>
              <div className="cert-date">{cert.duration}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
