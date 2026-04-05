import React from "react";

function Graph({ growth, salary }) {

  // 🔥 Agar data aaya hai → Job Trends graph dikhao
  if (growth && salary) {

    const generatePoints = (data) => {
      const max = Math.max(...data);
      const step = 150 / (data.length - 1);

      return data
        .map((val, i) => {
          const x = 10 + i * step;
          const y = 110 - (val / max) * 90;
          return `${x},${y}`;
        })
        .join(" ");
    };

    return (
      <div style={styles.trendContainer}>
        
        <svg width="220" height="130">
          {/* Jobs Line */}
          <polyline
            points={generatePoints(growth)}
            style={styles.jobsLine}
          />

          {/* Salary Line */}
          <polyline
            points={generatePoints(salary)}
            style={styles.salaryLine}
          />
        </svg>

        {/* Legend */}
        <div style={styles.legend}>
          <span style={{ color: "#22c55e" }}>● Jobs Growth</span>
          <span style={{ color: "#38bdf8" }}>● Salary Trend</span>
        </div>

      </div>
    );
  }

  // 🔥 Default = tera original HOME PAGE graph (unchanged)
  return (
    <div style={styles.container}>

      {/* LEFT GRAPH */}
      <div style={styles.graphWrapper}>
        
        <span style={styles.yLabel}>Without Guidance</span>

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
        
        <span style={styles.yLabel}>WhatNext (Guidance)</span>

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

  lineLeft: {
    fill: "none",
    stroke: "#38bdf8",
    strokeWidth: "3",
    filter: "drop-shadow(0 0 6px #38bdf8)",
  },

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

  yLabel: {
    writingMode: "vertical-rl",
    transform: "rotate(180deg)",
    fontSize: "13px",
    color: "#94a3b8",
  },

  xLabel: {
    marginTop: "8px",
    fontSize: "13px",
    color: "#94a3b8",
  },

  /* 🔥 NEW STYLES (Job Trends) */
  trendContainer: {
    marginTop: "20px",
  },

  jobsLine: {
    fill: "none",
    stroke: "#22c55e",
    strokeWidth: "3",
  },

  salaryLine: {
    fill: "none",
    stroke: "#38bdf8",
    strokeWidth: "3",
  },

  legend: {
    marginTop: "10px",
    display: "flex",
    gap: "20px",
    fontSize: "14px",
  },
};

export default Graph;