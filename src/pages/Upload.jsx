import React, { useState } from "react";
import axios from "axios";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const email = localStorage.getItem("userEmail");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a report file!");

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("email", email);

    try {
      const res = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage("✅ Report uploaded successfully! Go to Dashboard to analyze.");
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload">
      <h2>Upload Your Health Report</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept=".pdf,.jpg,.png,.jpeg" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
