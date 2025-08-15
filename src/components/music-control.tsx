'use client';

import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';
import { Button } from './ui/button';
import { Music } from 'lucide-react';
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
  const synthRef = useRef<Tone.Synth | null>(null);
  const partRef = useRef<Tone.Part | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);


  useEffect(() => {
    // Radha Kaise Na Jale notes (simplified)
    const radhaKaiseNaJale = [
      ['E4', '8n'], ['G4', '8n'], ['A4', '4n'], ['G4', '8n'], ['E4', '8n'], 
      ['D4', '4n'], ['C4', '4n'], 
      ['E4', '8n'], ['G4', '8n'], ['A4', '4n'], ['B4', '4n'], ['A4', '4n'], 
      ['G4', '2n'],
      ['A4', '8n'], ['B4', '8n'], ['C5', '4n'], ['B4', '8n'], ['A4', '8n'],
      ['G4', '4n'], ['E4', '4n'],
      ['G4', '8n'], ['A4', '8n'], ['B4', '4n'], ['A4', '4n'], ['G4', '4n'],
      ['E4', '2n']
    ];
    
    synthRef.current = new Tone.Synth().toDestination();
    partRef.current = new Tone.Part((time, note) => {
      synthRef.current?.triggerAttackRelease(note.note, note.duration, time);
    }, radhaKaiseNaJale.map(([note, duration], i) => ({ time: i * 0.4, note, duration }))).start(0);
    
    partRef.current.loop = true;
    partRef.current.loopEnd = radhaKaiseNaJale.length * 0.4;

    setIsInitialized(true);
    
    // Clean up on unmount
    return () => {
      partRef.current?.dispose();
      synthRef.current?.dispose();
    };
  }, []);

  const togglePlay = async () => {
    if (!isInitialized) return;
    
    if (Tone.context.state !== 'running') {
      await Tone.start();
    }

    if (isPlaying) {
      Tone.Transport.pause();
      setIsPlaying(false);
    } else {
      Tone.Transport.start();
      setIsPlaying(true);
    }
  };

  return (
    <Button
      data-music-control
      data-playing={isPlaying}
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
