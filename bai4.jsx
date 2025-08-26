import { useState } from "react";

function Toggle() {

  const [show, setShow] = useState(true);


  const handleToggle = () => {
    setShow(!show);
  };

  return (
    <div>
      {}
      {show && <h1>Đây là tiêu đề</h1>}  

      <button onClick={handleToggle}>
        {show ? "Ẩn tiêu đề" : "Hiện tiêu đề"}
      </button>
    </div>
  );
}

export default Toggle;
