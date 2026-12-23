import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { disposeScene, setupCartoonLights } from './toonUtils';

/**
 * Reusable, performance-conscious Three.js canvas wrapper for cel-shaded 3D cartoon scenes.
 * - Pauses rendering automatically when scrolled out of view.
 * - Smoothly tracks pointer position for playful parallax.
 * - Disposes GPU resources cleanly on unmount.
 * - Falls back gracefully if WebGL is unavailable.
 */
function CartoonScene({
  buildScene,
  cameraPosition = [0, 0.35, 6.4],
  fov = 38,
  className = '',
  style = {},
  fallback = null,
  ariaLabel = 'Animasi 3D kartun',
}) {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  const [camX, camY, camZ] = cameraPosition;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch (err) {
      setWebglFailed(true);
      return undefined;
    }

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 50);
    camera.position.set(camX, camY, camZ);

    setupCartoonLights(scene);

    const built = buildScene(scene, camera) || {};
    const updateFn = typeof built === 'function' ? built : built.update;

    const handlePointerMove = event => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      pointerRef.current.targetX = THREE.MathUtils.clamp(nx, -1.2, 1.2);
      pointerRef.current.targetY = THREE.MathUtils.clamp(ny, -1.2, 1.2);
    };

    const handlePointerLeave = () => {
      pointerRef.current.targetX = 0;
      pointerRef.current.targetY = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const resizeObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        const nextW = Math.max(1, Math.floor(entry.contentRect.width));
        const nextH = Math.max(1, Math.floor(entry.contentRect.height));
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
      }
    });
    resizeObserver.observe(container);

    let isVisible = true;
    let rafId = null;
    const clock = new THREE.Clock();

    const observer = new IntersectionObserver(
      entries => {
        isVisible = entries.some(entry => entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      const pointer = pointerRef.current;
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      if (updateFn) {
        updateFn(elapsed, pointer, camera);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      disposeScene(scene);
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [buildScene, camX, camY, camZ, fov]);

  if (webglFailed) {
    return (
      <div className={`cartoon-scene-fallback ${className}`} style={style} aria-label={ariaLabel}>
        {fallback}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`cartoon-scene-canvas ${className}`}
      style={{ width: '100%', height: '100%', ...style }}
      role="img"
      aria-label={ariaLabel}
    />
  );
}

export default CartoonScene;
