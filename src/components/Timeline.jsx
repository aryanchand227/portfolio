import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Timeline.css';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  // --- ACHIEVEMENTS ---
  {
    year: 'Feb 2025',
    title: 'Coding Ninjas Hackathon — Top 5 🏆',
    desc: 'Secured 5th place among multiple teams by building a travel-friendly budget planner application.',
    status: 'PLACED 5th',
    emoji: '🏆',
    category: 'ACHIEVEMENTS',
  },
  {
    year: 'Mar 2024',
    title: 'Code a Haunt 1.0 — 12th Place 👻',
    desc: 'Achieved 12th place by building a collaborative web application for student interaction.',
    status: 'PLACED 12th',
    emoji: '👻',
    category: 'ACHIEVEMENTS',
  },
  // --- EDUCATION ---
  {
    year: 'Since Aug 2023',
    title: 'B.Tech CSE — LPU ✈️',
    desc: 'Lovely Professional University. Specializing in AI & ML with a current CGPA of 7.10.',
    status: 'ENROLLED',
    emoji: '🏫',
    category: 'EDUCATION',
  },
  {
    year: 'Jun 2021 – Mar 2023',
    title: 'Intermediate — MPC 🎓',
    desc: 'Narayana IIT Academy. Scored 91.1% — focused on Mathematics, Physics, and Chemistry.',
    status: 'COMPLETED',
    emoji: '🧪',
    category: 'EDUCATION',
  },
  {
    year: 'Jul 2020 – May 2021',
    title: 'Matriculation 🎒',
    desc: 'Narayan High School. Scored 100% — started exploring computer science fundamentals and logic.',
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
  const titleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance for the section title
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
        y: 50,
        opacity: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: '+=4000', // Slightly more for better timing
          pin: true,
          scrub: 1.2,
          anticipatePin: 1.5,
        }
      });

      // Reset to first category when at the absolute start
      tl.add(() => {
        if (categoryRef.current && tl.scrollTrigger.direction === -1) {
          categoryRef.current.innerText = milestones[0].category;
        }
      }, 0.1);

      // Reveal the Black Hole
      tl.from(holeRef.current, {
        scale: 0,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      }, 0);

      cardsRef.current.forEach((card, i) => {
        const isLeft = i % 2 === 0;
        // i=0: 0.8, i=1: 3.3, i=2: 5.8, i=3: 8.3, i=4: 10.8
        const timelineStart = 0.8 + (i * 2.5); 

        gsap.set(card, {
          scale: 0.5,
          opacity: 0,
          z: -100,
          x: 0,
          y: 0,
        });

        tl.to(card, {
          scale: 1,
          opacity: 1,
          z: 0, 
          x: isLeft ? -300 : 300,
          y: gsap.utils.random(-15, 15),
          duration: 1.5,
          ease: 'power3.out',
        }, timelineStart);

        // Simple fade out exit
        tl.to(card, {
          scale: 0.9,
          opacity: 0,
          duration: 1.2,
          ease: 'power2.in',
          z: 200, 
          pointerEvents: 'none',
        }, timelineStart + 1.6);
      });

      // SINGLE PRECISE CATEGORY FLIP (between i=1 and i=2)
      // Milestone 1 (i=1) starts at 3.3 and finishes exit at 4.9
      // Milestone 2 (i=2) starts at 5.8
      tl.add(() => {
        const isForward = tl.scrollTrigger.direction === 1;
        if (categoryRef.current) {
          categoryRef.current.innerText = isForward ? "EDUCATION" : "ACHIEVEMENTS";
        }
      }, 5.0); // Exactly in the "void" between the two categories

      // Extra buffer at the end
      tl.to({}, { duration: 1 });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section section-divider timeline-section" id="timeline">
      <div className="text-mono" style={{ paddingLeft: '2rem', paddingTop: '2rem' }}>04 // Singularity</div>

      <div ref={titleRef} className="accent-bar" style={{ paddingLeft: '2rem' }}>
        <h2 className="text-section-title">
          <span className="text-accent">Event</span> Horizon
        </h2>
      </div>

      <div ref={wrapperRef} className="timeline-pinned-wrapper">
        
        {/* Dynamic Category Heading */}
        <div ref={categoryRef} className="timeline-category-label text-mono">
          ACHIEVEMENTS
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
