import { useEffect } from "react";
import axios from "axios";

const TrackVisitor = () => {
  useEffect(() => {
    const getVisitorData = async () => {
      try {
        // Collect device/browser info
        const browser = navigator.userAgent;
        const os = navigator.platform;
        const screenSize = `${window.screen.width}x${window.screen.height}`;
        const language = navigator.language;
        const deviceMemory = navigator.deviceMemory || null;
        const hardwareConcurrency = navigator.hardwareConcurrency || null;

        // Battery info
        let batteryLevel = "Unknown";
        if (navigator.getBattery) {
          const battery = await navigator.getBattery();
          batteryLevel = `${Math.round(battery.level * 100)}%`;
        }

        // Public IP
        const ipRes = await fetch("https://api64.ipify.org?format=json");
        const ipData = await ipRes.json();

        // Username (stored locally)
        let username = localStorage.getItem("username");
        if (!username) {
          username = prompt("Enter your name:") || "Guest";
          localStorage.setItem("username", username);
        }

        // Visitor object
        const visitor = {
          ip: ipData.ip,
          username,
          browser,
          os,
          screen: screenSize,
          language,
          deviceMemory,
          cpuCores: hardwareConcurrency,
          battery: batteryLevel,
          lastVisit: new Date(),
        };

        // Save/Update in DB
        await axios.post(
          "https://tracker-backend-b55z.onrender.com/api/visitors/track",
          visitor
        );
      } catch (error) {
        console.error("Visitor tracking failed:", error);
      }
    };

    getVisitorData();
  }, []);

  return null;
};

export default TrackVisitor;
