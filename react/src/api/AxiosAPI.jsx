import { useState } from "react";
import axios from "axios";

export default function AxiosAPI() {

  const [users, setUsers] = useState([]);

  const loadData = async () => {
    const res = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    setUsers(res.data);
  };

  return (
    <div>
      <h2>Axios</h2>

      <button onClick={loadData}>Load dữ liệu</button>

      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}
