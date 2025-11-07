import React, { useState } from "react";
import axios from "axios";

export default function Routes(){
  const [form, setForm] = useState({ user_id:101, location:"Hyderabad", time_of_day:"morning" });
  const [resp, setResp] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResp(null);
    try{
      const q = `?user_id=${form.user_id}&location=${encodeURIComponent(form.location)}&time_of_day=${encodeURIComponent(form.time_of_day)}`;
      const r = await axios.get(`/api/routes/predict${q}`);
      setResp(r.data);
    }catch(err){
      setResp({ error: err.response?.data || err.message });
    }finally{ setLoading(false); }
  };

  return (
  <div className="card" style={{ borderTop: "6px solid #14b8a6" }}>
    <div className="title">
      <i className="fa-solid fa-road"></i> Smart Route Recommender
    </div>
      <div className="form-row"><label>Location</label><input value={form.location} onChange={e=>setForm({...form, location:e.target.value})} /></div>
      <div className="form-row"><label>Time of day</label>
        <select value={form.time_of_day} onChange={e=>setForm({...form, time_of_day:e.target.value})}>
          <option>morning</option><option>afternoon</option><option>evening</option><option>night</option>
        </select>
      </div>
      <button onClick={submit} disabled={loading}>{loading? "Loading..." : "Get Route"}</button>

      {resp && <div className="result"><pre>{JSON.stringify(resp, null, 2)}</pre></div>}
    </div>
  );
}
