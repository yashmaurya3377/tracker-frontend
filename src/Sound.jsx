import React, { useRef } from "react";

const PlaySound = () => {
 

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Hidden audio element */}
    

      {/* Button to trigger play */}
      <button
        onClick={handlePlay}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        ▶️ Play Sound
      </button>
    </div>
  );
};

export default PlaySound;
