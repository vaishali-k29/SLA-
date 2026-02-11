import React from "react";

function Controls({ isPlaying, setIsPlaying, onNext, onPrev }) {
  return (
    <div className="controls">
      <button onClick={onPrev}>⏮ Prev</button>

      <button onClick={() => setIsPlaying(!isPlaying)}>
        {isPlaying ? "⏸ Pause" : "▶ Play"}
      </button>

      <button onClick={onNext}>Next ⏭</button>
    </div>
  );
}

export default Controls;
