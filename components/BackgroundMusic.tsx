'use client';

import { useEffect, useRef, useState } from 'react';

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const handleUserInteraction = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current.muted = false;
        audioRef.current.play().catch(console.error);
        setIsPlaying(true);
        // Remove listener after first interaction
        document.removeEventListener('click', handleUserInteraction);
        document.removeEventListener('keydown', handleUserInteraction);
        document.removeEventListener('touchstart', handleUserInteraction);
      }
    };

    // Add listeners for user interaction
    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('keydown', handleUserInteraction);
    document.addEventListener('touchstart', handleUserInteraction);

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
    };
  }, [isPlaying]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(console.error);
        setIsPlaying(true);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        autoPlay
        muted
        loop
        preload="auto"
        className="hidden"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/wedding-music.mp3" type="audio/mpeg" />
        <source src="/wedding-music.ogg" type="audio/ogg" />
        Your browser does not support the audio element.
      </audio>

      {/* Music Toggle Button */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-4 right-4 z-50 bg-gradient-to-r from-green-600 to-green-700 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300 border-2 border-green-200 hidden"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m4-6v6" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l.707.707A1 1 0 0012.414 11H15a4 4 0 014 4v.172a1 1 0 01-.586.828l-1.414.707A1 1 0 0017.172 17H12.828a1 1 0 00-.707.293l-.707.707A1 1 0 0010.586 18H9a4 4 0 01-4-4v-1.172a1 1 0 01.586-.828l1.414-.707A1 1 0 007.172 11H9a1 1 0 011-1z" />
          </svg>
        )}
      </button>
    </>
  );
}
