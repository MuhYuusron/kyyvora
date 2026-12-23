import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaPaperPlane, FaClock } from 'react-icons/fa';
import { useContent } from '../context/ContentContext';
import CartoonScene from './three/CartoonScene';
import SectionBg3D from './three/SectionBg3D';
import { buildContactMailboxScene } from './three/scenes';
import { buildContactBgScene } from './three/backgroundScenes';
import './Contact.css';

function Contact() {
  const { content } = useContent();
  const mailboxBuilder = useMemo(() => buildContactMailboxScene, []);
  const contactBgBuilder = useMemo(() => buildContactBgScene, []);

  const [formData, setFormData] = useState({
    name: '',
    service: '',
    message: '',
  });

  const handleSubmit = e => {
    e.preventDefault();
    const whatsappNumber = content.contact.whatsapp.replace(/[^0-9]/g, '');
    const message = `Halo Kyyvora!
Saya tertarik dengan layanan Anda.

Saya *${formData.name}* ingin bertanya tentang layanan *${formData.service}*

Detail Kebutuhan :
${formData.message}`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');

    setFormData({
      name: '',
      service: '',
      message: '',
    });
  };

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const whatsappDigits = content.contact.whatsapp.replace(/[^0-9]/g, '');

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email Kami',
      value: content.contact.email,
      href: `mailto:${content.contact.email}`,
      bg: 'var(--bg-butter)',
      accent: 'var(--marigold)',
      description: 'Kirim email kapan saja',
    },
    {
      icon: <FaWhatsapp />,
      title: 'WhatsApp',
      value: content.contact.whatsapp,
      href: `https://wa.me/${whatsappDigits}`,
      bg: 'var(--bg-mint)',
      accent: 'var(--matcha)',
      description: 'Chat langsung dengan kami',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Lokasi',
      value: content.contact.location,
      href: null,
      bg: 'var(--bg-peach)',
      accent: 'var(--vermilion)',
      description: 'Lokasi studio kami',
    },
  ];

  return (
    <section id="contact" className="contact">
      <SectionBg3D buildScene={contactBgBuilder} />
      <div className="contact-inner">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-kicker contact-kicker">Hubungi Kami</span>
          <h2 className="section-title">Mari Wujudkan Proyek Impianmu</h2>
          <p className="contact-subtitle">
            Punya ide undangan digital atau butuh website untuk bisnismu? Konsultasi gratis lewat
            WhatsApp sekarang.
          </p>
        </motion.div>

        <div className="contact-grid">
          <div className="contact-left">
            <motion.div
              className="contact-stage-card"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <span className="contact-sticker">Kirim Pesan Yuk!</span>
              <div className="contact-3d-viewport">
                <CartoonScene
                  buildScene={mailboxBuilder}
                  cameraPosition={[0, 0.2, 6.2]}
                  fov={38}
                  ariaLabel="Kotak surat 3D kartun dan pesawat kertas yang terbang mengitarinya"
                  fallback={<span>📬</span>}
                />
              </div>
            </motion.div>

            <div className="contact-info-list">
              {contactInfo.map((info, index) => {
                const cardContent = (
                  <>
                    <span className="info-badge" style={{ background: info.accent }}>
                      {info.icon}
                    </span>
                    <div className="info-text">
                      <h4>{info.title}</h4>
                      <p className="info-value">{info.value}</p>
                      <span className="info-desc">{info.description}</span>
                    </div>
                  </>
                );

                return info.href ? (
                  <motion.a
                    key={index}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="contact-info-card"
                    style={{ background: info.bg, cursor: 'pointer' }}
                    whileHover={{ x: 4, y: -2 }}
                    transition={{ duration: 0.18 }}
                  >
                    {cardContent}
                  </motion.a>
                ) : (
                  <motion.div
                    key={index}
                    className="contact-info-card"
                    style={{ background: info.bg }}
                    whileHover={{ x: 4, y: -2 }}
                    transition={{ duration: 0.18 }}
                  >
                    {cardContent}
                  </motion.div>
                );
              })}
            </div>

            <div className="availability-pill">
              <FaClock />
              <span>Siap melayani konsultasi 24/7 dengan respon cepat</span>
            </div>
          </div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="form-title">Formulir Pesan</h3>
            <p className="form-subtitle">
              Isi detail singkat di bawah, otomatis terhubung ke chat WhatsApp Kyyvora.
            </p>

            <div className="form-group">
              <label htmlFor="name">Nama Lengkap</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Masukkan nama lengkap Anda"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="service">Jenis Layanan</label>
              <select
                id="service"
                name="service"
                className="form-input"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Pilih jenis layanan</option>
                <option value="Pembuatan Website">Pembuatan Website</option>
                <option value="Undangan Digital">Undangan Digital</option>
                <option value="Konsultasi">Konsultasi</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Pesan</label>
              <textarea
                id="message"
                name="message"
                placeholder="Ceritakan konsep atau kebutuhan Anda..."
                rows="5"
                className="form-input form-textarea"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="toy-btn toy-btn-matcha contact-submit-btn">
              <FaPaperPlane /> Kirim via WhatsApp
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
