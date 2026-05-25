import { useReducer } from "react";

// Hàm xử lý hành động
function reducer(state, action) {

  // Kiểm tra loại hành động
  if (action === "increase") return state + 1;
  if (action === "decrease") return state - 1;

  return state;
}

export default function UseReducer() {

  // state hiện tại và hàm gửi hành động
  const [count, dispatch] = useReducer(reducer, 0);
  // 0 là giá trị ban đầu

  return (
    <div>
      <h2>useReducer</h2>

      <p>{count}</p>

      {/* Gửi hành động tăng */}
      <button onClick={() => dispatch("increase")}>+</button>

      {/* Gửi hành động giảm */}
      <button onClick={() => dispatch("decrease")}>-</button>
    </div>
  );
}
