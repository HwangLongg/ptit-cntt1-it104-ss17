import React, { useState } from "react";

export default function Bai1() {
  
  const [ten, setTen] = useState("Nguyễn Văn A");

  return (
    <div>
      <h2>Bài 1: State cơ bản</h2>
      <p>Tên của tôi là: {ten}</p>
    </div>
  );
}
