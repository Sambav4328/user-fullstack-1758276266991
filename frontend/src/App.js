import React, { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`${process.env.REACT_APP_BACKEND_URL || "http://localhost:8080"}/api/hello`)
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => setMessage("Failed to fetch backend"));
  }, []);

  return <div style={{ padding: "20px", fontFamily: "Arial" }}>
    <h1>Full-Stack Test App</h1>
    <p>{message}</p>
  </div>;
}

export default App;
