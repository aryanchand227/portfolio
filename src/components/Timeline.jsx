import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Timeline.css';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  // --- PROJECTS ---
  {
    year: 'Jan–May 2026',
    title: 'University Portal 🏛️',
    desc: 'Developed a full-stack University Management System using Django and MySQL.',
    status: 'SHIPPED',
    emoji: '🏛️',
    category: 'PROJECTS',
  },
  {
    year: 'Oct–Dec 2025',
    title: 'Fraud Detection 🛡️',
    desc: 'Built an end-to-end ML model for credit card fraud detection with 91% recall.',
    status: 'DEPLOYED',
    emoji: '🚀',
    category: 'PROJECTS',
  },
  // --- TRAINING ---
  {
    year: 'Jun–Aug 2025',
    title: 'Summer Training ☀️',
    desc: 'Machine Learning training program. Practical experience with data structures and expert reasoning.',
    status: 'COMPLETED',
    emoji: '💻',
    category: 'TRAINING',
  },
  // --- CERTIFICATES ---
  {
    year: 'Jan–Mar 2026',
    title: 'Advanced AI Cert 🏅',
    desc: 'DeepLearning.AI certification in Advanced Learning Algorithms and Neural Networks.',
    status: 'CERTIFIED',
    emoji: '🤖',
    category: 'CERTIFICATES',
  },
  {
    year: 'May–Aug 2025',
    title: 'ML Specialization 🧠',
    desc: 'DeepLearning.AI certification in Supervised and Unsupervised Learning. Mastered core ML algorithms.',
    status: 'CERTIFIED',
    emoji: '📜',
    category: 'CERTIFICATES',
  },
  // --- EDUCATION ---
  {
    year: 'Aug 2023',
    title: 'B.Tech CSE — LPU ✈️',
    desc: 'Started B.Tech in Computer Science with AI & ML specialization at Lovely Professional University.',
    status: 'ENROLLED',
    emoji: '🏫',
    category: 'EDUCATION',
  },
  {
    year: '2021–2023',
    title: 'Intermediate — MPC 🎓',
    desc: 'Narayana IIT Academy. Scored 91.1% — focused on Mathematics, Physics, and Chemistry.',
    status: 'COMPLETED',
    emoji: '🧪',
    category: 'EDUCATION',
  },
  {
    year: 'Apr 2021',
    title: 'High School 🏫',
    desc: 'Narayan High School. Scored 95% — started exploring the world of computation and logic.',
    status: 'COMPLETED',
    emoji: '🎒',
    category: 'EDUCATION',
  },
];

export default function Timeline() {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const holeRef = useRef(null);
  const categoryRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: '+=6000',
          pin: true,
          scrub: 1.5,
        }
      });

      // Reveal the Black Hole
      tl.from(holeRef.current, {
        scale: 0,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      }, 0);

      cardsRef.current.forEach((card, i) => {
        const isLeft = i % 2 === 0;
        const timelineStart = 0.5 + i * 0.8;
        
        // Update category label text
        tl.to(categoryRef.current, {
          onStart: () => {
            categoryRef.current.innerText = milestones[i].category;
          },
          duration: 0.1,
        }, timelineStart);

        gsap.set(card, {
          scale: 0,
          opacity: 0,
          z: -1000,
          x: 0,
          y: 0,
        });

        tl.to(card, {
          scale: 1,
          opacity: 1,
          z: 300,
          x: isLeft ? -380 : 380,
          y: gsap.utils.random(-60, 60),
          duration: 1.5,
          ease: 'power3.out',
        }, timelineStart);

        if (i < milestones.length - 1) {
          tl.to(card, {
            scale: 2,
            opacity: 0,
            filter: 'blur(20px)',
            duration: 1,
            ease: 'power2.in',
            z: 1200, // Pass into the "screen"
          }, timelineStart + 1.5);
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section section-divider timeline-section" id="timeline">
      <div className="text-mono" style={{ paddingLeft: '2rem', paddingTop: '2rem' }}>04 // Singularity</div>

      <div className="accent-bar" style={{ paddingLeft: '2rem' }}>
        <h2 className="text-section-title">
          <span className="text-accent">Event</span> Horizon
        </h2>
      </div>

      <div ref={wrapperRef} className="timeline-pinned-wrapper">
        
        {/* Dynamic Category Heading */}
        <div ref={categoryRef} className="timeline-category-label text-mono">
          PROJECTS
        </div>

        {/* CSS 3D Black Hole */}
        <div ref={holeRef} className="black-hole-container">
          <div className="black-hole">
            <div className="bh-core"></div>
            <div className="bh-event-horizon"></div>
            <div className="bh-accretion-disk"></div>
            <div className="bh-light-distortion"></div>
            <div className="bh-photon-sphere"></div>
          </div>
        </div>

        <div className="timeline-3d-scene">
          {milestones.map((m, i) => (
            <div 
              key={i} 
              className={`timeline-3d-card ${i % 2 === 0 ? 'card-left' : 'card-right'}`}
              ref={(el) => cardsRef.current[i] = el}
            >
              <div className="timeline-card-content glass-strong">
                <div className="timeline-card-header">
                  <div className="timeline-card-year">{m.year}</div>
                  <div className="timeline-float-emoji">{m.emoji}</div>
                </div>
                <div className="timeline-status">{m.status}</div>
                <h3 className="timeline-title">{m.title}</h3>
                <p className="timeline-desc">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="timeline-scroll-indicator">
          🕳️ scrolling into the void...
        </div>
      </div>
    </section>
  );
}
