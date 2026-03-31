import React from "react";

function Graph() {
  return (
    <div style={styles.container}>

      {/* LEFT GRAPH */}
      <div style={styles.graphWrapper}>
        
        {/* Y AXIS */}
        <span style={styles.yLabel}>Without Guidance</span>

        {/* GRAPH + X LABEL */}
        <div style={styles.graphContent}>
          <div style={styles.graphBox}>
            <svg width="100%" height="100%">
              <polyline
                points="10,110 40,100 70,95 100,90 130,88 160,85"
                style={styles.lineLeft}
              />
            </svg>
          </div>

          <span style={styles.xLabel}>Hardwork</span>
        </div>

      </div>

      {/* ARROW */}
      <div style={styles.arrow}>➡️</div>

      {/* RIGHT GRAPH */}
      <div style={styles.graphWrapper}>
        
        {/* Y AXIS */}
        <span style={styles.yLabel}>WhatNext (Guidance)</span>

        {/* GRAPH + X LABEL */}
        <div style={styles.graphContent}>
          <div style={styles.graphBox}>
            <svg width="100%" height="100%">
              <polyline
                points="10,110 40,80 70,60 100,40 130,20 160,10"
                style={styles.lineRight}
              />
            </svg>
          </div>

          <span style={styles.xLabel}>Hardwork</span>
        </div>

      </div>

    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "50px",
    marginTop: "80px",
    flexWrap: "wrap",
  },

  graphWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "white",
  },

  graphContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  graphBox: {
    width: "220px",
    height: "130px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "#0f172a",
    borderRadius: "10px",
    overflow: "hidden",
  },

  /* LEFT GRAPH LINE */
  lineLeft: {
    fill: "none",
    stroke: "#38bdf8",
    strokeWidth: "3",
    filter: "drop-shadow(0 0 6px #38bdf8)",
  },

  /* RIGHT GRAPH LINE */
  lineRight: {
    fill: "none",
    stroke: "#22c55e",
    strokeWidth: "3",
    filter: "drop-shadow(0 0 8px #22c55e)",
  },

  arrow: {
    fontSize: "35px",
    color: "#38bdf8",
  },

  /* Y AXIS LABEL (LEFT SIDE) */
  yLabel: {
    writingMode: "vertical-rl",
    transform: "rotate(180deg)",
    fontSize: "13px",
    color: "#94a3b8",
  },

  /* X AXIS LABEL */
  xLabel: {
    marginTop: "8px",
    fontSize: "13px",
    color: "#94a3b8",
  },
};

export default Graph;