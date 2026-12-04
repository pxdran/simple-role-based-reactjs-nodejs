import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const { setRole } = useAuth();
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        { email, password }, // 2nd argument: data
        { withCredentials: true }, // 3rd argument: para sa cookie
      );

      const data = res.data; // walang res.json() sa axios
      setMsg(data.message || data.Error);

      if (data.status === "Success") {
        setRole(data.role); // i-save ang role sa Context
        navigate("/dashboard"); // pumunta sa dashboard
      }
    } catch (err) {
      setMsg("May error sa pag-login.");
      console.log(err);
    }
  }

  return (
    <form
      onSubmit={handleLogin}
      style={{ padding: 20, display: "grid", gap: 8, maxWidth: 300 }}
    >
      <h2>Login</h2>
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
      <button type="submit">Login</button>
      {msg && <p>{msg}</p>}
      <p>
        Create new account? <Link to="/register"> Sign up</Link>
      </p>
    </form>
  );
}
