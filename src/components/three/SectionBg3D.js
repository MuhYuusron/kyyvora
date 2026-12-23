import React from 'react';
import CartoonScene from './CartoonScene';

/**
 * Full-bleed, pointer-events-none 3D ambient backdrop for any landing-page section.
 * Automatically pauses when scrolled out of view via CartoonScene's IntersectionObserver.
 */
function SectionBg3D({ buildScene, className = '' }) {
  return (
    <div className={`section-bg-3d ${className}`} aria-hidden="true">
      <CartoonScene
        buildScene={buildScene}
        cameraPosition={[0, 0, 8.8]}
        fov={42}
        ariaLabel=""
      />
    </div>
  );
}

export default SectionBg3D;
