import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

function Performance() {
  // 🔥 REALISTIC DATA
  const performanceData = [
    { name: "Week 1", score: 45, consistency: 30 },
    { name: "Week 2", score: 60, consistency: 50 },
    { name: "Week 3", score: 70, consistency: 65 },
    { name: "Week 4", score: 85, consistency: 75 },
    { name: "Week 5", score: 92, consistency: 85 },
  ];

  const skills = [
    { name: "DSA", level: 70 },
    { name: "React", level: 60 },
    { name: "System Design", level: 40 },
    { name: "Python", level: 85 },
  ];

  return (
    <div style={styles.container}>
      
      {/* 🔥 HEADER */}
      <h1 style={styles.heading}>📊 Performance Dashboard</h1>

      {/* 🟢 TOP STATS */}
      <div style={styles.topCards}>
        <div style={styles.statCard}>
          <h3>🏆 Overall Score</h3>
          <p style={styles.green}>92%</p>
        </div>

        <div style={styles.statCard}>
          <h3>🔥 Consistency</h3>
          <p style={styles.blue}>85%</p>
        </div>

        <div style={styles.statCard}>
          <h3>📈 Growth Rate</h3>
          <p style={styles.purple}>+35%</p>
        </div>
      </div>

      {/* 📈 GRAPH */}
      <div style={styles.graphBox}>
        <h3 style={styles.graphTitle}>📊 Weekly Performance Analysis</h3>

        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={performanceData}>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" />

            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />

            <Tooltip
              contentStyle={{
                background: "#020617",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />

            <Legend />

            {/* 🔵 Score */}
            <Line
              type="monotone"
              dataKey="score"
              stroke="#38bdf8"
              strokeWidth={3}
              dot={{ r: 4 }}
            />

            {/* 🟣 Consistency */}
            <Line
              type="monotone"
              dataKey="consistency"
              stroke="#a78bfa"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 🧠 SKILLS */}
      <div style={styles.section}>
        <h2>🧠 Skill Strength</h2>

        <div style={styles.skillsGrid}>
          {skills.map((skill, i) => (
            <div key={i} style={styles.skillCard}>
              <h3>{skill.name}</h3>

              {/* PROGRESS BAR */}
              <div style={styles.bar}>
                <div
                  style={{
                    ...styles.fill,
                    width: `${skill.level}%`,
                  }}
                ></div>
              </div>

              <p>{skill.level}%</p>
            </div>
          ))}
        </div>
      </div>

      {/* 🤖 AI INSIGHT */}
      <div style={styles.aiBox}>
        <h2>🤖 AI Insight</h2>
        <p>
          You're improving consistently 🚀  
          Focus on <b>System Design</b> & <b>DSA</b> to unlock high-paying roles 💰
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "linear-gradient(to bottom, #020617, #0f172a)",
    color: "white",
    minHeight: "100vh",
  },

  heading: {
    textAlign: "center",
    marginBottom: "40px",
    fontSize: "32px",
  },

  /* 🔥 TOP CARDS */
  topCards: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "40px",
  },

  statCard: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "12px",
    minWidth: "180px",
    textAlign: "center",
    border: "1px solid rgba(255,255,255,0.1)",
  },

  green: { color: "#22c55e", fontSize: "26px" },
  blue: { color: "#38bdf8", fontSize: "26px" },
  purple: { color: "#a78bfa", fontSize: "26px" },

  /* 📊 GRAPH */
  graphBox: {
    background: "linear-gradient(145deg, #020617, #0f172a)",
    padding: "25px",
    borderRadius: "15px",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 0 25px rgba(0,0,0,0.6)",
    marginBottom: "50px",
  },

  graphTitle: {
    marginBottom: "20px",
  },

  /* 🧠 SKILLS */
  section: {
    marginBottom: "50px",
  },

  skillsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px",
  },

  skillCard: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.1)",
  },

  bar: {
    height: "8px",
    background: "#1e293b",
    borderRadius: "10px",
    marginTop: "10px",
    overflow: "hidden",
  },

  fill: {
    height: "100%",
    background: "linear-gradient(to right, #38bdf8, #22c55e)",
  },

  /* 🤖 AI */
  aiBox: {
    background: "#020617",
    padding: "25px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.1)",
  },
};

export default Performance;