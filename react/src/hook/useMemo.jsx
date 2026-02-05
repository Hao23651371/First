import { useState, useMemo } from "react";

export default function UseMemo() {

  const [num, setNum] = useState(1);

  // Chỉ tính lại khi num thay đổi
  const square = useMemo(() => {
    console.log("Đang tính...");
    return num * num;
  }, [num]);

  return (
    <div>
      <h2>useMemo</h2>

      <button onClick={() => setNum(num + 1)}>
        Tăng
      </button>

      <p>Bình phương: {square}</p>
    </div>
  );
}
