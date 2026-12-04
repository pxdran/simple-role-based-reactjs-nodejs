import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  async function handleRegister(e) {
    e.preventDefault();
    try {
      // 1. Diretsong object lang ang 2nd argument ng axios.post
      const res = await axios.post("http://localhost:3000/api/auth/register", {
        username,
        email,
        password,
        role,
      });

      // 2. Gamitin ang res.data (walang res.json())
      setMsg(res.data.message);

      if (res.data.status) {
        navigate("/login");
      }
    } catch (err) {
      setMsg("May error sa pag-register.");
      console.log(err);
    }
  }

  return (
    <form
      onSubmit={handleRegister}
      style={{ padding: 20, display: "grid", gap: 8, maxWidth: 300 }}
    >
      <h2>Register</h2>
      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="user">User</option>
        <option value="guest">Guest</option>
      </select>
      <button type="submit">Register</button>
      {msg && <p>{msg}</p>}
      <p>
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </form>
  );
}
