import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaLaptopCode, FaSmileBeam } from 'react-icons/fa';
import { useContent } from '../context/ContentContext';
import CartoonScene from './three/CartoonScene';
import SectionBg3D from './three/SectionBg3D';
import { buildAboutMascotScene } from './three/scenes';
import { buildAboutBgScene } from './three/backgroundScenes';
import './About.css';

function About() {
  const { content } = useContent();
  const mascotBuilder = useMemo(() => buildAboutMascotScene, []);
  const aboutBgBuilder = useMemo(() => buildAboutBgScene, []);

  const statStyles = [
    { icon: <FaHeart />, bg: 'var(--bg-peach)', accent: 'var(--vermilion)' },
    { icon: <FaLaptopCode />, bg: 'var(--bg-sky)', accent: 'var(--cobalt)' },
    { icon: <FaSmileBeam />, bg: 'var(--bg-mint)', accent: 'var(--matcha)' },
  ];

  return (
    <section id="about" className="about">
      <SectionBg3D buildScene={aboutBgBuilder} />
      <div className="about-inner">
        <div className="about-layout">
          <motion.div
            className="about-3d-col"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="about-stage-card">
              <span className="about-sticker">Buddy Kyyvora</span>
              <div className="about-3d-viewport">
                <CartoonScene
                  buildScene={mascotBuilder}
                  cameraPosition={[0, 0.25, 6.2]}
                  fov={38}
                  ariaLabel="Maskot robot kreatif 3D kartun Kyyvora memakai baret merah"
                  fallback={<span>🎨</span>}
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-copy-col"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-kicker about-kicker">Tentang Kyyvora</span>
            <h2 className="section-title">{content.about.title}</h2>
            <p className="about-description">{content.about.description}</p>

            <div className="about-stats-grid">
              {content.about.stats.map((stat, index) => {
                const st = statStyles[index % statStyles.length];
                return (
                  <motion.div
                    key={index}
                    className="about-stat-card"
                    style={{ background: st.bg }}
                    whileHover={{ y: -5, rotate: index % 2 === 0 ? -2 : 2 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  >
                    <span className="stat-badge" style={{ background: st.accent }}>
                      {st.icon}
                    </span>
                    <strong className="stat-number">{stat.number}</strong>
                    <span className="stat-label">{stat.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
