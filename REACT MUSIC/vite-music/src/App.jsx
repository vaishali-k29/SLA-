import React, { useState } from "react";
import moods from "./data.js";
import MoodSelect from "./components/MoodSelect.jsx";
import Playlist from "./components/PlayerList.jsx";
import Player from "./components/Player.jsx";
import "./index.css";

function App() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!selectedMood) {
    return <MoodSelect onSelect={setSelectedMood} />;
  }

  const moodData = moods[selectedMood];
  const songs = moodData.songs;

  return (
    <div className="app-container">
      {!songs[currentIndex] ? null : (
        <Player
          currentSong={songs[currentIndex]}
          onNext={() => setCurrentIndex((i) => (i + 1) % songs.length)}
          onPrev={() =>
            setCurrentIndex((i) => (i === 0 ? songs.length - 1 : i - 1))
          }
        />
      )}

      <Playlist
        songs={songs}
        moodName={moodData.name}
        onSelectSong={setCurrentIndex}
      />
    </div>
  );
}

export default App;
