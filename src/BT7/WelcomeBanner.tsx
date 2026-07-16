import { useState } from "react";

export default function WelcomeBanner() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  return (
    <div
      style={{
        padding: "30px",
        borderRadius: "10px",
        backgroundColor: isLoggedIn ? "#e8f5e9" : "#ffebee",
        textAlign: "center",
        border: "1px solid #ddd",
        maxWidth: "400px",
        margin: "0 auto",
      }}
    >
      <h2 style={{ color: isLoggedIn ? "#2e7d32" : "#c62828" }}>
        {isLoggedIn ? "Chào mừng trở lại!" : "Vui lòng đăng nhập!"}
      </h2>

      <p style={{ color: "#555", marginBottom: "20px" }}>
        {isLoggedIn
          ? "Bạn có thể truy cập toàn bộ tài nguyên hệ thống."
          : "Đăng nhập ngay để khám phá các tính năng đặc quyền."}
      </p>

      <button
        onClick={() => setIsLoggedIn(!isLoggedIn)}
        style={{
          padding: "10px 20px",
          backgroundColor: isLoggedIn ? "#757575" : "#007BFF",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {isLoggedIn ? "Đăng xuất" : "Đăng nhập ngay"}
      </button>
    </div>
  );
}
