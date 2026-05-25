import { useRef } from "react";

export default function UseRef() {

  // Tạo tham chiếu đến input
  const inputRef = useRef();

  return (
    <div>
      <h2>useRef</h2>

      {/* Gắn ref vào input */}
      <input ref={inputRef} />

      {/* Khi click → focus input */}
      <button onClick={() => inputRef.current.focus()}>
        Focus
      </button>
    </div>
  );
}
