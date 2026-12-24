import React, { useEffect, useState } from 'react';
import CartoonScene from './CartoonScene';

/**
 * Full-bleed, pointer-events-none 3D ambient backdrop for any landing-page section.
 * Automatically disabled on narrow/mobile screens (<= 900px) so mobile browsers
 * stay super fast, crisp, and never hit WebGL context limits or giant overlapping shapes.
 */
function SectionBg3D({ buildScene, className = '' }) {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth > 1080 : true
  );

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth > 1080);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!isDesktop) return null;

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
