import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

export function Dashboard() {
  const { role, logout } = useAuth();

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard (Role: {role})</h2>

      <nav style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <Link to="/guest">Guest Page</Link>
        {(role === "user" || role === "admin") && (
          <Link to="/user">User Page</Link>
        )}
        {role === "admin" && <Link to="/admin">Admin Page</Link>}
      </nav>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export function RolePage({ endpoint, title }) {
  const [msg, setMsg] = useState("Loading...");
  const [logs, setLogs] = useState([]); // <-- 1. lalagyan ng login records

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/users/${endpoint}`, {
        withCredentials: true,
      })
      .then((res) => {
        setMsg(res.data.message);
        if (res.data.logs) {
          setLogs(res.data.logs); // <-- 2. i-save ang records galing backend
        }
      })
      .catch(() => setMsg("May error sa pagkuha ng data."));
  }, [endpoint]);

  return (
    <div style={{ padding: 20 }}>
      <h2>{title}</h2>
      <p>
        Server says: <strong>{msg}</strong>
      </p>

      {/* 3. Ipakita ang listahan (lalabas lang pag may logs, gaya sa Admin Page) */}
      <ul>
        {logs.map((u) => (
          <li key={u.id}>
            {u.username} | {u.email} ({u.role}) -
            {new Date(u.logged_in_at).toLocaleString()}
          </li>
        ))}
      </ul>

      <Link to="/dashboard">← Back to Dashboard</Link>
    </div>
  );
}
