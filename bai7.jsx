import { useState } from "react";
import "./src/bai7.css";

function Select() {
  const [city, setCity] = useState("");

  const handleChange = (e) => {
    setCity(e.target.value);
  };

  return (
    <div className="select-box">
      <h2>Bài tập: Select Option</h2>

      <label>Thành phố: </label>
      <select value={city} onChange={handleChange}>
        <option value="">-- Chọn thành phố --</option>
        <option value="Hà Nội">Hà Nội</option>
        <option value="Hà Nam">Hà Nam</option>
        <option value="Ninh Bình">Ninh Bình</option>
        <option value="Thanh Hóa">Thanh Hóa</option>
        <option value="Nghệ An">Nghệ An</option>
      </select>

      {}
      {city && <p>Thành phố: {city}</p>}
    </div>
  );
}

export default Select;
