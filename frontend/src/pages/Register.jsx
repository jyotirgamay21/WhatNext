import React from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate(); // ✅ ANDAR hona chahiye

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>Create Account</h2>

        <input placeholder="Full Name" style={styles.input} />
        <input placeholder="Year of Study" style={styles.input} />
        <input placeholder="Branch" style={styles.input} />

        {/* 🔥 SKILLS BUTTON */}
        <button
          style={styles.skillBtn}
          onClick={() => navigate("/skills")}
        >
          🎯 Select Skills
        </button>

        <input placeholder="Email (Gmail)" style={styles.input} />
        <input type="password" placeholder="Create Password" style={styles.input} />
        <input type="password" placeholder="Confirm Password" style={styles.input} />

        <button style={styles.button}>Register</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#020617",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    background: "#0f172a",
    padding: "40px",
    borderRadius: "12px",
    width: "320px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    boxShadow: "0 0 20px rgba(0,0,0,0.5)",
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    outline: "none",
  },

  /* 🔥 NEW BUTTON STYLE */
  skillBtn: {
    padding: "10px",
    background: "transparent",
    border: "1px solid #38bdf8",
    color: "#38bdf8",
    borderRadius: "6px",
    cursor: "pointer",
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    background: "#38bdf8",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default Register;