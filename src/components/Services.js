import React, { useMemo, useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaCheck, FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa';
import { useContent } from '../context/ContentContext';
import CartoonScene from './three/CartoonScene';
import SectionBg3D from './three/SectionBg3D';
import { buildInvitationCardScene, buildWebsiteMonitorScene } from './three/scenes';
import { buildServicesBgScene } from './three/backgroundScenes';
import './Services.css';

function Services() {
  const { content } = useContent();
  const sectionRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // On mobile: vertical scroll automatically slides cards horizontally!
  const cardCount = content.services.length;
  const maxShift = cardCount > 1 ? `-${(cardCount - 1) * 100}%` : '0%';
  const x = useTransform(scrollYProgress, [0.06, 0.92], ['0%', maxShift]);
  const progressScale = useTransform(scrollYProgress, [0.06, 0.92], [0, 1]);

  const serviceScenes = useMemo(
    () => [buildInvitationCardScene, buildWebsiteMonitorScene],
    []
  );
  const servicesBgBuilder = useMemo(() => buildServicesBgScene, []);

  const cardThemes = [
    { surface: 'var(--bg-butter)', badge: 'var(--vermilion)', badgeText: '#FFFDF8', tag: 'Favorit Acara' },
    { surface: 'var(--bg-sky)', badge: 'var(--cobalt)', badgeText: '#FFFDF8', tag: 'Untuk Bisnis' },
  ];

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="services" ref={sectionRef}>
      <SectionBg3D buildScene={servicesBgBuilder} />
      <div className="services-sticky">
        <div className="services-inner">
          <motion.div
            className="services-header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <span className="section-kicker">Layanan Utama</span>
            <h2 className="section-title">Dua Hal yang Kami Kuasai Sepenuhnya</h2>
            <p className="services-subtitle">
              Dirancang khusus agar mudah digunakan, tampil menawan di semua perangkat, dan langsung
              siap dibagikan.
            </p>
          </motion.div>

          <div className="services-viewport">
            <motion.div
              className="services-grid"
              style={isMobile ? { x } : undefined}
            >
              {content.services.map((service, index) => {
                const theme = cardThemes[index % cardThemes.length];
                const sceneBuilder = serviceScenes[index % serviceScenes.length];

                return (
                  <div className="service-slide" key={service.id}>
                    <motion.article
                      className="service-card"
                      style={{ '--card-surface': theme.surface }}
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={!isMobile ? { y: -6 } : undefined}
                    >
                      <div className="service-stage">
                        <span
                          className="service-tag"
                          style={{ background: theme.badge, color: theme.badgeText }}
                        >
                          {theme.tag}
                        </span>
                        <div className="service-3d-wrap">
                          <CartoonScene
                            buildScene={sceneBuilder}
                            cameraPosition={[0, 0.15, 5.8]}
                            fov={38}
                            ariaLabel={`Ilustrasi 3D kartun untuk ${service.title}`}
                            fallback={<span>{service.icon}</span>}
                          />
                        </div>
                      </div>

                      <div className="service-body">
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-description">{service.description}</p>

                        {service.features && (
                          <div className="service-features">
                            <h4 className="features-title">Yang Kamu Dapatkan:</h4>
                            <ul className="features-list">
                              {service.features.map((feature, idx) => (
                                <li key={idx}>
                                  <span className="check-pill">
                                    <FaCheck />
                                  </span>
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="service-actions">
                          {service.id === 1 && (
                            <a
                              href="https://kyyvora.unweb.id/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="toy-btn toy-btn-secondary service-catalog-btn"
                            >
                              Lihat Katalog <FaExternalLinkAlt />
                            </a>
                          )}
                          <button
                            type="button"
                            className={`toy-btn service-cta-btn ${
                              index === 0 ? 'toy-btn-primary' : 'toy-btn-matcha'
                            }`}
                            onClick={scrollToContact}
                          >
                            Pesan Sekarang <FaArrowRight />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Mobile Scroll Progress Bar (replaces manual scrollbar!) */}
          <div className="services-progress-wrap" aria-hidden="true">
            <span className="progress-label">01</span>
            <div className="services-progress-track">
              <motion.div
                className="services-progress-fill"
                style={{ scaleX: progressScale }}
              />
            </div>
            <span className="progress-label">0{cardCount}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
