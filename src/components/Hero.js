import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaWhatsapp, FaStar } from 'react-icons/fa';
import { useContent } from '../context/ContentContext';
import CartoonScene from './three/CartoonScene';
import SectionBg3D from './three/SectionBg3D';
import { buildInteractiveHeroScene } from './three/scenes';
import { buildHeroBgScene } from './three/backgroundScenes';
import ScrollToTop from './ScrollToTop';
import './Hero.css';

function Hero() {
  const { content } = useContent();
  const heroBuilder = useMemo(() => buildInteractiveHeroScene, []);
  const heroBgBuilder = useMemo(() => buildHeroBgScene, []);

  const scrollToSection = id => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="hero" id="home">
        <SectionBg3D buildScene={heroBgBuilder} />
        <div className="hero-inner">
          <div className="hero-copy">
            <motion.div
              className="section-kicker hero-kicker"
              initial={{ opacity: 0, y: 18, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: -1 }}
              transition={{ duration: 0.5 }}
            >
              <FaStar /> Studio Digital Kreatif · Bekasi
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              {content.hero.title}{' '}
              <span className="hero-highlight">{content.hero.highlight}</span>
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              {content.hero.subtitle}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
            >
              <button
                type="button"
                className="toy-btn toy-btn-primary"
                onClick={() => scrollToSection('services')}
              >
                {content.hero.ctaText} <FaArrowRight />
              </button>

              <a
                href={`https://wa.me/${content.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="toy-btn toy-btn-secondary"
              >
                <FaWhatsapp /> {content.hero.ctaSecondary}
              </a>
            </motion.div>

            <div className="hero-trust-row">
              <span className="trust-pill">100+ Undangan</span>
              <span className="trust-pill">50+ Website</span>
              <span className="trust-pill">Respon Cepat 24/7</span>
            </div>
          </div>

          <motion.div
            className="hero-stage"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="hero-stage-card">
              <div className="stage-sticker sticker-top">Konsultasi Gratis!</div>
              <div className="hero-3d-viewport">
                <CartoonScene
                  buildScene={heroBuilder}
                  cameraPosition={[0, 0.25, 6.95]}
                  fov={38}
                  ariaLabel="Ilustrasi 3D kartun dua orang sedang mengobrol untuk konsultasi digital Kyyvora"
                  fallback={<span className="emoji-fallback">💬</span>}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Crisp Playful Marquee Ribbon */}
        <div className="hero-ribbon" aria-hidden="true">
          <div className="hero-ribbon-track">
            <span>Undangan Pernikahan Digital</span>
            <span className="ribbon-dot">✦</span>
            <span>Website Perusahaan</span>
            <span className="ribbon-dot">✦</span>
            <span>RSVP &amp; Google Maps</span>
            <span className="ribbon-dot">✦</span>
            <span>Portfolio &amp; Toko Online</span>
            <span className="ribbon-dot">✦</span>
            <span>Undangan Pernikahan Digital</span>
            <span className="ribbon-dot">✦</span>
            <span>Website Perusahaan</span>
            <span className="ribbon-dot">✦</span>
            <span>RSVP &amp; Google Maps</span>
            <span className="ribbon-dot">✦</span>
            <span>Portfolio &amp; Toko Online</span>
            <span className="ribbon-dot">✦</span>
          </div>
        </div>
      </section>
      <ScrollToTop />
    </>
  );
}

export default Hero;
