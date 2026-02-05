import { useState, useCallback } from "react";

export default function UseCallback() {

  const [count, setCount] = useState(0);

  // Hàm này không bị tạo lại mỗi render
  const increase = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div>
      <h2>useCallback</h2>

      <button onClick={increase}>
        Tăng
      </button>

      <p>{count}</p>
    </div>
  );
}
