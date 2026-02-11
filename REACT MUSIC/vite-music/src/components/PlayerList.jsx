import React from "react";

function Playlist({ songs, moodName, onSelectSong }) {
  return (
    <div className="playlist">
      <h2>{moodName}</h2>

      {songs.map((song, index) => (
        <div
          key={song.id}
          className="song-item"
          onClick={() => onSelectSong(index)}
        >
          🎵 {song.title} – {song.artist}
        </div>
      ))}
    </div>
  );
}

export default Playlist;
