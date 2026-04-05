import AIInput from "../components/AIInput";
import React from "react";
import { useNavigate } from "react-router-dom";
import Graph from "../components/Graph";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>

      {/* HERO SECTION */}
      <div style={styles.hero}>
        <h1 style={styles.title}>
          Welcome to <span style={styles.highlight}>WhatNext</span>
        </h1>

        <p style={styles.subtitle}>
          Discover your perfect career path using AI-powered insights 🚀
        </p>

        <div style={styles.buttonGroup}>
          <button style={styles.primaryBtn} onClick={() => navigate("/test")}>
            Start Career Test
          </button>

          <button style={styles.secondaryBtn}>
            Explore Careers
          </button>
        </div>
      </div>

      {/* AI INPUT */}
      <AIInput />

      {/* GRAPH SECTION */}
      <Graph />

      {/* FEATURES */}
      <div style={styles.section}>
        <h2>Why WhatNext?</h2>

        <div style={styles.cards}>
          <div style={styles.card}>🤖 AI Recommendations</div>
          <div style={styles.card}>📊 Performance Tracking</div>
          <div style={styles.card}>📈 Job Trends Analysis</div>
          <div style={styles.card}>🎯 Skill Gap Detection</div>
        </div>
      </div>

      {/* 🔥 CONTACT SECTION */}
      <div style={styles.contact}>
        <h2>📩 Contact Us</h2>

        <p style={styles.email}>
          Email: <span>whatnext@gmail.com</span>
        </p>

        <p style={styles.desc}>
          For any queries, suggestions or collaboration, feel free to reach out.
        </p>
      </div>

      {/* 🔻 FOOTER */}
      <div style={styles.footer}>
        © 2026 WhatNext. All rights reserved.
      </div>

    </div>
  );
}

const styles = {
  container: {
    background: "linear-gradient(to bottom, #020617, #0f172a)",
    color: "white",
    minHeight: "100vh",
    padding: "40px",
  },

  hero: {
    textAlign: "center",
    marginTop: "100px",
  },

  title: {
    fontSize: "48px",
    fontWeight: "bold",
  },

  highlight: {
    color: "#38bdf8",
  },

  subtitle: {
    marginTop: "15px",
    color: "#94a3b8",
    fontSize: "18px",
  },

  buttonGroup: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },

  primaryBtn: {
    padding: "12px 25px",
    background: "#38bdf8",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  secondaryBtn: {
    padding: "12px 25px",
    background: "transparent",
    border: "1px solid #38bdf8",
    color: "#38bdf8",
    borderRadius: "8px",
    cursor: "pointer",
  },

  section: {
    marginTop: "120px",
    textAlign: "center",
  },

  cards: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    marginTop: "40px",
    flexWrap: "wrap",
  },

  card: {
    background: "rgba(255,255,255,0.05)",
    padding: "25px",
    borderRadius: "12px",
    minWidth: "180px",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.1)",
  },

  /* 🔥 CONTACT */
  contact: {
    marginTop: "120px",
    padding: "40px",
    background: "#020617",
    textAlign: "center",
    borderTop: "1px solid rgba(255,255,255,0.1)",
  },

  email: {
    marginTop: "10px",
    fontSize: "16px",
    color: "#38bdf8",
  },

  desc: {
    marginTop: "10px",
    color: "#94a3b8",
    fontSize: "14px",
  },

  /* 🔻 FOOTER */
  footer: {
    textAlign: "center",
    padding: "15px",
    fontSize: "12px",
    color: "#94a3b8",
    background: "#020617",
  },
};

export default Home;