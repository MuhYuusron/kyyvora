import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { useContent } from '../context/ContentContext';
import './Footer.css';

function Footer() {
  const { content } = useContent();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand-col">
          <div className="footer-logo-row">
            <span className="logo-badge">K</span>
            <h3 className="footer-brand-title">Kyyvora</h3>
          </div>
          <p className="footer-tagline">Undangan Digital &amp; Website Profesional</p>
          <p className="footer-desc">
            Membantu momen spesial dan bisnis Anda tampil lebih berkesan, modern, dan mudah diakses
            dari mana saja.
          </p>
          <div className="footer-socials">
            <motion.a
              href={`https://instagram.com/${content.contact.instagram || 'kyyymuhh'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              whileHover={{ y: -3, rotate: -6 }}
              aria-label="Instagram"
            >
              <FaInstagram />
            </motion.a>
            <motion.a
              href={`https://wa.me/${content.contact.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              whileHover={{ y: -3, rotate: 6 }}
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </motion.a>
            <motion.a
              href={`mailto:${content.contact.email}`}
              className="footer-social-btn"
              whileHover={{ y: -3, rotate: -6 }}
              aria-label="Gmail"
            >
              <FaEnvelope />
            </motion.a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Layanan</h4>
          <ul>
            <li>
              <a href="#services">Undangan Digital</a>
            </li>
            <li>
              <a href="#services">Pembuatan Website</a>
            </li>
            <li>
              <a href="#contact">Konsultasi Gratis</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Navigasi</h4>
          <ul>
            <li>
              <a href="#home">Beranda</a>
            </li>
            <li>
              <a href="#about">Tentang Kami</a>
            </li>
            <li>
              <a href="#contact">Hubungi Kami</a>
            </li>
            <li>
              <a href="/admin">Admin Panel</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Kontak</h4>
          <ul className="footer-contact-list">
            <li>
              <FaEnvelope />
              <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
            </li>
            <li>
              <FaWhatsapp />
              <a
                href={`https://wa.me/${content.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.contact.whatsapp}
              </a>
            </li>
            <li className="footer-location">{content.contact.location}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Kyyvora. Semua hak dilindungi.</p>
        <p className="footer-badge-pill">Dibuat dengan detail di Bekasi</p>
      </div>
    </footer>
  );
}

export default Footer;
