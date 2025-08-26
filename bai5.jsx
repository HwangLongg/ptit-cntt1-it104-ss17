import { useState } from "react";

function Form() {

  const [value, setValue] = useState("");


  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div>
      <input 
        type="text" 
        placeholder="Nhập gì đó..." 
        value={value} 
        onChange={handleChange} 
      />

      <p>Giá trị hiện tại: {value}</p>
    </div>
  );
}

export default Form;
