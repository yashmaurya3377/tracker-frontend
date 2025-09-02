import React, { useEffect, useRef } from "react";

const PlaySound = () => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked. User interaction needed.");
      });
    }
  }, []);

  return (
    <audio ref={audioRef} loop>
      <source src="/horror.mp3" type="audio/mpeg" />
    </audio>
  );
};

export default PlaySound;
