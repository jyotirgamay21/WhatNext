import React from "react";
import { useLocation } from "react-router-dom";

function Result() {
  const location = useLocation();
  const { interest, career, skills } = location.state || {};

  return (
    <div style={styles.container}>
      <h1>Your AI Career Result 🎯</h1>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Interest</h3>
          <p>{interest}</p>
        </div>

        <div style={styles.card}>
          <h3>Best Career</h3>
          <p>{career}</p>
        </div>

        <div style={styles.card}>
          <h3>Skills Needed</h3>
          <p>{skills}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#020617",
    color: "white",
    minHeight: "100vh",
    textAlign: "center",
    padding: "40px",
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "40px",
    flexWrap: "wrap",
  },
  card: {
    background: "#0f172a",
    padding: "25px",
    borderRadius: "12px",
    width: "250px",
  },
};

export default Result;