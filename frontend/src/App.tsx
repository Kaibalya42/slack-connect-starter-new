import React from "react";

export default function App() {
  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>Slack Connect - Starter</h1>
      <p>This is a starter frontend. Implement UI to connect Slack, compose and schedule messages.</p>
      <button onClick={async () => {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'}/api/auth/url`);
        const data = await res.json();
        alert(JSON.stringify(data));
      }}>Get Auth URL (stub)</button>
    </div>
  );
}
