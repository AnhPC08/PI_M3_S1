import { useState, useEffect } from "react";

export default function PomodoroTimer() {
  // Hằng số thời gian gốc: 25 phút = 1500 giây
  const INITIAL_TIME = 25 * 60;

  const [timeLeft, setTimeLeft] = useState<number>(INITIAL_TIME);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    let timerInterval: ReturnType<typeof setInterval>;

    if (timeLeft <= 0) {
      setIsRunning(false);
      return;
    }

    if (isRunning) {
      timerInterval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    }

    return () => clearInterval(timerInterval);
  }, [isRunning, timeLeft]);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const handlePlay = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(INITIAL_TIME);
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "0 auto",
        padding: "40px 20px",
        backgroundColor: "#2c3e50",
        color: "white",
        borderRadius: "16px",
        textAlign: "center",
        boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
      }}
    >
      <h2 style={{ color: "#ecf0f1", margin: "0 0 20px 0" }}>
        🍅 POMODORO FOCUS
      </h2>

      <div
        style={{
          fontSize: "80px",
          fontWeight: "bold",
          fontFamily: "monospace",
          color: timeLeft === 0 ? "#e74c3c" : "#2ecc71",
          textShadow: "0 4px 10px rgba(0,0,0,0.3)",
          marginBottom: "10px",
        }}
      >
        {formatTime(timeLeft)}
      </div>

      {timeLeft === 0 && (
        <p
          style={{
            color: "#e74c3c",
            fontSize: "20px",
            fontWeight: "bold",
            animation: "pulse 1s infinite",
          }}
        >
          Hết giờ! Hãy nghỉ ngơi nhé.
        </p>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "30px",
        }}
      >
        {/* Nút Play/Pause */}
        {!isRunning && timeLeft > 0 ? (
          <button onClick={handlePlay} style={btnStyle("#27ae60")}>
            ▶ Bắt đầu
          </button>
        ) : (
          <button
            onClick={handlePause}
            style={btnStyle("#e67e22")}
            disabled={timeLeft === 0} // Vô hiệu hóa nút Pause nếu đã hết giờ
          >
            ⏸ Tạm dừng
          </button>
        )}

        <button onClick={handleReset} style={btnStyle("#c0392b")}>
          Đặt lại
        </button>
      </div>
    </div>
  );
}

const btnStyle = (bgColor: string) => ({
  backgroundColor: bgColor,
  color: "white",
  border: "none",
  padding: "12px 24px",
  fontSize: "16px",
  fontWeight: "bold",
  borderRadius: "8px",
  cursor: "pointer",
  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  transition: "transform 0.1s",
});
