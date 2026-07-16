import { useState } from "react";

const FAQ_DATA = [
  {
    id: 1,
    question: "React là gì?",
    answer: "React là thư viện JavaScript để xây dựng giao diện người dùng.",
  },
  {
    id: 2,
    question: "Lifting State Up là gì?",
    answer:
      "Là kỹ thuật di chuyển state lên Component cha chung gần nhất để chia sẻ dữ liệu giữa các Component con.",
  },
  {
    id: 3,
    question: "Virtual DOM hoạt động thế nào?",
    answer:
      "Nó tạo ra một bản sao DOM ảo trong bộ nhớ, so sánh (diffing) với DOM thật và chỉ cập nhật những phần thay đổi.",
  },
  {
    id: 4,
    question: "Props và State khác nhau ra sao?",
    answer:
      "Props là dữ liệu truyền từ ngoài vào (chỉ đọc), State là bộ nhớ nội bộ của Component (có thể thay đổi).",
  },
  {
    id: 5,
    question: "Hooks được giới thiệu ở phiên bản nào?",
    answer: "React Hooks được giới thiệu chính thức từ phiên bản 16.8.",
  },
];

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

function FaqItem({ question, answer, isOpen, onClick }: FaqItemProps) {
  return (
    <div
      style={{
        marginBottom: "10px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      <div
        onClick={onClick}
        style={{
          padding: "15px 20px",
          backgroundColor: isOpen ? "#f0f8ff" : "#f9f9f9",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          fontWeight: "bold",
          color: isOpen ? "#0056b3" : "#333",
          transition: "background-color 0.2s",
        }}
      >
        <span>{question}</span>
        <span>{isOpen ? "▲" : "▼"}</span>
      </div>

      {isOpen && (
        <div
          style={{
            padding: "15px 20px",
            backgroundColor: "#fff",
            color: "#555",
            lineHeight: "1.6",
            borderTop: "1px solid #ddd",
          }}
        >
          {answer}
        </div>
      )}
    </div>
  );
}

export default function FaqList() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>
        CÂU HỎI THƯỜNG GẶP (FAQ)
      </h2>

      {FAQ_DATA.map((item, index) => (
        <FaqItem
          key={item.id}
          question={item.question}
          answer={item.answer}
          isOpen={activeIndex === index}
          onClick={() => handleToggle(index)}
        />
      ))}
    </div>
  );
}
