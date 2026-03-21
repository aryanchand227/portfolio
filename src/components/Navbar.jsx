import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Fixed Hamburger Button */}
      <button 
        className={`nav-toggle glass-strong ${isOpen ? 'open' : ''}`} 
        onClick={toggleMenu}
        aria-label="Toggle navigation"
      >
        {isOpen ? <X size={28} color="var(--text-primary)" /> : <Menu size={28} color="var(--text-primary)" />}
      </button>

      {/* Fullscreen Overlay */}
      <div className={`nav-overlay ${isOpen ? 'visible' : ''}`}>
        <div className="nav-menu">
          <a href="#hero" onClick={closeMenu} className="nav-link"><span>00</span> Home</a>
          <a href="#about" onClick={closeMenu} className="nav-link"><span>01</span> About</a>
          <a href="#projects" onClick={closeMenu} className="nav-link"><span>02</span> Projects</a>
          <a href="#skills" onClick={closeMenu} className="nav-link"><span>03</span> Skills</a>
          <a href="#timeline" onClick={closeMenu} className="nav-link"><span>04</span> Journey</a>
          <a href="#contact" onClick={closeMenu} className="nav-link"><span>05</span> Contact</a>
        </div>
      </div>
    </>
  );
}
