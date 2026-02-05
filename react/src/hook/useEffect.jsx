import { useState, useEffect } from "react";

export default function UseEffect() {

  // State lưu số đếm
  const [count, setCount] = useState(0);

  // useEffect sẽ chạy mỗi khi count thay đổi
  useEffect(() => {
    console.log("Count vừa đổi thành:", count);
  }, [count]); 
  // [count] = theo dõi count

  return (
    <div>
      <h2>useEffect</h2>

      <button onClick={() => setCount(count + 1)}>
        Tăng
      </button>

      <p>{count}</p>
    </div>
  );
}
