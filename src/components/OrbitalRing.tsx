'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

export default function OrbitalRing() {
  const orbitalRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const orbital = orbitalRef.current;
    if (!orbital) return;

    const handleMouseEnter = (): void => {
      setIsActive(true);
    };

    const handleMouseLeave = (): void => {
      setIsActive(false);
      if (orbital) {
        orbital.style.transform = 'translate(0,0)';
      }
    };

    const handleMouseMove = (e: MouseEvent): void => {
      if (!orbital) return;
      
      const rect = orbital.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = ((e.clientX - cx) / rect.width) * 6;
      const dy = ((e.clientY - cy) / rect.height) * 6;
      orbital.style.transform = `translate(${dx}px, ${dy}px)`;
    };

    orbital.addEventListener('mouseenter', handleMouseEnter);
    orbital.addEventListener('mouseleave', handleMouseLeave);
    orbital.addEventListener('mousemove', handleMouseMove);

    return () => {
      orbital.removeEventListener('mouseenter', handleMouseEnter);
      orbital.removeEventListener('mouseleave', handleMouseLeave);
      orbital.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={orbitalRef}
      className={`orbital-container ${isActive ? 'active' : ''}`}
    >
      <div className="orbital-ring" />
      <div className="ring-2" />
      <div className="ring-3" />

      <div className="orbit-dot orbit-dot-1" />
      <div className="orbit-dot orbit-dot-2" />
      <div className="orbit-dot orbit-dot-3" />

      {/* Data labels */}
      <span className="data-label data-label-1">SEC_PROTOCOL:ACTIVE</span>
      <span className="data-label data-label-2">ENCRYPT:AES-256-GCM</span>
      <span className="data-label data-label-3">NODE:0x7F3A</span>

      {/* Center shield - Using Icon component instead of iconify-icon */}
      <div className="orbital-center">
        <div className="shield-glyph">
          <Icon icon="mdi:shield-lock" width={24} height={24} />
        </div>
      </div>
    </div>
  );
}