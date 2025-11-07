import React, { useState } from "react";
import axios from "axios";

export default function Outage(){
  const [form, setForm] = useState({ area:"Hyderabad", weather:"stormy", load:"high" });
  const [resp, setResp] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResp(null);
    try{
      const r = await axios.post("/api/outage/predict", form);
      setResp(r.data);
    }catch(err){
      setResp({ error: err.response?.data || err.message });
    }finally{ setLoading(false); }
  };

  return (
  <div className="card" style={{ borderTop: "6px solid #facc15" }}>
    <div className="title">
      <i className="fa-solid fa-bolt"></i> Outage Predictor
    </div>
      <div className="form-row"><label>Area</label><input value={form.area} onChange={e=>setForm({...form, area:e.target.value})} /></div>
      <div className="form-row"><label>Weather</label><input value={form.weather} onChange={e=>setForm({...form, weather:e.target.value})} /></div>
      <div className="form-row"><label>Load</label><input value={form.load} onChange={e=>setForm({...form, load:e.target.value})} /></div>
      <button onClick={submit} disabled={loading}>{loading? "Loading..." : "Predict ETA"}</button>
      {resp && <div className="result"><pre>{JSON.stringify(resp, null, 2)}</pre></div>}
    </div>
  );
}
