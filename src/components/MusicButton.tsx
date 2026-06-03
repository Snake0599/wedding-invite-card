"use client";

import { useBackgroundMusic } from "@/hooks/useAnimations";

interface MusicButtonProps {
  isVisible: boolean;
}

export default function MusicButton({ isVisible }: MusicButtonProps) {
  // Music will work once you place a music.mp3 file in public/assets/
  // Until then, the button is hidden to avoid 404 errors
  const { isPlaying, toggle } = useBackgroundMusic();

  if (!isVisible) return null;

  return (
    <button
      id="music-toggle"
      className={`music-btn ${isPlaying ? "playing" : ""}`}
      onClick={toggle}
      aria-label={isPlaying ? "Pause music" : "Play music"}
      style={{
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.5s ease",
      }}
    >
      <div className="flex items-end gap-[2px] h-4">
        <span className="bar" style={{ height: isPlaying ? undefined : "4px" }} />
        <span className="bar" style={{ height: isPlaying ? undefined : "8px" }} />
        <span className="bar" style={{ height: isPlaying ? undefined : "4px" }} />
        <span className="bar" style={{ height: isPlaying ? undefined : "6px" }} />
      </div>
    </button>
  );
}
