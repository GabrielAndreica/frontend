import { useState } from "react";
import Register from "./Register";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Leaderboard from "./Leaderboard";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [userId, setUserId] = useState(null);
  const [showRegister, setShowRegister] = useState(true);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const renderContent = () => {
    if (userId) {
      if (showLeaderboard) {
        return (
          <div className="text-center">
            <h1 className="mb-4">Leaderboard</h1>
            <Leaderboard />
            <button
              className="btn btn-link text-danger mt-3"
              onClick={() => setShowLeaderboard(false)}
            >
              ← Înapoi la Dashboard
            </button>
          </div>
        );
      }

      return (
        <div className="text-center">
          <h1 className="mb-4">Dashboard</h1>
          <Dashboard userId={userId} />
          <button
            className="btn btn-link text-primary mt-3"
            onClick={() => setShowLeaderboard(true)}
          >
            Vezi Leaderboard →
          </button>
        </div>
      );
    }

    return (
      <div className="text-center">
        <h1 className="mb-4">Fitness IoT</h1>
        {showRegister ? (
          <>
            <Register onRegistered={(id) => setUserId(id)} />
            <p className="mt-3">
              Ai deja cont?{" "}
              <button
                className="btn btn-link p-0"
                onClick={() => setShowRegister(false)}
              >
                Login
              </button>
            </p>
          </>
        ) : (
          <>
            <Login onLoggedIn={(id) => setUserId(id)} />
            <p className="mt-3">
              Nu ai cont?{" "}
              <button
                className="btn btn-link p-0"
                onClick={() => setShowRegister(true)}
              >
                Înregistrează-te
              </button>
            </p>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      {renderContent()}
    </div>
  );
}

export default App;
