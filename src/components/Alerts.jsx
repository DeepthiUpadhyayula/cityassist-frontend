import React, { useState } from "react";
import axios from "axios";

export default function Alerts(){
  const [form, setForm] = useState({ user_id: 101, age: 52, aqi: 90, health_flag: "asthma" });
  const [loading, setLoading] = useState(false);
  const [resp, setResp] = useState(null);

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const submit = async () => {
    setLoading(true); setResp(null);
    try{
      const r = await axios.post("/api/alerts/predict", form);
      setResp(r.data);
    }catch(err){
      setResp({ error: err.response?.data || err.message });
    }finally{ setLoading(false); }
  };

  return (

       <div className="card" style={{ borderTop: "6px solid #f97316" }}>
       <div className="title">
          <i className="fa-solid fa-bell"></i> Personalized Alerts
      </div>
    
      <div className="form-row">
        <label>User ID</label>
        <input type="number" name="user_id" value={form.user_id} onChange={handleChange}/>
      </div>
      <div className="form-row">
        <label>Age</label>
        <input type="number" name="age" value={form.age} onChange={handleChange}/>
      </div>
      <div className="form-row">
        <label>AQI</label>
        <input type="number" name="aqi" value={form.aqi} onChange={handleChange}/>
      </div>
      <div className="form-row">
        <label>Health flag</label>
        <input type="text" name="health_flag" value={form.health_flag} onChange={handleChange}/>
      </div>
      <div style={{display:"flex", gap:8}}>
        <button onClick={submit} disabled={loading}>{loading ? "Loading..." : "Get Alert"}</button>
      </div>

      {resp && <div className="result">
        <strong>Response:</strong>
        <pre>{JSON.stringify(resp, null, 2)}</pre>
      </div>}
    </div>
    
  );
}
