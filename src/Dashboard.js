import { useEffect, useState } from "react";

function Dashboard({ userId }) {
  const [repetitions, setRepetitions] = useState([]);
  const [error, setError] = useState("");

  const API_URL = "http://localhost:5000";

  const fetchRepetitions = async () => {
    try {
      const res = await fetch(`${API_URL}/repetitions/${userId}`);
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setRepetitions(data);
    } catch (err) {
      console.error(err);
      setError("Nu s-a putut încărca repetările.");
    }
  };

  const simulateRepetition = async () => {
    try {
      const res = await fetch(`${API_URL}/simulate/${userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Server error");
      const newRep = await res.json();
      setRepetitions(prev => [newRep, ...prev]);
    } catch (err) {
      console.error(err);
      setError("Nu s-a putut genera repetarea.");
    }
  };

  useEffect(() => {
    fetchRepetitions();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Fitness IoT – Dashboard</h2>

      {error && <p style={styles.error}>{error}</p>}

      <button onClick={simulateRepetition} style={styles.button}>
        Generează repetare
      </button>

      <h3 style={styles.subHeader}>Istoric repetări</h3>

      <div style={styles.tableWrapper}>
        {repetitions.length === 0 ? (
          <p>Nicio repetare înregistrată.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.th}>Timestamp</th>
                <th style={styles.th}>Adâncime (cm)</th>
                <th style={styles.th}>Viteza (cm/s)</th>
                <th style={styles.th}>Valid</th>
              </tr>
            </thead>
            <tbody>
              {repetitions.map((rep, index) => (
                <tr key={index} style={styles.tr}>
                  <td style={styles.td}>
                    {new Date(rep.timestamp * 1000).toLocaleTimeString()}
                  </td>
                  <td style={styles.td}>{rep.distance.toFixed(1)}</td>
                  <td style={styles.td}>{rep.speed.toFixed(1)}</td>
                  <td style={styles.td}>{rep.valid ? "✅" : "❌"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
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
  subHeader: {
    marginTop: 25,
    marginBottom: 15,
    fontSize: 20,
    fontWeight: 600,
    color: "#333"
  },
  error: {
    color: "#ff4d4f",
    textAlign: "center",
    fontWeight: 500,
    marginBottom: 15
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
    display: "block",
    margin: "0 auto 25px auto"
  },
  tableWrapper: {
    maxHeight: 300,           // limită înălțime tabel
    overflowY: "auto",        // scroll vertical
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

export default Dashboard;
