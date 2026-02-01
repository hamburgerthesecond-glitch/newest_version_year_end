import React from 'react';
import { motion } from 'framer-motion';

interface SharkMascotProps {
  className?: string;
  variant?: 'swim' | 'hover' | 'pose' | 'float';
  scale?: number;
  src?: string; 
}

const SharkMascot: React.FC<SharkMascotProps> = ({ 
  className = "", 
  variant = 'hover', 
  scale = 1,
  // Default fallback if no specific source is provided
  src = "https://cdn.dribbble.com/users/1568450/screenshots/7880617/media/2b89bbf6405e3c66705574779d749c9e.png?resize=400x300&vertical=center"
}) => {
  
  // Animation Variants
  const animations = {
    hover: {
      y: [-15, 15, -15],
      rotate: [0, 2, -2, 0],
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const }
    },
    float: {
      y: [-20, 20, -20],
      rotate: [-5, 5, -5],
      transition: { duration: 7, repeat: Infinity, ease: "easeInOut" as const }
    },
    swim: {
      x: [-30, 30, -30],
      y: [-10, 10, -10],
      rotate: [-10, 5, -10],
      scale: [scale, scale * 1.05, scale],
      transition: { duration: 8, repeat: Infinity, ease: "easeInOut" as const }
    },
    pose: {
      scale: [scale, scale * 1.1, scale],
      rotate: [0, -5, 0, 5, 0],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const }
    }
  };

  return (
    <motion.div 
      className={`relative z-20 ${className}`}
      animate={animations[variant]}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: scale }}
      transition={{ duration: 0.5 }}
    >
      {/* Holographic Glow Effect behind the image */}
      <div className="absolute inset-0 bg-blue-500/30 blur-3xl rounded-full scale-110" />
      
      {/* The Mascot Image */}
      <img 
        src={src} 
        alt="Astronaut Shark Mascot" 
        className="relative z-10 w-80 h-auto object-contain drop-shadow-[0_0_25px_rgba(14,165,233,0.6)]"
      />
      
      {/* Futuristic Rings/HUD Elements */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] pointer-events-none opacity-50 animate-spin-slow" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" stroke="#0ea5e9" strokeWidth="0.5" strokeDasharray="4 2" fill="none" />
        <path d="M50 2 A 48 48 0 0 1 98 50" stroke="#ef4444" strokeWidth="1" fill="none" />
        <circle cx="50" cy="50" r="40" stroke="#0ea5e9" strokeWidth="0.2" opacity="0.5" />
      </svg>
    </motion.div>
  );
};

export default SharkMascot;