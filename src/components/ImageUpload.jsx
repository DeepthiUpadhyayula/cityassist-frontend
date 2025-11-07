import React, { useState } from "react";
import axios from "axios";

export default function ImageUpload(){
  const [file, setFile] = useState(null);
  const [resp, setResp] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if(!file) return alert("Choose an image first");
    setLoading(true); setResp(null);
    const formData = new FormData();
    formData.append("image", file);
    try{
      const r = await axios.post("/api/image/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setResp(r.data);
    }catch(err){
      setResp({ error: err.response?.data || err.message });
    }finally{ setLoading(false); }
  };

 return (
  <div className="card" style={{ borderTop: "6px solid #3b82f6" }}>
    <div className="title">
      <i className="fa-solid fa-camera"></i> Report an Issue
    </div>
      <div className="form-row">
        <input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} />
      </div>
      <button onClick={submit} disabled={loading}>{loading ? "Classifying..." : "Upload & Classify"}</button>

      {resp && <div className="result"><pre>{JSON.stringify(resp, null, 2)}</pre></div>}
    </div>
  );
}
