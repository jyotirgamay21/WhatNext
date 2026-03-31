import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      
      {/* LEFT LOGO */}
      <div style={styles.left}>
        🚀 WhatNext
      </div>

      {/* MENU */}
      <div
        style={{
          ...styles.right,
          ...(menuOpen ? styles.mobileMenu : {}),
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
        <Link to="/performance">Performance</Link>
        <Link to="/job-trends">Job Trends</Link>
        <Link to="/contact">Contact</Link>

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

/* RESPONSIVE */
if (window.innerWidth < 768) {
  styles.menu.display = "block";
  styles.right.display = "none";
}

export default Navbar;