import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'CREDIT CARD FRAUD DETECTION',
    subtitle: 'Supervised ML Model',
    description: 'Developed a supervised ML fraud detection model using the Kaggle dataset. Implemented PCA feature analysis and compared Logistic Regression and Decision Tree models to prioritize recall over accuracy, achieving 91% recall.',
    tags: ['Python', 'Scikit-learn', 'Machine Learning', 'PCA'],
    number: '01',
    link: 'https://github.com/aryanchand227',
    date: 'Dec 2025',
  },
  {
    id: 2,
    title: 'UNIVERSITY PORTAL',
    subtitle: 'Django Full-Stack System',
    description: 'Built a role-based university portal using the Django framework following MVT architecture. Features student/teacher dashboards for attendance, CGPA viewing, and timetable management using Django ORM and Foreign Key relationships.',
    tags: ['Django', 'Python', 'MySQL', 'Full-Stack'],
    number: '02',
    link: 'https://github.com/aryanchand227',
    date: 'May 2026',
  },
];

const training = [
  {
    id: 3,
    title: 'ML SUMMER TRAINING',
    subtitle: 'Applied Data Structures',
    description: 'Intensive training focusing on systematic problem-solving and mapping real-world problems to known techniques. Gained hands-on experience with major data structures and expert reasoning pipelines.',
    tags: ['Data Structures', 'ML Pipelines', 'Algorithms'],
    number: '01',
    link: 'https://drive.google.com/file/d/1i9F29GBBm5pFcewsrJEu97ZmnIJPNqqJ/view?usp=sharing',
    date: 'Aug 2025',
  },
];

const certificates = [
  {
    id: 4,
    title: 'SUPERVISED ML: REGRESSION & CLASSIFICATION',
    subtitle: 'DeepLearning.AI Certificate',
    description: 'Mastered the fundamentals of supervised learning, including linear and logistic regression. Implemented optimization algorithms like gradient descent from scratch.',
    tags: ['Regression', 'Classification', 'Optimization'],
    number: '01',
    link: 'https://www.coursera.org/account/accomplishments/verify/9969SOAH62W3',
    date: 'Jul 2025',
  },
  {
    id: 5,
    title: 'ADVANCED LEARNING ALGORITHMS',
    subtitle: 'DeepLearning.AI Certificate',
    description: 'Implemented advanced supervised learning and neural networks. Focused on best practices for building robust and scalable deep learning architectures.',
    tags: ['Neural Networks', 'PyTorch', 'Deep Learning'],
    number: '02',
    link: 'https://www.coursera.org/account/accomplishments/verify/XHIAWP3L4ORJ',
    date: 'Mar 2026',
  },
  {
    id: 6,
    title: 'UNSUPERVISED LEARNING & RECOMMENDER SYSTEMS',
    subtitle: 'DeepLearning.AI Certificate',
    description: 'Focused on unsupervised learning techniques including clustering, anomaly detection, and building content-based and collaborative filtering recommendation systems.',
    tags: ['Clustering', 'Recommenders', 'Anomaly Detection'],
    number: '03',
    link: 'https://www.coursera.org/account/accomplishments/verify/I5FQVJG42UUH',
    date: 'Sep 2025',
  },
];

function ProjectCard({ project }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
          end: 'top 40%',
          scrub: 1.5,
        },
        y: 100,
        opacity: 0,
        scale: 0.95,
      });
    }, cardRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 1000,
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    });
  };

  return (
    <div
      ref={cardRef}
      className="project-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-card-flip-container">
        
        {/* FRONT FACE */}
        <div className="project-card-front glass-strong">
          <div className="project-card-top">
            <span className="project-number text-mono">{project.number}</span>
            <div className="project-card-top-right">
              <span className="project-date text-mono">{project.date}</span>
            </div>
          </div>
          
          <div className="project-card-content">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-subtitle text-accent">{project.subtitle}</p>
          </div>

          <div className="project-hover-prompt">
            <span>Hover to explore</span>
            <div className="prompt-arrow">→</div>
          </div>
        </div>

        {/* BACK FACE */}
        <div className="project-card-back glass-strong">
          <div className="project-card-content">
            <h3 className="project-title" style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{project.title}</h3>
            <p className="project-description">{project.description}</p>
          </div>
          
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
          </div>

          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="project-link-btn magnetic-btn"
          >
            Verify / Source <ExternalLink size={16} />
          </a>
        </div>

      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      className="section section-divider projects-section"
      id="projects"
    >
      {/* 01. PROJECT MATRIX */}
      <div className="project-category-block">
        <div className="text-mono" style={{ marginBottom: '2rem' }}>
          02.01 // SELECTED WORKS
        </div>
        <div className="accent-bar">
          <h2 className="text-section-title">
            <span className="text-accent">PROJECT</span> MATRIX
          </h2>
        </div>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      {/* 02. TRAINING MATRIX */}
      <div className="project-category-block" style={{ marginTop: '8rem' }}>
        <div className="text-mono" style={{ marginBottom: '2rem' }}>
          02.02 // SPECIALIZED TRAINING
        </div>
        <div className="accent-bar">
          <h2 className="text-section-title">
            <span className="text-accent">TRAINING</span> MATRIX
          </h2>
        </div>
        <div className="projects-grid">
          {training.map((item) => (
            <ProjectCard key={item.id} project={item} />
          ))}
        </div>
      </div>

      {/* 03. CERTIFICATE MATRIX */}
      <div className="project-category-block" style={{ marginTop: '8rem' }}>
        <div className="text-mono" style={{ marginBottom: '2rem' }}>
          02.03 // OFFICIAL CERTIFICATIONS
        </div>
        <div className="accent-bar">
          <h2 className="text-section-title">
            <span className="text-accent">CERTIFICATE</span> MATRIX
          </h2>
        </div>
        <div className="projects-grid">
          {certificates.map((cert) => (
            <ProjectCard key={cert.id} project={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
