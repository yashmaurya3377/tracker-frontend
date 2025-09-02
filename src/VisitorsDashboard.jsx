import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import PlaySound from "./Sound";

const VisitorsDashboard = () => {
  const [visitors, setVisitors] = useState([]);
  const [logs, setLogs] = useState([]);

  const fakeLogs = [
    "🔍 Initializing system scan...",
    "✔️ Collecting browser info...",
    "📡 Detecting IP address...",
    "💻 Analyzing operating system...",
    "🔋 Reading battery status...",
    "🖥 Gathering screen resolution...",
    "🌐 Capturing language preferences...",
    "⚡ Optimizing database...",
    "📂 Storing visitor data...",
    "✅ Tracking completed successfully!",
  ];

  // Fetch visitors
  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        const res = await axios.get(
          "https://tracker-backend-b55z.onrender.com/api/visitors"
        );
        setVisitors(res.data);
      } catch (err) {
        console.error("Error fetching visitors:", err);
      }
    };
    fetchVisitors();
  }, []);

  // Fake logs
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < fakeLogs.length) {
        setLogs((prev) => [...prev, fakeLogs[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-black text-green-400 font-mono overflow-y-auto flex flex-col items-center p-6">
      <motion.h1
        className="text-2xl md:text-4xl font-bold text-red-600 mb-6 text-center z-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Visitor Tracking Dashboard
      </motion.h1>

      {/* Sound */}
      <PlaySound />

      {/* Fake Logs */}
      <motion.div
        className="w-full max-w-2xl bg-black/80 border border-green-600 rounded-lg p-4 mb-6 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="space-y-2">
          {logs.map((log, i) => (
            <motion.p
              key={i}
              className="text-sm md:text-base text-green-400"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
            >
              {log}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default VisitorsDashboard;
