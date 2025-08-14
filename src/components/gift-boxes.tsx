'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const greetings = [
  { id: 1, text: "You are an angel!", emoji: "🍫", bgColor: "bg-primary/20", textColor: "text-primary-foreground" },
  { id: 2, text: "You are my best ever friend!", emoji: "🎂", bgColor: "bg-accent/30", textColor: "text-accent-foreground" },
  { id: 3, text: "Take care of you.", emoji: "🥰", bgColor: "bg-secondary/40", textColor: "text-secondary-foreground" },
  { id: 4, text: "Love you a lot, Sakhii!", emoji: "🎁", bgColor: "bg-muted", textColor: "text-muted-foreground" },
];

export function GiftBoxes() {
  const [openedGiftIds, setOpenedGiftIds] = useState<number[]>([]);

  const handleOpen = (id: number) => {
    if (!openedGiftIds.includes(id)) {
      setOpenedGiftIds([...openedGiftIds, id]);
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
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
                className="w-full h-full flex items-center justify-center cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg"
                aria-label={`Open gift with message: ${greet.text}`}
              >
                <div className="text-6xl md:text-7xl transition-transform duration-300 group-hover:scale-110">
                    {greet.emoji}
                </div>
              </motion.button>
            ) : (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`absolute inset-0 flex items-center justify-center rounded-lg shadow-lg p-4 ${greet.bgColor}`}
              >
                <p className={`text-center font-semibold text-lg ${greet.textColor}`}>{greet.text}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
