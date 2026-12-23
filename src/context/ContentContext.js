import React, { createContext, useState, useContext } from 'react';

const ContentContext = createContext();

export const useContent = () => useContext(ContentContext);

export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState({
    hero: {
      title: 'CIPTAKAN MOMEN SPESIAL',
      highlight: 'DENGAN SENTUHAN DIGITAL',
      subtitle:
        'Undangan digital yang elegan dan website profesional untuk memperkenalkan bisnis Anda. Kami hadirkan solusi digital yang memorable, modern, dan mudah diakses.',
      ctaText: 'LIHAT LAYANAN',
      ctaSecondary: 'HUBUNGI KAMI',
    },
    services: [
      {
        id: 1,
        title: 'UNDANGAN DIGITAL',
        description:
          'Undangan pernikahan, ulang tahun, atau acara spesial yang interaktif dan elegan. Dilengkapi fitur RSVP, Google Maps, countdown timer, gallery foto, dan musik background. Mudah dibagikan via WhatsApp & sosial media.',
        color: '#FFE500',
        icon: '💌',
        features: [
          'Desain Custom',
          'RSVP Online',
          'Google Maps',
          'Gallery Foto',
          'Musik & Countdown',
          'Unlimited Edit',
        ],
      },
      {
        id: 2,
        title: 'PEMBUATAN WEBSITE',
        description:
          'Website profesional untuk bisnis, company profile, portfolio, atau toko online. Responsive di semua device, loading cepat, SEO friendly, dan mudah dikelola. Cocok untuk UMKM, startup, atau personal branding.',
        color: '#00F0FF',
        icon: '🌐',
        features: [
          'Responsive Design',
          'SEO Friendly',
          'Loading Cepat',
          'Admin Panel',
          'Free Domain 1 Tahun',
          'Support 24/7',
        ],
      },
    ],
    about: {
      title: 'KENAPA PILIH KYYVORA?',
      description:
        'Kyyvora fokus menghadirkan undangan digital dan website yang tidak hanya tampil cantik, tapi juga fungsional dan mudah digunakan. Setiap project kami kerjakan dengan detail, kreativitas, dan dedikasi penuh untuk memastikan hasil yang memuaskan. Kami percaya bahwa setiap momen spesial dan bisnis Anda layak mendapat sentuhan digital terbaik.',
      stats: [
        { number: '100+', label: 'Undangan Digital' },
        { number: '50+', label: 'Website Dibuat' },
        { number: '99%', label: 'Kepuasan Klien' },
      ],
    },
    contact: {
      email: 'muhammadyuusronn@gmail.com',
      whatsapp: '+62 858-9363-8145',
      instagram: 'kyyymuhh',
      location: 'Bekasi, Indonesia',
    },
  });

  const updateContent = (section, data) => {
    setContent(prev => ({
      ...prev,
      [section]: data,
    }));
  };

  return (
    <ContentContext.Provider value={{ content, updateContent }}>{children}</ContentContext.Provider>
  );
};
