import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const bigTextRef = useRef(null);
  const linksRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(bigTextRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom', // Start animating as soon as it enters
          end: 'top center', // Faster reveal
          scrub: 1.5,
        },
        y: 100,
        opacity: 0,
        scale: 0.9,
      });

      const links = linksRef.current.querySelectorAll('.contact-link');
      gsap.fromTo(links, 
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            toggleActions: 'play none none none'
          },
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'back.out(1.5)',
        }
      );

      gsap.from(footerRef.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 95%',
          end: 'top 80%',
          scrub: 1,
        },
        opacity: 0,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section section-divider contact-section"
      id="contact"
    >
      <div className="text-mono" style={{ marginBottom: '4rem' }}>
        05 // CONNECT
      </div>

      {/* Massive CTA text */}
      <div ref={bigTextRef} className="contact-big-text">
        <h2>
          <span className="text-gradient">LET'S</span>
        </h2>
        <h2>BUILD</h2>
        <h2>
          <span className="text-gradient">TOGETHER</span>
        </h2>
      </div>

      {/* Contact links */}
      <div ref={linksRef} className="contact-links">
        <a
          href="https://github.com/aryanchand227"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link magnetic-btn"
        >
          <Github size={18} />
          <span>GITHUB</span>
          <ArrowUpRight size={14} />
        </a>
        <a
          href="https://www.linkedin.com/in/t-a-c/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link magnetic-btn"
        >
          <Linkedin size={18} />
          <span>LINKEDIN</span>
          <ArrowUpRight size={14} />
        </a>
        <a
          href="mailto:aryanthangudu@gmail.com"
          className="contact-link magnetic-btn"
        >
          <Mail size={18} />
          <span>EMAIL</span>
          <ArrowUpRight size={14} />
        </a>
      </div>

      {/* Footer */}
      <footer ref={footerRef} className="contact-footer">
        <div className="contact-footer-line" />
        <div className="contact-footer-content">
          <span>© 2026 ARYAN CHAND</span>
          <span className="contact-footer-divider">//</span>
          <span>HYDERABAD, INDIA</span>
        </div>
      </footer>
    </section>
  );
}
