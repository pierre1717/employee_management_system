import React, {useEffect, useState} from 'react';

export default function App() {
  const [msg, setMsg] = useState("loading...");
  useEffect(() => {
    fetch('/api/hello')
      .then(r => r.text())
      .then(t => setMsg(t))
      .catch(() => setMsg("Could not contact backend."));
  }, []);
  return (
    <div style={{fontFamily:'Arial', padding:20}}>
      <h1>EMS Frontend</h1>
      <p>Backend says: {msg}</p>
    </div>
  );
}
