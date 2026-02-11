import React from "react";

function MoodSelect({ onSelect }) {
  return (
    <div className="mood-select">
      <h2>React Rhythm</h2>
      <p>Select Your Mood</p>

      <button onClick={() => onSelect("energy")}>⚡ Energy Boost</button>
      <button onClick={() => onSelect("night")}>🌙 Night Vibes</button>
      <button onClick={() => onSelect("romantic")}>❤️ Romantic Flow</button>
      <button onClick={() => onSelect("chill")}>🧘 Calm & Chill</button>
    </div>
  );
}

export default MoodSelect;
