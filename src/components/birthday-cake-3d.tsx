'use client';

import { motion } from 'framer-motion';

const RotatingText = ({ text }: { text: string }) => {
  const characters = Array.from(text);
  const radius = 200; 

  return (
    <div className="absolute w-full h-full pointer-events-none">
      <motion.div
        className="relative w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        {characters.map((char, i) => {
          const angle = (i / characters.length) * 360;
          return (
            <motion.span
              key={i}
              className="absolute top-1/2 left-1/2 text-xl md:text-2xl font-bold"
              style={{
                transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`,
                transformOrigin: '0 0',
                color: `hsl(${(i * 360) / characters.length}, 90%, 60%)`,
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          );
        })}
      </motion.div>
    </div>
  );
};

export function BirthdayCake3D() {
  const rotatingText = '🪔🦚🪷🐚🪕🦢कृष्णसदासहायते🪔🦚🪷🐚🪕🦢';

  return (
    <div className="relative flex justify-center items-center w-full h-[350px] md:h-[450px] mx-auto">
      <motion.div
        className="relative w-[280px] h-[180px] sm:w-[320px] sm:h-[200px] md:w-[400px] md:h-[250px] z-10"
        initial={{ rotateY: -90 }}
        animate={{ rotateY: 90 }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="w-full h-full rounded-2xl shadow-2xl object-cover bg-white flex items-center justify-center text-center p-4 md:p-6">
          <span className="text-2xl md:text-3xl font-bold text-[#1A237E]">
            Krishna is ever your guide and support
          </span>
        </div>
      </motion.div>

      <RotatingText text={rotatingText} />
    </div>
  );
}
