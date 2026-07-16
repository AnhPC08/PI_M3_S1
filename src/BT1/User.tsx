import UserProfile from "./UserProfile";
export default function User() {
  const nhanVien1 = "Nguyễn Văn A";
  const chucVu1 = "Lập trình viên React";

  return (
    <div>
      <p>DANH SÁCH NHÂN SỰ CÔNG TY</p>
      <UserProfile name={nhanVien1} role={chucVu1} />
      <UserProfile name="Nguyễn Văn B" role="Lập trình viên .NET" />
    </div>
  );
}
