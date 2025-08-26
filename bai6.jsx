import { useState } from "react";
import "./bai6.css";

function CountText() {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div className="count-text-container">
      <h3>Tạo component CountText</h3>
      <textarea
        className="input-box"
        rows="4"
        cols="40"
        placeholder="Nhập nội dung..."
        value={text}
        onChange={handleChange}
      />
      <p>Số ký tự: {text.length}</p>
    </div>
  );
}

export default CountText;
