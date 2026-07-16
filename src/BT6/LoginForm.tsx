import { useState } from "react";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (!username || !password || username.includes(" ")) {
      setErrorMessage("Vui lòng kiểm tra lại thông tin");
      return;
    }

    setErrorMessage("");
    console.log("Dữ liệu đăng nhập:", { username, password });
  };

  return (
    <div
      style={{
        maxWidth: "350px",
        margin: "0 auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
      }}
    >
      <h3 style={{ textAlign: "center", marginBottom: "20px" }}>ĐĂNG NHẬP</h3>

      <form
        onSubmit={handleLogin}
        style={{ display: "flex", flexDirection: "column", gap: "15px" }}
      >
        {/* Input Username */}
        <div>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Username:
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Nhập tên tài khoản..."
            style={{ width: "100%", padding: "10px", boxSizing: "border-box" }}
          />
        </div>

        {/* Input Password*/}
        <div>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Password:
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Nhập mật khẩu..."
            style={{ width: "100%", padding: "10px", boxSizing: "border-box" }}
          />
        </div>

        {/* Khối hiển thị thông báo lỗi */}
        {errorMessage && (
          <p
            style={{
              color: "red",
              margin: "0",
              fontSize: "14px",
              fontWeight: "bold",
            }}
          >
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          style={{
            padding: "12px",
            backgroundColor: "#007BFF",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
