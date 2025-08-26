import React, { useState } from "react";

export default function Bai2() {

  const [product, setProduct] = useState({
    id: 1,
    name: "Laptop",
    price: 1500,
    quantity: 2,
  });

  return (
    <div>
      <h2>Bài 2: State là đối tượng</h2>
      <p>Tên sản phẩm: {product.name}</p>
    </div>
  );
}
