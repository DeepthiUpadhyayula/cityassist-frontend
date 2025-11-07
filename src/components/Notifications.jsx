import React, { useState } from "react";

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    { id: 1, title: "High AQI Alert", message: "Air quality is moderate in your area", read: false },
    { id: 2, title: "Traffic Update", message: "Heavy congestion on Necklace Road", read: true },
    { id: 3, title: "Power Restoration", message: "Power will resume in 2 hours", read: false },
  ]);

  const toggleRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  return (
  <div className="card" style={{ borderTop: "6px solid #6366f1" }}>
    <div className="title">
      <i className="fa-solid fa-bell-concierge"></i> Notifications Center
    </div>
      {notifications.map((n) => (
        <div
          key={n.id}
          className="card"
          style={{
            background: n.read ? "#f3f4f6" : "#e0f2fe",
            marginBottom: "10px",
            cursor: "pointer",
          }}
          onClick={() => toggleRead(n.id)}
        >
          <strong>{n.title}</strong>
          <p>{n.message}</p>
          <small>{n.read ? "Read" : "Unread"}</small>
        </div>
      ))}
    </div>
  );
}
