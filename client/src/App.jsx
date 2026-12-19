import { useState, useEffect } from "react";
import api from "./services/api";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await api.get("/health");
        setMessage(response.data.message);
      } catch {
        setMessage("Backend not reachable");
      }
    };

    checkHealth();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-orange-500">Backend status: {message}</h1>
    </div>
  );
}

export default App;