import { useState } from "react";
import BookItem from "./BookItem";

interface Book {
  id: string;
  title: string;
  author: string;
}

export default function BookStore() {
  const [books] = useState<Book[]>([
    { id: "1", title: "Đắc Nhân Tâm", author: "Dale Carnegie" },
    { id: "2", title: "Nhà Giả Kim", author: "Paulo Coelho" },
    { id: "3", title: "Tuổi Trẻ Đáng Giá Bao Nhiêu", author: "Rosie Nguyễn" },
  ]);

  return (
    <div
      style={{ maxWidth: "500px", margin: "0 auto", fontFamily: "sans-serif" }}
    >
      <h2>📚 Kho Sách Của Tôi</h2>

      {/* 2. XỬ LÝ BẪY DỮ LIỆU */}
      {books.length === 0 ? (
        <div
          style={{
            padding: "20px",
            backgroundColor: "#ffeaa7",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <p style={{ color: "#d63031", fontWeight: "bold" }}>
            ⚠️ Hiện chưa có cuốn sách nào trong kho
          </p>
        </div>
      ) : (
        books.map((book) => (
          <BookItem key={book.id} title={book.title} author={book.author} />
        ))
      )}
    </div>
  );
}
