'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const greetings = [
  { id: 1, text: "Keep smiling, Sakhii — the world looks brighter with your joy!", emoji: "😊", bgColor: "bg-primary/20", textColor: "text-primary-foreground" },
  { id: 2, text: "May your birthday be packed with giggles, surprises, and happy vibes!", emoji: "🎉", bgColor: "bg-accent/30", textColor: "text-accent-foreground" },
  { id: 3, text: "A big smile for the sweetest soul — happy birthday, Sakhii!", emoji: "💖", bgColor: "bg-secondary/40", textColor: "text-secondary-foreground" },
  { id: 4, text: "Smile wide today, because you deserve every ounce of happiness!", emoji: "🌸", bgColor: "bg-muted", textColor: "text-muted-foreground" },
];

export function GiftBoxes() {
  const [openedGiftIds, setOpenedGiftIds] = useState<number[]>([]);

  const handleOpen = (id: number) => {
    if (!openedGiftIds.includes(id)) {
      setOpenedGiftIds([...openedGiftIds, id]);
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
      {greetings.map((greet, index) => (
        <div key={greet.id} className="relative aspect-square">
          <AnimatePresence>
            {!openedGiftIds.includes(greet.id) ? (
              <motion.button
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: index * 0.1 }}
                onClick={() => handleOpen(greet.id)}
                className="w-full h-full flex flex-col items-center justify-center cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg"
                aria-label={`Open gift with message: ${greet.text}`}
              >
                <div className="text-5xl sm:text-6xl md:text-7xl transition-transform duration-300 group-hover:scale-110 p-3 md:p-4 border-4 border-dashed border-primary/50 rounded-full">
                    {greet.emoji}
                </div>
                <span className="mt-2 text-xs sm:text-sm font-semibold text-primary/80 group-hover:text-primary transition-colors">
                  Tap me!
                </span>
              </motion.button>
            ) : (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`absolute inset-0 flex items-center justify-center rounded-lg shadow-lg p-2 sm:p-3 md:p-4 border-2 border-white ${greet.bgColor}`}
              >
                <p className={`text-center font-semibold text-xs sm:text-sm md:text-base ${greet.textColor}`}>{greet.text}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
