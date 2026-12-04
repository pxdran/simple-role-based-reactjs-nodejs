import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/auth/me", {
        withCredentials: true, // <-- axios.get dapat
      })
      .then((res) => {
        if (res.data.loggedIn) {
          setRole(res.data.role);
        }
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  async function logout() {
    await axios.get("http://localhost:3000/api/auth/logout", {
      withCredentials: true, // <-- axios.get dapat
    });
    setRole("");
  }

  return (
    <AuthContext.Provider value={{ role, setRole, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
