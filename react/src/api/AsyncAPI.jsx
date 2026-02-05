import { useState } from "react";

export default function AsyncAPI() {

  const [users, setUsers] = useState([]);

  const loadData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    setUsers(data);
  };

  return (
    <div>
      <h2>Async Await</h2>

      <button onClick={loadData}>Load dữ liệu</button>

      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}
