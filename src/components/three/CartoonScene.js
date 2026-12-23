import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { disposeScene, setupCartoonLights } from './toonUtils';

/**
 * Reusable, mobile-safe Three.js canvas wrapper for cel-shaded 3D cartoon scenes.
 * - Lazily mounts WebGL only when near the viewport to stay well under mobile
 *   WebGL context limits (Android/iOS/Instagram WebView cap ~4-8 active contexts).
 * - Cleans up GPU resources when far off-screen or unmounted.
 * - Handles `webglcontextlost` gracefully so broken [x] boxes never appear.
 */
function CartoonScene({
  buildScene,
  cameraPosition = [0, 0.35, 6.4],
  fov = 38,
  className = '',
  style = {},
  fallback = null,
  ariaLabel = 'Animasi 3D kartun',
  alwaysActive = false,
}) {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [inView, setInView] = useState(alwaysActive);
  const [webglFailed, setWebglFailed] = useState(false);

  const [camX, camY, camZ] = cameraPosition;

  // Track proximity to viewport so only nearby scenes consume a WebGL context
  useEffect(() => {
    if (alwaysActive) {
      setInView(true);
      return undefined;
    }
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.some(entry => entry.isIntersecting);
        setInView(visible);
      },
      { rootMargin: '180px 0px', threshold: 0.01 }
    );
    observer.observe(container);

    return () => observer.disconnect();
  }, [alwaysActive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !inView || webglFailed) return undefined;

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

    const canvas = renderer.domElement;
    const width = Math.max(1, container.clientWidth || 160);
    const height = Math.max(1, container.clientHeight || 64);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.background = 'transparent';

    container.innerHTML = '';
    container.appendChild(canvas);

    const handleContextLost = event => {
      event.preventDefault();
      setWebglFailed(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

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

    let rafId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);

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
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('webglcontextlost', handleContextLost, false);
      disposeScene(scene);
      renderer.forceContextLoss();
      renderer.dispose();
      if (canvas && canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [buildScene, camX, camY, camZ, fov, inView, webglFailed]);

  if (webglFailed) {
    return fallback ? (
      <div className={`cartoon-scene-fallback ${className}`} style={style} aria-label={ariaLabel}>
        {fallback}
      </div>
    ) : null;
  }

  return (
    <div
      ref={containerRef}
      className={`cartoon-scene-canvas ${className}`}
      style={{ width: '100%', height: '100%', background: 'transparent', ...style }}
      aria-label={ariaLabel || undefined}
      aria-hidden={ariaLabel ? undefined : true}
    />
  );
}

export default CartoonScene;
