import React, { useRef } from "react";
import { motion } from "framer-motion";

export default function WelcomePage() {
  const audioRef = useRef(null);

  const handlePlay = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // restart from beginning
      audioRef.current.play().catch((err) => {
        console.log("Play failed:", err);
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-50 text-center p-6">
      {/* Hidden audio element */}
      <audio ref={audioRef}>
        <source src="/beep.mp3" type="audio/mpeg" />
      </audio>

      {/* Animated heading */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold text-blue-700 mb-4"
      >
        👋 Welcome to <span className="text-blue-900">Our Service</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-lg text-gray-600 mb-8 max-w-xl"
      >
        We’re glad to have you here. Explore our solutions and let’s build something amazing together!
      </motion.p>

      {/* Call-to-action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="flex gap-4"
      >
        <button
          onClick={handlePlay}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl shadow-lg"
        >
          Get Started
        </button>
        <button
          onClick={handlePlay}
          className="px-6 py-3 rounded-2xl shadow-lg border border-gray-400 hover:bg-gray-100"
        >
          Learn More
        </button>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 text-gray-500 text-sm"
      >
        © {new Date().getFullYear()} Your Company Name. All rights reserved.
      </motion.footer>
    </div>
  );
}
