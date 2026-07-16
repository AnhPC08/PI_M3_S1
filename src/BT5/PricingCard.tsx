interface PricingCardProps {
  planName: string;
  price: number | null;
  themeColor: string;
}

export default function PricingCard({
  planName,
  price,
  themeColor,
}: PricingCardProps) {
  return (
    <div
      style={{
        border: `3px solid ${themeColor}`,
        borderRadius: "12px",
        padding: "30px",
        width: "280px",
        textAlign: "center",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ color: themeColor, textTransform: "uppercase" }}>
        {planName}
      </h2>

      <h3 style={{ fontSize: "28px", color: "#333", margin: "20px 0" }}>
        {price ? `${price.toLocaleString()} VNĐ` : "Liên hệ"}
      </h3>

      <p style={{ color: "#777", marginBottom: "20px" }}>
        Tất cả các tính năng cơ bản
      </p>

      <button
        style={{
          backgroundColor: themeColor,
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "6px",
          fontWeight: "bold",
          cursor: "pointer",
          width: "100%",
        }}
      >
        Đăng ký ngay
      </button>
    </div>
  );
}
