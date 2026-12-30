import React, { useRef, useState } from 'react';

/**
 * React Bits–inspired Magnet interaction.
 * Pulls interactive elements subtly toward the cursor on desktop pointers.
 */
export default function Magnetic({ children, strength = 0.24, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (!ref.current || window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <Tag
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: offset.x === 0 && offset.y === 0
          ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'transform',
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
