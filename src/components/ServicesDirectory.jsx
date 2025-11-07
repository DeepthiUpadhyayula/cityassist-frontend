import React from "react";

export default function ServicesDirectory() {
  const services = [
    { id: 1, name: "Apollo Hospital", type: "Hospital", phone: "040-123456", address: "Jubilee Hills, Hyderabad" },
    { id: 2, name: "MedPlus Pharmacy", type: "Pharmacy", phone: "040-654321", address: "Begumpet, Hyderabad" },
    { id: 3, name: "Shelter Home", type: "Community Center", phone: "040-888999", address: "Banjara Hills" },
  ];

  return (
  <div className="card" style={{ borderTop: "6px solid #22c55e" }}>
    <div className="title">
      <i className="fa-solid fa-hospital"></i> Nearby Local Services
    </div>
      {services.map((s) => (
        <div
          key={s.id}
          className="card"
          style={{
            background: "#f8fafc",
            marginBottom: "10px",
          }}
        >
          <strong>{s.name}</strong> ({s.type})
          <p>{s.address}</p>
          <a href={`tel:${s.phone}`} style={{ color: "blue" }}>
            📞 {s.phone}
          </a>{" "}
          |{" "}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              s.address
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            📍 Directions
          </a>
        </div>
      ))}
    </div>
  );
}
