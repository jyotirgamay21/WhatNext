import React, { useState } from "react";
import jobTrends from "../data/jobTrendsData";
import TrendGraph from "../components/TrendGraph";

function JobTrends() {
  const [selectedJob, setSelectedJob] = useState(null);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🚀 Trending Tech Jobs</h1>

      {/* 🔥 CARDS */}
      <div style={styles.grid}>
        {Object.keys(jobTrends).map((job) => (
          <div
            key={job}
            style={styles.card}
            onClick={() => setSelectedJob(job)}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h3 style={styles.cardTitle}>{job}</h3>

            <p style={styles.cardSub}>
              High demand role 🚀
            </p>

            <div style={styles.cardFooter}>
              <span>Explore →</span>
            </div>
          </div>
        ))}
      </div>

      {/* 📊 DETAILS */}
      {selectedJob && (
        <div style={styles.details}>
          <h2>{selectedJob}</h2>

          {/* ✅ CORRECT GRAPH */}
          <TrendGraph data={jobTrends[selectedJob]} />

          <div style={styles.stats}>
            <p>🔥 Jobs: {jobTrends[selectedJob].jobs}</p>
            <p>💰 Salary: {jobTrends[selectedJob].salary}</p>
          </div>

          <p style={styles.future}>
            📈 {jobTrends[selectedJob].future}
          </p>

          <div>
            {jobTrends[selectedJob].skills.map((skill, i) => (
              <span key={i} style={styles.skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    color: "white",
  },

  heading: {
    fontSize: "34px",
    marginBottom: "25px",
    textAlign: "center",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "#0f172a",
    padding: "25px",
    borderRadius: "15px",
    cursor: "pointer",
    transition: "0.3s",
    border: "1px solid rgba(255,255,255,0.1)",
  },

  cardTitle: {
    fontSize: "20px",
    fontWeight: "bold",
  },

  cardSub: {
    color: "#94a3b8",
    marginTop: "10px",
  },

  cardFooter: {
    marginTop: "15px",
    color: "#38bdf8",
  },

  details: {
    marginTop: "40px",
    padding: "25px",
    background: "#020617",
    borderRadius: "15px",
  },

  stats: {
    marginTop: "15px",
    display: "flex",
    gap: "20px",
  },

  future: {
    marginTop: "15px",
    color: "#94a3b8",
  },

  skill: {
    marginRight: "10px",
    marginTop: "10px",
    background: "#38bdf8",
    padding: "6px 12px",
    borderRadius: "6px",
    display: "inline-block",
  },
};

export default JobTrends;