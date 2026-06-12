import React, { useEffect, useState } from 'react';

interface Flame {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  size: number;
}

export function FlameEffect() {
  const [flames, setFlames] = useState<Flame[]>([]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const newFlames: Flame[] = [];
      const { clientX, clientY } = e;
      
      // Generate 5-8 particles per click
      const count = Math.floor(Math.random() * 4) + 5;
      for (let i = 0; i < count; i++) {
        newFlames.push({
          id: Date.now() + i + Math.random(),
          x: clientX,
          y: clientY,
          tx: (Math.random() - 0.5) * 80, // spread X
          ty: -Math.random() * 80 - 40, // move upwards Y
          size: Math.random() * 15 + 10,
        });
      }

      setFlames((prev) => [...prev, ...newFlames]);

      // Remove after animation completes
      setTimeout(() => {
        setFlames((prev) => prev.filter(f => !newFlames.includes(f)));
      }, 800);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {flames.map(flame => (
        <div
          key={flame.id}
          className="flame-particle"
          style={{
            left: flame.x,
            top: flame.y,
            width: flame.size,
            height: flame.size,
            '--tx': `${flame.tx}px`,
            '--ty': `${flame.ty}px`
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
