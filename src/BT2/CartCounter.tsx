import { useState } from "react";

export default function CartCounter() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        width: "250px",
        borderRadius: "8px",
      }}
    >
      <h3>👟 Giày thể thao Nike</h3>
      <p>Giá: 2.000.000 VNĐ</p>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        🛒 Thêm vào giỏ: {count}
      </button>
    </div>
  );
}
