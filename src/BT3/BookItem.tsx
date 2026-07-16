interface BookItemProps {
  title: string;
  author: string;
}

export default function BookItem({ title, author }: BookItemProps) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "8px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h3 style={{ margin: "0 0 5px 0", color: "#2c3e50" }}>📖 {title}</h3>
      <p style={{ margin: 0, fontStyle: "italic", color: "#7f8c8d" }}>
        Tác giả: {author}
      </p>
    </div>
  );
}
