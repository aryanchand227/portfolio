import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, Play } from 'lucide-react';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

// Each skill with name and devicon class
const skillsRow1 = [
  { name: 'Python', icon: 'devicon-python-plain' },
  { name: 'Java', icon: 'devicon-java-plain' },
  { name: 'C++', icon: 'devicon-cplusplus-plain' },
  { name: 'C', icon: 'devicon-c-plain' },
  { name: 'Kotlin', icon: 'devicon-kotlin-plain' },
  { name: 'MySQL', icon: 'devicon-mysql-plain' },
  { name: 'Flask', icon: 'devicon-flask-original' },
];

const skillsRow2 = [
  { name: 'PyTorch', icon: 'devicon-pytorch-original' },
  { name: 'TensorFlow', icon: 'devicon-tensorflow-original' },
  { name: 'Keras', icon: 'devicon-keras-plain' },
  { name: 'Scikit-learn', icon: 'devicon-python-plain' },
  { name: 'NLTK', icon: 'devicon-python-plain' },
  { name: 'spaCy', icon: 'devicon-python-plain' },
  { name: 'Streamlit', icon: 'devicon-python-plain' },
  { name: 'Django', icon: 'devicon-django-plain' },
];

const skillsRow3 = [
  { name: 'VS Code', icon: 'devicon-vscode-plain' },
  { name: 'Git', icon: 'devicon-git-plain' },
  { name: 'GitHub', icon: 'devicon-github-original' },
  { name: 'Kaggle', icon: 'devicon-kaggle-plain' },
  { name: 'Linux', icon: 'devicon-linux-plain' },
  { name: 'IntelliJ', icon: 'devicon-intellij-plain' },
  { name: 'Android Studio', icon: 'devicon-androidstudio-plain' },
];

function MarqueeRow({ skills, direction = 'left', speed = 30, isPaused }) {
  const trackRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const itemsWidth = track.scrollWidth / 2;

    if (direction === 'left') {
      animRef.current = gsap.to(track, {
        x: -itemsWidth,
        duration: speed,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % itemsWidth),
        },
      });
    } else {
      gsap.set(track, { x: -itemsWidth });
      animRef.current = gsap.to(track, {
        x: 0,
        duration: speed,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => {
            const val = parseFloat(x);
            return val >= 0 ? val - itemsWidth : val;
          }),
        },
      });
    }

    return () => {
      if (animRef.current) animRef.current.kill();
    };
  }, [direction, speed]);

  useEffect(() => {
    if (!animRef.current) return;
    if (isPaused) {
      animRef.current.pause();
    } else {
      animRef.current.resume();
    }
  }, [isPaused]);

  // Slow down on hover, speed up on leave
  const handleMouseEnter = () => {
    if (animRef.current && !isPaused) {
      gsap.to(animRef.current, { timeScale: 0.3, duration: 0.6 });
    }
  };
  const handleMouseLeave = () => {
    if (animRef.current && !isPaused) {
      gsap.to(animRef.current, { timeScale: 1, duration: 0.6 });
    }
  };

  const allSkills = [...skills, ...skills]; // duplicate for seamless loop

  return (
    <div
      className="marquee-row"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={trackRef} className="marquee-track">
        {allSkills.map((skill, i) => (
          <div key={`${skill.name}-${i}`} className="skill-card glass">
            <i className={`${skill.icon} skill-icon`} />
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 40%',
          scrub: 1,
        },
        x: -80,
        opacity: 0,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section section-divider skills-section"
      id="skills"
    >
      <div className="skills-header">
        <div>
          <div className="text-mono" style={{ marginBottom: '1.5rem' }}>
            03 // TECH STACK
          </div>
          <div ref={headingRef} className="accent-bar">
            <h2 className="text-section-title">
              <span className="text-accent">SKILLS</span> ORBIT
            </h2>
          </div>
        </div>

        <button
          className="pause-btn magnetic-btn"
          onClick={() => setIsPaused(!isPaused)}
          aria-label={isPaused ? 'Resume scrolling' : 'Pause scrolling'}
        >
          {isPaused ? <Play size={14} /> : <Pause size={14} />}
          <span>{isPaused ? 'RESUME' : 'PAUSE'}</span>
        </button>
      </div>

      <div className="skills-row-label">
        <span>LANGUAGES & DATABASE</span>
      </div>
      <MarqueeRow skills={skillsRow1} direction="left" speed={25} isPaused={isPaused} />

      <div className="skills-row-label">
        <span>LIBRARIES & FRAMEWORKS</span>
      </div>
      <MarqueeRow skills={skillsRow2} direction="right" speed={30} isPaused={isPaused} />

      <div className="skills-row-label">
        <span>PLATFORMS</span>
      </div>
      <MarqueeRow skills={skillsRow3} direction="left" speed={28} isPaused={isPaused} />
    </section>
  );
}
