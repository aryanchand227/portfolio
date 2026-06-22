import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Mail, ArrowUpRight, Send, Loader2 } from 'lucide-react';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const bigTextRef = useRef(null);
  const linksRef = useRef(null);
  const footerRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setErrorMsg('Could not connect to the backend server. Please make sure the backend is running.');
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section section-divider contact-section"
      id="contact"
    >
      <div className="text-mono" style={{ alignSelf: 'flex-start', marginBottom: '2rem' }}>
        05 // CONNECT
      </div>

      <div className="contact-container">
        {/* Left Column: CTA & Links */}
        <div className="contact-info-col">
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
        </div>

        {/* Right Column: Contact Form */}
        <div className="contact-form-col">
          <h3 className="contact-form-title">Send a Message</h3>

          {status === 'success' && (
            <div className="form-message success">
              Thank you! Your message was sent successfully.
            </div>
          )}

          {status === 'error' && (
            <div className="form-message error">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject" className="form-label">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Inquiry / Job Opportunity"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="form-textarea"
                required
              />
            </div>

            <button
              type="submit"
              className="form-submit-btn magnetic-btn"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 size={16} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                  <span>SENDING...</span>
                </>
              ) : (
                <>
                  <Send size={16} />
                  <span>SEND MESSAGE</span>
                </>
              )}
            </button>
          </form>
        </div>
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
