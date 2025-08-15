'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Tone from 'tone';
import { SparkleIcon } from './icons';

const ConfettiPiece = ({ x, y, rotation, color }: { x: number; y: number; rotation: number; color: string }) => {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        backgroundColor: color,
        width: '10px',
        height: '10px',
        opacity: 0,
      }}
      animate={{
        y: [y, y + 200, y + 500],
        x: [x, x + Math.random() * 100 - 50, x + Math.random() * 100 - 50],
        rotate: [rotation, rotation + 360, rotation + 720],
        opacity: [1, 1, 0],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        ease: 'linear',
      }}
      className="rounded-full"
    />
  );
};

const Balloon = ({ x, delay }: { x: number; delay: number }) => {
  const colors = ['#FF6B6B', '#FFD166', '#6C5CE7', '#4ECDC4'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  return (
    <motion.div
      style={{
        position: 'absolute',
        bottom: '-100px',
        left: `${x}%`,
        color,
      }}
      animate={{
        y: ['0px', '-120vh'],
      }}
      transition={{
        duration: 8 + Math.random() * 5,
        delay,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'linear',
      }}
      className="w-12 h-16 md:w-16 md:h-20"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 28" fill="currentColor">
        <path d="M12 2C6.47 2 2 6.47 2 12c0 5.53 4.47 10 10 10s10-4.47 10-10C22 6.47 17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
        <path d="M11 24h2v4h-2z"/>
      </svg>
    </motion.div>
  );
};


export function HeroSection() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [confetti, setConfetti] = useState<JSX.Element[]>([]);
  
  const handleClick = () => {
    if (isRevealed) return;
    setIsRevealed(true);

    if (Tone.context.state !== 'running') {
      Tone.start();
    }
    
    const musicButton = document.querySelector('button[data-music-control]') as HTMLButtonElement | null;
    if(musicButton) {
      const isPlaying = musicButton.getAttribute('data-playing') === 'true';
      if (!isPlaying) {
        musicButton.click();
      }
    }

    const newConfetti = Array.from({ length: 50 }).map((_, i) => (
      <ConfettiPiece
        key={i}
        x={Math.random() * 100}
        y={Math.random() * -50}
        rotation={Math.random() * 360}
        color={['#FF9933', '#FFFFFF', '#138808', '#FF6B6B', '#FFD166', '#6C5CE7', '#4ECDC4'][Math.floor(Math.random() * 7)]}
      />
    ));
    setConfetti(newConfetti);
  };
  
  const balloons = Array.from({ length: 10 }).map((_, i) => (
      <Balloon key={i} x={Math.random() * 100} delay={Math.random() * 5} />
  ));

  return (
    <section id="home" className="relative flex items-center justify-center min-h-screen gradient-bg overflow-hidden p-4">
      <AnimatePresence>
        {isRevealed && (
          <>
            {confetti}
            {balloons}
          </>
        )}
      </AnimatePresence>
      <div className="text-center z-10">
        <AnimatePresence mode="wait">
          {!isRevealed ? (
            <motion.div
              key="cake"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.8 }}
            >
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-8 drop-shadow-lg">Click the Cake to Begin 🎉</h2>
              <button onClick={handleClick} className="group focus:outline-none" aria-label="Reveal birthday message">
                <div className="text-[10rem] md:text-[12rem] drop-shadow-2xl transition-transform duration-300 group-hover:scale-105">🎂</div>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="space-y-4"
            >
                <div className="flex justify-center items-center gap-2">
                    <SparkleIcon className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-300" />
                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white drop-shadow-2xl glow">
                        Happy Birthday,
                    </h1>
                     <SparkleIcon className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-300" />
                </div>
              <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white drop-shadow-2xl glow">
                Sakhii!
              </h1>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
