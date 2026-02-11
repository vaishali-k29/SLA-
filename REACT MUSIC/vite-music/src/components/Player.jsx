import React, { useRef, useState, useEffect } from "react";
import Controls from "./Controls";

function Player({ currentSong, onNext, onPrev }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSong]);

  const updateProgress = () => {
    if (!audioRef.current.duration) return;
    const current = audioRef.current.currentTime;
    const duration = audioRef.current.duration;
    setProgress((current / duration) * 100);
  };

  const seek = (e) => {
    const width = e.target.clientWidth;
    const clickX = e.nativeEvent.offsetX;
    const duration = audioRef.current.duration;

    audioRef.current.currentTime = (clickX / width) * duration;
  };

  return (
    <div className="player">
      <h2>{currentSong.title}</h2>
      <p>{currentSong.artist}</p>

      <audio
        ref={audioRef}
        src={currentSong.src}
        onTimeUpdate={updateProgress}
        onEnded={onNext}
      />

      <div className="progress-bar" onClick={seek}>
        <div className="progress" style={{ width: `${progress}%` }}></div>
      </div>

      <Controls
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        onNext={onNext}
        onPrev={onPrev}
      />
    </div>
  );
}

export default Player;
