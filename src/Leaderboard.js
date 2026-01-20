import { useEffect, useState } from "react";

function Leaderboard() {
  const [leaders, setLeaders] = useState([]);
  const [error, setError] = useState("");

  const API_URL = "http://localhost:5000";

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch(`${API_URL}/leaderboard`);
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setLeaders(data);
    } catch (err) {
      setError("Nu s-a putut încărca leaderboard-ul.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Leaderboard – Top utilizatori</h2>
      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Username</th>
              <th style={styles.th}>Repetări valide</th>
            </tr>
          </thead>
          <tbody>
            {leaders.map((user, index) => (
              <tr key={index} style={styles.tr}>
                <td style={styles.td}>{index + 1}</td>
                <td style={styles.td}>{user.username}</td>
                <td style={styles.td}>{user.valid_reps}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 600,
    margin: "80px auto",
    padding: 40,
    borderRadius: 25,
    background: "#fff",
    boxShadow: "0 25px 60px rgba(0,0,0,0.1)",
    fontFamily: "'Poppins', sans-serif",
  },
  header: {
    textAlign: "center",
    fontSize: 32,
    fontWeight: 700,
    color: "#333",
    marginBottom: 25
  },
  error: {
    color: "#ff4d4f",
    textAlign: "center",
    fontWeight: 500,
    marginBottom: 15
  },
  tableWrapper: {
    maxHeight: 300,       // scroll intern dacă tabelul e mare
    overflowY: "auto",
    border: "1px solid #ddd",
    borderRadius: 12
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "center"
  },
  tableHeader: {
    backgroundColor: "#f0f0f0"
  },
  th: {
    border: "1px solid #ccc",
    padding: 10,
    position: "sticky",
    top: 0,
    backgroundColor: "#f0f0f0",
    zIndex: 1
  },
  tr: {
    textAlign: "center"
  },
  td: {
    border: "1px solid #ccc",
    padding: 10
  }
};

export default Leaderboard;
