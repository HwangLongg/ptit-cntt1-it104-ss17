import { useState } from "react";

function ChangeColor() {
  
  const [color, setColor] = useState("black");

  
  const handleChangeColor = () => {
    setColor(color === "black" ? "red" : "black"); 
  };

  return (
    <div>
      <h2 style={{ color: color }}>Xin chào, đây là đoạn văn bản</h2>
      <button onClick={handleChangeColor}>Đổi màu</button>
    </div>
  );
}

export default ChangeColor;
