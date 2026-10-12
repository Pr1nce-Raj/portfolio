import React from 'react';
import { motion } from 'motion/react';

export const AmbientParticles: React.FC = () => {
  // Generate 75 random particles for better visibility
  const particles = Array.from({ length: 75 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 2, // 2px to 6px
    left: Math.random() * 100,
    duration: Math.random() * 15 + 10, // Faster, 10s to 25s
    delay: Math.random() * 10,
    opacity: Math.random() * 0.5 + 0.3, // 0.3 to 0.8 opacity
  }));

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bottom-[-10px] bg-amber-500 rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            opacity: p.opacity,
          }}
          animate={{
            y: ['0vh', '-110vh'],
            x: [0, Math.random() * 40 - 20, Math.random() * 40 - 20],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};
