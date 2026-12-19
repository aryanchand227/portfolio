import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.72,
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, and message.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await response.json() : null;

      if (response.ok && data?.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(
          data?.error ||
            'Unable to send via the API right now. Please email me directly using the address on the left.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMsg(
        'The contact API is offline in this environment. You can reach me directly via email.'
      );
    }
  };

  return (
    <section ref={sectionRef} className="section section-divider contact-section" id="contact">
      <div className="section-inner">
        <div className="contact-grid">
          {/* Left: CTA + Direct Channels */}
          <div className="contact-left contact-reveal">
            <div className="section-eyebrow">
              <span className="section-eyebrow-line" />
              <span>06 // Connect</span>
            </div>

            <h2 className="contact-headline">
              Let&apos;s Build{' '}
              <span className="text-gradient">Intelligent Systems</span> Together.
            </h2>

            <p className="contact-intro">
              Open to AI/ML internships, generative AI engineering roles, research
              collaborations, and ambitious software projects. Feel free to reach out
              directly or send a message.
            </p>

            <div className="contact-channels">
              <div className="contact-channel-card cosmic-card">
                <a href={`mailto:${PROFILE.email}`} className="contact-channel-main">
                  <span className="channel-icon">
                    <Mail size={17} />
                  </span>
                  <span className="channel-copy">
                    <span className="channel-label">Email</span>
                    <span className="channel-value">{PROFILE.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="channel-copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card contact-channel-link cosmic-card"
              >
                <span className="contact-channel-main">
                  <span className="channel-icon">
                    <Github size={17} />
                  </span>
                  <span className="channel-copy">
                    <span className="channel-label">GitHub</span>
                    <span className="channel-value">{PROFILE.githubHandle}</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="channel-arrow" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card contact-channel-link cosmic-card"
              >
                <span className="contact-channel-main">
                  <span className="channel-icon">
                    <Linkedin size={17} />
                  </span>
                  <span className="channel-copy">
                    <span className="channel-label">LinkedIn</span>
                    <span className="channel-value">{PROFILE.linkedinHandle}</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="channel-arrow" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download
                className="contact-channel-card contact-channel-link cosmic-card"
              >
                <span className="contact-channel-main">
                  <span className="channel-icon">
                    <FileText size={17} />
                  </span>
                  <span className="channel-copy">
                    <span className="channel-label">Resume</span>
                    <span className="channel-value">Download CV (PDF)</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="channel-arrow" />
              </a>
            </div>

            <div className="contact-location">
              <MapPin size={14} />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form-card cosmic-card contact-reveal">
            <h3 className="contact-form-title">Send a Message</h3>
            <p className="contact-form-desc">
              Share a role, project idea, or question and I&apos;ll get back to you soon.
            </p>

            {status === 'success' && (
              <div className="form-alert is-success" role="status">
                Thank you! Your message has been sent successfully.
              </div>
            )}

            {status === 'error' && (
              <div className="form-alert is-error" role="alert">
                {errorMsg}{' '}
                <a href={`mailto:${PROFILE.email}`} className="form-alert-link">
                  {PROFILE.email}
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="form-control"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="AI/ML Opportunity · Collaboration"
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or project..."
                  className="form-control form-textarea"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary form-submit"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="spin-icon" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="site-footer">
          <div className="footer-left">
            <span className="footer-brand">ARYAN.AI</span>
            <span className="footer-copy">© 2026 Aryan Chand</span>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="footer-link">
                {item.label}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </section>
  );
}
