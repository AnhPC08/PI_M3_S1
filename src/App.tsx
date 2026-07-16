import User from "./BT1/User";
import FaqList from "./BT10/FaqAccordion";
import CartCounter from "./BT2/CartCounter";
import BookStore from "./BT3/BookStore";
import PricingCard from "./BT5/PricingCard";
import LoginForm from "./BT6/LoginForm";
import WelcomeBanner from "./BT7/WelcomeBanner";
import GameManager from "./BT8/GameManager";
import PomodoroTimer from "./BT9/PomodoroTimer";

export default function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <section style={{ marginBottom: "40px" }}>
        <h2>Bài 1: User</h2>
        <User />
      </section>
      <hr />

      <section style={{ marginBottom: "40px", marginTop: "40px" }}>
        <h2>Bài 2: CartCounter</h2>
        <CartCounter />
      </section>
      <hr />

      <section style={{ marginBottom: "40px", marginTop: "40px" }}>
        <h2>Bài 3: BookStore</h2>
        <BookStore />
      </section>
      <hr />

      <section style={{ marginBottom: "40px", marginTop: "40px" }}>
        <h2>Bài 5: Pricing Table</h2>
        <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
          <PricingCard planName="Basic" price={500000} themeColor="#2ecc71" />
          <PricingCard planName="Pro" price={1200000} themeColor="#3498db" />
          <PricingCard planName="Enterprise" price={0} themeColor="#9b59b6" />
        </div>
      </section>
      <hr />

      <section style={{ marginBottom: "40px", marginTop: "40px" }}>
        <h2>Bài 6: Form Đăng Nhập (Controlled Form)</h2>
        <LoginForm />
      </section>
      <hr />

      <section style={{ marginBottom: "40px", marginTop: "40px" }}>
        <h2>Bài 7: Conditional Rendering</h2>
        <WelcomeBanner />
      </section>
      <hr />

      <section style={{ marginBottom: "40px", marginTop: "40px" }}>
        <h2>Bài 8: Tối ưu hiệu năng (shouldComponentUpdate)</h2>
        <GameManager />
      </section>
      <hr />

      <section style={{ marginBottom: "60px", marginTop: "40px" }}>
        <h2>Bài 9: Máy đếm ngược Pomodoro (Mini Product)</h2>
        <PomodoroTimer />
      </section>
      <hr />

      <section style={{ marginBottom: "60px", marginTop: "40px" }}>
        <h2>Bài 10: Hệ thống FAQ Accordion (Lifting State Up)</h2>
        <FaqList />
      </section>
    </div>
  );
}
