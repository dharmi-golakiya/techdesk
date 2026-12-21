
import { useEffect, useState } from "react";
import api from "./api/axios";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api
      .get("/health")
      .then((res) => setMessage(res.data))
      .catch((err) => setMessage("Error: " + err.message));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>TechDesk</h1>
      <p>Backend says: {message}</p>
    </div>
  );
}

export default App;
