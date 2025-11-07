import React, { useState, useEffect } from "react";

export default function Onboarding({ onComplete }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    medical: "",
    commute: "",
    consent: false,
  });

  useEffect(() => {
    const stored = localStorage.getItem("userProfile");
    if (stored) onComplete(JSON.parse(stored));
  }, [onComplete]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.age) return alert("Please fill all details");
    localStorage.setItem("userProfile", JSON.stringify(form));
    onComplete(form);
  };

  return (
    <div className="card" style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2> Welcome to CityAssist</h2>
      <p>Please create your quick profile to personalize your experience.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Name</label>
          <input name="name" value={form.name} onChange={handleChange} />
        </div>
        <div className="form-row">
          <label>Age</label>
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
          />
        </div>
        <div className="form-row">
          <label>Medical Conditions (optional)</label>
          <input
            name="medical"
            value={form.medical}
            onChange={handleChange}
            placeholder="asthma, heart, etc."
          />
        </div>
        <div className="form-row">
          <label>Commute Pattern</label>
          <select
            name="commute"
            value={form.commute}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option>Public Transport</option>
            <option>Personal Vehicle</option>
            <option>Walking</option>
          </select>
        </div>
        <div className="form-row">
          <label>
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={handleChange}
            />
            I consent to receive notifications
          </label>
        </div>
        <button type="submit" style={{ width: "100%" }}>
          Save & Continue
        </button>
      </form>
    </div>
  );
}
