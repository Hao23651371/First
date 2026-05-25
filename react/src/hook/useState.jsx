import { useState } from "react"; 
// Import hook useState từ React

export default function App() {

  // Khai báo state:
  // count: giá trị hiện tại
  // setCount: hàm để thay đổi count
  const [count, setCount] = useState(0); 
  // 0 là giá trị khởi tạo ban đầu

  return (
    <div>
      <h2>useState</h2>

      {/* Hiển thị giá trị count ra màn hình */}
      <p>Count: {count}</p>

      {/* Khi click → gọi setCount để tăng count */}
      <button onClick={() => setCount(count + 1)}>
        Tăng
      </button>
    </div>
  );
}
