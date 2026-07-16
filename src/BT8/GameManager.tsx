import { useState, useEffect } from "react";
import ScoreBoard from "./ScoreBoard";

export default function GameManager() {
  const [score, setScore] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const isScoreUp = Math.random() > 0.8;

      if (isScoreUp) {
        setScore((prev) => prev + 10);
      } else {
        setScore((prev) => prev);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    // để test khi f12
    <div style={{ textAlign: "center", padding: "20px" }}>
      <p style={{ fontStyle: "italic", color: "#666" }}></p>

      <ScoreBoard score={score} />
    </div>
  );
}
