import { useState } from "react";

export default function FetchAPI() {

  const [users, setUsers] = useState([]);

  const loadData = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  };

  return (
    <div>
      <h2>Fetch API</h2>

      <button onClick={loadData}>Load dữ liệu</button>

      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}
