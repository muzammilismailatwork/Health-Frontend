import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [reports, setReports] = useState([]);
  const [loadingIds, setLoadingIds] = useState([]);
  const email = localStorage.getItem("userEmail");

  const fetchReports = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/reports/${email}`);
      setReports(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [email]);

  const analyzeReport = async (id) => {
  try {
    const res = await axios.post(`http://localhost:5000/api/ai/analyze/${id}`);
    alert("Analysis complete!");
  } catch(err) {
    console.error(err);
  }
};

  return (
    <div className="dashboard">
      <h2>Welcome, {localStorage.getItem("userName")}</h2>

      {reports.length === 0 ? (
        <p>No reports uploaded yet.</p>
      ) : (
        <div className="report-list">
          {reports.map((r) => (
            <div key={r._id} className="report-card">
              <h4>{r.name}</h4>
              <p><strong>Date:</strong> {r.date}</p>
              <a href={r.url} target="_blank" rel="noreferrer">📄 View Report</a>

              {r.status === "Uploaded" ? (
                <button
                  onClick={() => analyzeReport(r._id)}
                  disabled={loadingIds.includes(r._id)}
                >
                  {loadingIds.includes(r._id) ? "Analyzing..." : "Analyze with AI"}
                </button>
              ) : (
                <p><strong>AI Summary:</strong> {r.summary}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
