import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Cpu, Trophy, Eye, Download } from 'lucide-react';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', end: 'top 50%', scrub: 1 },
        x: -60,
        opacity: 0,
      });

      // Word-by-word cloud reveal — paragraph 1
      const words1 = text1Ref.current.querySelectorAll('.word');
      gsap.fromTo(words1, 
        { y: 30, opacity: 0, filter: 'blur(4px)' },
        {
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', end: 'top 20%', scrub: 1 },
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.05,
        }
      );

      // Word-by-word cloud reveal — paragraph 2
      const words2 = text2Ref.current.querySelectorAll('.word');
      gsap.fromTo(words2, 
        { y: 30, opacity: 0, filter: 'blur(4px)' },
        {
          scrollTrigger: { trigger: sectionRef.current, start: 'top 50%', end: 'top 10%', scrub: 1 },
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.05,
        }
      );

      // Image reveal
      gsap.from(imageRef.current, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 55%' },
        scale: 0.85,
        opacity: 0,
        rotation: 4,
        y: 40,
        duration: 1.2,
        ease: 'back.out(1.5)',
      });

      // Cards pop in with bounce
      const cards = sectionRef.current.querySelectorAll('.about-card');
      cards.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: 'top 85%' },
          y: 50,
          opacity: 0,
          scale: 0.9,
          rotation: gsap.utils.random(-3, 3),
          duration: 0.7,
          ease: 'back.out(1.7)',
          delay: i * 0.1,
        });

        // Gentle float
        gsap.to(card, {
          y: gsap.utils.random(-4, 4),
          duration: gsap.utils.random(3, 5),
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: i * 0.5,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const paragraph1 = "I am Aryan Chand, a Computer Science & Engineering student at Lovely Professional University specializing in Artificial Intelligence and Machine Learning. Having deep-rooted interests in supervised and unsupervised learning, I focus on building intelligent systems that bridges complex mathematics with real-world applications.";
  const paragraph2 = "My approach is driven by 'Craftsmanship through Code' — the ideal that intelligent systems should be robust, transparent, and efficient. Whether I'm developing fraud detection systems or engineering university portals, I aim to simplify complex data into actionable insights through rigorous machine learning pipelines.";

  const words1 = paragraph1.split(' ');
  const words2 = paragraph2.split(' ');

  return (
    <section ref={sectionRef} className="section section-divider about-section" id="about">
      <div className="text-mono" style={{ marginBottom: '1rem' }}>01 // About</div>

      <div ref={headingRef} className="accent-bar about-heading">
        <h2 className="text-section-title">
          <span className="text-accent">Who</span> am I? 👋
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-text-column">
          <div ref={text1Ref} className="about-text word-reveal">
            {words1.map((word, i) => (
              <span key={i} className="word">{word}</span>
            ))}
          </div>

          <div ref={text2Ref} className="about-text about-text-second word-reveal">
            {words2.map((word, i) => (
              <span key={`p2-${i}`} className="word">{word}</span>
            ))}
          </div>
          <div className="about-cv-actions">
            <a href="/ARYANCV.pdf" target="_blank" rel="noopener noreferrer" className="magnetic-btn cv-btn">
              <Eye size={18} />
              <span>View CV</span>
            </a>
            <a href="/ARYANCV.pdf" download className="magnetic-btn cv-btn cv-download">
              <Download size={18} />
              <span>Download</span>
            </a>
          </div>
        </div>

        <div className="about-image-column">
          <div className="about-image-wrapper glass-strong" ref={imageRef}>
            <img 
              src="/pfp.png" 
              alt="Profile" 
              className="about-image" 
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }} 
            />
            <div className="about-image-placeholder" style={{ display: 'none' }}>
              <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '1rem' }}>👨‍💻</span>
              YOUR IMAGE HERE<br/>
              <span style={{ fontSize: '0.65rem', opacity: 0.6, marginTop: '0.5rem', display: 'block' }}>Save image as <br/> /public/profile-placeholder.jpg</span>
            </div>
          </div>
        </div>
      </div>

      <div className="about-cards">
        <div className="about-card glass-strong">
          <div className="about-card-icon"><GraduationCap size={28} /></div>
          <div className="about-card-label">Education</div>
          <div className="about-card-value">B.Tech CSE</div>
          <div className="about-card-sub">AI & ML — LPU, Phagwara</div>
          <div className="about-card-detail">CGPA: 6.94</div>
        </div>

        <div className="about-card glass-strong">
          <div className="about-card-icon"><Cpu size={28} /></div>
          <div className="about-card-label">Focus</div>
          <div className="about-card-value">Machine Learning</div>
          <div className="about-card-sub">Neural Networks · Deep Learning · Backend Dev</div>
        </div>
      </div>
    </section>
  );
}
