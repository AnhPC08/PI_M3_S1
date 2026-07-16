import { Component } from "react";

interface ScoreBoardProps {
  score: number;
}

export default class ScoreBoard extends Component<ScoreBoardProps> {
  shouldComponentUpdate(nextProps: ScoreBoardProps) {
    if (nextProps.score === this.props.score) {
      console.log("Bị chặn: Điểm không đổi, hủy re-render để tiết kiệm CPU!");
      return false;
    }

    console.log("Hợp lệ: Điểm đã thay đổi, tiến hành cập nhật giao diện!");
    return true;
  }

  render() {
    console.log("Hàm render() của ScoreBoard đang chạy...");

    return (
      <div
        style={{
          padding: "30px",
          border: "3px solid #f39c12",
          borderRadius: "12px",
          textAlign: "center",
          maxWidth: "300px",
          margin: "0 auto",
          backgroundColor: "#fffdf7",
        }}
      >
        <h3 style={{ margin: 0, color: "#7f8c8d", textTransform: "uppercase" }}>
          Điểm số hiện tại
        </h3>
        <h1 style={{ fontSize: "64px", color: "#d35400", margin: "10px 0" }}>
          {this.props.score}
        </h1>
      </div>
    );
  }
}
