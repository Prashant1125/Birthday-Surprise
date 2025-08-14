'use client';

import { motion } from 'framer-motion';

const RotatingText = ({ text }: { text: string }) => {
  const characters = Array.from(text);
  return (
    <div className="absolute w-full h-full">
      <motion.div
        className="relative w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        {characters.map((char, i) => {
          const angle = (i / characters.length) * 360;
          return (
            <motion.span
              key={i}
              className="absolute top-1/2 left-1/2 text-lg md:text-xl font-bold"
              style={{
                transform: `rotate(${angle}deg) translate(200px) rotate(-${angle}deg)`,
                transformOrigin: '0 0',
                color: `hsl(${(i * 360) / characters.length}, 90%, 70%)`,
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
  const rotatingText = '👣🦚🧿💙🦚📿𓃖👣🪈||कृष्णसदासहायते||';

  return (
    <div className="relative flex justify-center items-center w-[350px] h-[350px] md:w-[500px] md:h-[400px] mx-auto">
      <motion.div
        className="relative w-[300px] h-[200px] md:w-[400px] md:h-[250px] z-10"
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="w-full h-full rounded-2xl shadow-2xl object-cover bg-white border-4 border-blue-400 flex items-center justify-center text-center p-6">
          <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 text-transparent bg-clip-text">
            Krishna is ever your guide and support
          </span>
        </div>
      </motion.div>

      <RotatingText text={rotatingText} />
    </div>
  );
}
