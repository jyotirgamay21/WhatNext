import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      
      {/* LOGO */}
      <div style={styles.left}>🚀 WhatNext</div>

      {/* MENU */}
      <div
        style={{
          ...styles.right,
          ...(menuOpen ? styles.mobileMenu : {}),
        }}
      >
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/register" style={styles.link}>Register</Link>
        <Link to="/performance" style={styles.link}>Performance</Link>
        <Link to="/job-trends" style={styles.link}>Job Trends</Link>
      

        <Link to="/login">
          <button style={styles.loginBtn}>Login</button>
        </Link>
      </div>

      {/* HAMBURGER */}
      <div style={styles.menu} onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#020617",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  left: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  right: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  link: {
    textDecoration: "none",
    color: "white",
    fontSize: "15px",
  },
  menu: {
    display: "none",
    fontSize: "25px",
    cursor: "pointer",
  },
  loginBtn: {
    padding: "8px 16px",
    background: "#38bdf8",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  /* MOBILE MENU */
  mobileMenu: {
    position: "absolute",
    top: "60px",
    right: "20px",
    background: "#020617",
    flexDirection: "column",
    padding: "20px",
    borderRadius: "10px",
  },
};

export default Navbar;