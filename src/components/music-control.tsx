'use client';

import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';
import { Button } from './ui/button';
import { Music, Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

const Equalizer = () => (
  <div className="flex items-center gap-1 h-4">
    {Array.from({ length: 4 }).map((_, i) => (
      <span
        key={i}
        className="w-1 bg-primary-foreground rounded-full animate-pulse"
        style={{
          animationDuration: `${0.8 + i * 0.2}s`,
          height: `${6 + Math.random() * 10}px`,
        }}
      />
    ))}
  </div>
);

export default function MusicControl() {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<Tone.Player | null>(null);
  const synthRef = useRef<Tone.Synth | null>(null);
  
  useEffect(() => {
    synthRef.current = new Tone.Synth().toDestination();
    return () => {
      synthRef.current?.dispose();
    };
  }, []);

  const togglePlay = async () => {
    if (!synthRef.current) return;

    await Tone.start();
    if (isPlaying) {
      Tone.Transport.stop();
      setIsPlaying(false);
    } else {
        const now = Tone.now();
        const synth = synthRef.current;
        const notes = [
            ['C4', '8n', now], ['C4', '8n', now + 0.2], ['D4', '4n', now + 0.4], ['C4', '4n', now + 0.8], ['F4', '4n', now + 1.2], ['E4', '2n', now + 1.6],
            ['C4', '8n', now + 2.4], ['C4', '8n', now + 2.6], ['D4', '4n', now + 2.8], ['C4', '4n', now + 3.2], ['G4', '4n', now + 3.6], ['F4', '2n', now + 4],
            ['C4', '8n', now + 4.8], ['C4', '8n', now + 5], ['C5', '4n', now + 5.2], ['A4', '4n', now + 5.6], ['F4', '4n', now + 6], ['E4', '4n', now + 6.4], ['D4', '2n', now + 6.8]
        ];

        notes.forEach(([note, duration, time]) => {
            synth.triggerAttackRelease(note as string, duration as Tone.Unit.Time, time as number);
        });

      setIsPlaying(true);
      // Automatically set playing to false when tune ends
      Tone.Transport.scheduleOnce(() => {
        setIsPlaying(false);
      }, now + 7);
      
      Tone.Transport.start();
    }
  };

  return (
    <Button
      onClick={togglePlay}
      variant="secondary"
      className={cn(
        "fixed bottom-4 right-4 z-50 h-14 w-14 rounded-full shadow-lg flex items-center justify-center",
        "bg-primary text-primary-foreground hover:bg-primary/90"
      )}
    >
      {isPlaying ? <Equalizer /> : <Music className="h-6 w-6" />}
      <span className="sr-only">Toggle Music</span>
    </Button>
  );
}
