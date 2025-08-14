'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const greetings = [
  { id: 1, text: "Stay blessed!", emoji: "🍫" },
  { id: 2, text: "Keep smiling!", emoji: "🎂" },
  { id: 3, text: "Lots of love!", emoji: "🥰" },
  { id: 4, text: "Have a great year!", emoji: "🎁" },
];

export function GiftBoxes() {
  const [openedGiftId, setOpenedGiftId] = useState<number | null>(null);

  const handleOpen = (id: number) => {
    setOpenedGiftId(id);
    setTimeout(() => setOpenedGiftId(null), 2000); // Auto-close after 2 seconds
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {greetings.map((greet, index) => (
        <div key={greet.id} className="relative aspect-square">
          <AnimatePresence>
            {openedGiftId !== greet.id ? (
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
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="absolute inset-0 flex items-center justify-center bg-card rounded-lg shadow-lg p-4"
              >
                <p className="text-center font-semibold text-lg text-primary-foreground">{greet.text}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
