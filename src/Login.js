import { useState } from "react";
import { loginUser } from "./api";

function Login({ onLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const res = await loginUser({ username, password });
    if (res.error) setError(res.error);
    else onLoggedIn(res.user_id);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Login</h2>
      {error && <p style={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Parola"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 500,           // mai mare
    margin: "30px auto",     // mai mult spațiu sus/jos
    padding: 40,             // mai aerisit
    borderRadius: 25,        // mai rotunjit
    background: "#fff",
    boxShadow: "0 25px 60px rgba(0,0,0,0.1)", // shadow mai mare
    fontFamily: "'Poppins', sans-serif",
  },
  header: {
    textAlign: "center",
    fontSize: 32,            // mai mare
    fontWeight: 700,
    color: "#333",
    marginBottom: 25
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 20                 // mai mult spațiu între inputuri
  },
  input: {
    padding: 14,            // mai aerisit
    fontSize: 16,
    borderRadius: 12,
    border: "1px solid #ddd",
    boxShadow: "inset 0 2px 5px rgba(0,0,0,0.05)",
    outline: "none",
    transition: "all 0.2s",
  },
  button: {
    padding: 14,
    fontSize: 16,
    borderRadius: 12,
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.2s",
  },
  error: {
    color: "#ff4d4f",
    textAlign: "center",
    fontWeight: 500,
    marginBottom: 15
  }
};

export default Login;
