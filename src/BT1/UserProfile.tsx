interface UserProfileProps {
  name: string;
  role: string;
}

export default function UserProfile({ name, role }: UserProfileProps) {
  return (
    <div
      className="card"
      style={{ border: "1px solid black", padding: "10px", margin: "10px" }}
    >
      <h1>Tên nhân viên: {name}</h1>
      <p>Chức vụ: {role}</p>
    </div>
  );
}
