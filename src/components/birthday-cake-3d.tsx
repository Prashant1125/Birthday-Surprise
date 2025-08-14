'use client';

import Image from 'next/image';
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
                transform: `rotate(${angle}deg) translate(180px) rotate(-${angle}deg)`,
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
    <div className="relative flex justify-center items-center w-[300px] h-[300px] md:w-[450px] md:h-[450px] mx-auto">
      <motion.div
        className="relative w-[200px] h-[200px] md:w-[250px] md:h-[250px] z-10"
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Image
          src="https://placehold.co/600x600/FFD166/4A4A4A.png?text=KRISHNA+JI+ALWAYS+WITH+YOU+FOR+EVERYTHING"
          alt="Colorful representation with a spiritual message"
          width={600}
          height={600}
          data-ai-hint="colorful spiritual"
          className="rounded-full shadow-2xl object-cover"
        />
      </motion.div>

      <RotatingText text={rotatingText} />
    </div>
  );
}
