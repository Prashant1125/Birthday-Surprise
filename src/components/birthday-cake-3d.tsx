'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { SparkleIcon } from './icons';

const Sparkle = ({ top, left, delay }: { top: string; left: string; delay: number }) => (
  <motion.div
    style={{ position: 'absolute', top, left }}
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
    transition={{ duration: 1.5, repeat: Infinity, delay }}
  >
    <SparkleIcon className="w-4 h-4 md:w-6 md:h-6 text-yellow-300" />
  </motion.div>
);

export function BirthdayCake3D() {
  return (
    <div className="relative flex justify-center items-center">
      <motion.div
        className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Image
          src="https://placehold.co/600x600.png"
          alt="3D representation of a birthday cake"
          width={600}
          height={600}
          data-ai-hint="chocolate birthday cake"
          className="rounded-2xl shadow-2xl object-cover"
        />
      </motion.div>
      
      {/* Sparkles */}
      <Sparkle top="10%" left="15%" delay={0} />
      <Sparkle top="20%" left="80%" delay={0.5} />
      <Sparkle top="50%" left="5%" delay={1} />
      <Sparkle top="70%" left="90%" delay={0.2} />
      <Sparkle top="90%" left="20%" delay={0.8} />
    </div>
  );
}
