import React from 'react';
import { motion } from 'framer-motion';

const SharkBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      {/* Deep Ocean Gradient - Darker for better contrast with large text */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#000810] to-black opacity-98" />

      {/* Grid Overlay - Very subtle */}
      <div 
        className="absolute inset-0 opacity-5" 
        style={{
          backgroundImage: `linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)`,
          backgroundSize: '150px 150px',
          transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(3)'
        }}
      />

      {/* Animated Particles/Plankton */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-blue-500 opacity-15"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, Math.random() * -100],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: Math.random() * 15 + 15,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            width: Math.random() * 4 + 2 + 'px',
            height: Math.random() * 4 + 2 + 'px',
          }}
        />
      ))}

      {/* Light Rays - Fainter */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-blue-900/5 to-transparent transform skew-x-12 blur-[100px]" />
    </div>
  );
};

export default SharkBackground;