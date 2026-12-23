import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import CartoonScene from './three/CartoonScene';
import { buildNavbarWalkerScene } from './three/scenes';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const walkerBuilder = useMemo(() => buildNavbarWalkerScene, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = id => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const navItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'services', label: 'Layanan' },
    { id: 'about', label: 'Tentang' },
    { id: 'contact', label: 'Kontak' },
  ];

  return (
    <motion.header
      className={`header ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -90 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <motion.a
        href="#home"
        className="logo-container"
        onClick={e => {
          e.preventDefault();
          handleNavClick('home');
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        <svg
          className="logo-emblem"
          width="38"
          height="38"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="2.5"
            width="35"
            height="35"
            rx="11"
            fill="#FF5A36"
            stroke="#1E182E"
            strokeWidth="3"
          />
          <rect
            x="8"
            y="12"
            width="24"
            height="17"
            rx="4"
            fill="#FFFDF8"
            stroke="#1E182E"
            strokeWidth="2.5"
          />
          <path
            d="M9.5 14L20 21.5L30.5 14"
            stroke="#1E182E"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M28.5 7.5L29.6 10.1L32.2 11.2L29.6 12.3L28.5 14.9L27.4 12.3L24.8 11.2L27.4 10.1L28.5 7.5Z"
            fill="#FFB800"
            stroke="#1E182E"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
        <span className="logo-text">Kyyvora</span>
      </motion.a>

      {/* Bounded 3D walking lane strictly between "Kyyvora" and "Beranda" */}
      <div className="nav-walker-lane" aria-hidden="true">
        <CartoonScene
          buildScene={walkerBuilder}
          cameraPosition={[0, 0.24, 5.3]}
          fov={34}
          alwaysActive={true}
          ariaLabel="Karakter 3D kartun berjalan-jalan di antara logo Kyyvora dan menu Beranda"
        />
      </div>

      <motion.button
        className="mobile-menu-btn"
        aria-label="Toggle menu"
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.92 }}
      >
        {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
      </motion.button>

      <nav className={`nav ${isOpen ? 'nav-open' : ''}`}>
        {navItems.map(item => (
          <motion.a
            key={item.id}
            href={`#${item.id}`}
            className="nav-link"
            onClick={() => setIsOpen(false)}
            whileHover={{ y: -3, rotateX: 12, rotateY: -6, scale: 1.05 }}
            whileTap={{ y: 1, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
          >
            {item.label}
          </motion.a>
        ))}
        <motion.button
          type="button"
          className="nav-cta-pill"
          onClick={() => handleNavClick('contact')}
          whileHover={{ y: -3, rotate: -1.5, scale: 1.05 }}
          whileTap={{ y: 2, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 16 }}
        >
          Konsultasi Gratis
        </motion.button>
      </nav>
    </motion.header>
  );
}

export default Header;
