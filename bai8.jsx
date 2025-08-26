import React, { useState } from "react";
import "./src/bai8.css";

function Checkbox() {
  
  const [hobbies, setHobbies] = useState([]);


  const options = ["Đi chơi", "Code", "Bơi lội", "Nhảy dây"];


  const handleChange = (event) => {
    const value = event.target.value;


    if (hobbies.includes(value)) {
      const newHobbies = hobbies.filter((item) => item !== value);
      setHobbies(newHobbies);
    } 

    else {
      const newHobbies = [...hobbies, value];
      setHobbies(newHobbies);
    }
  };

  return (
    <div className="checkbox-box">
      <h2>Bài tập Checkbox</h2>
      <p>Sở thích đã chọn: {JSON.stringify(hobbies)}</p>

      {}
      {options.map((item, index) => {
        return (
          <div key={index}>
            <input
              type="checkbox"
              value={item}
              onChange={handleChange}
              checked={hobbies.includes(item)}
            />
            <label>{item}</label>
          </div>
        );
      })}
    </div>
  );
}

export default Checkbox;
