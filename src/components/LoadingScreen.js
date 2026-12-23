import React from 'react';
import { motion } from 'framer-motion';
import './LoadingScreen.css';

function LoadingScreen() {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      <div className="loading-content">
        <div className="loading-blocks">
          <motion.span
            className="load-toy load-vermilion"
            animate={{ y: [0, -18, 0], rotate: [-6, 6, -6] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            className="load-toy load-marigold"
            animate={{ y: [0, -18, 0], rotate: [6, -6, 6] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
          />
          <motion.span
            className="load-toy load-matcha"
            animate={{ y: [0, -18, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          />
        </div>

        <h1 className="loading-title">Kyyvora</h1>
        <p className="loading-subtitle">Menyiapkan studio digital kamu...</p>

        <div className="loading-bar">
          <motion.div
            className="loading-progress"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default LoadingScreen;
