import React, { useState } from "react";

const techSkills = [
  "Java", "Python", "C++", "JavaScript", "React",
  "Node.js", "MongoDB", "SQL", "HTML", "CSS",
  "Machine Learning", "Data Science", "Artificial Intelligence",
  "Cloud Computing", "AWS", "Docker", "Kubernetes",
  "Git", "System Design", "Data Structures",
  "Flutter", "Android Development", "iOS Development",
  "Cybersecurity", "Blockchain", "DevOps",
  "Testing", "REST API", "GraphQL", "Linux",
  "TypeScript", "Next.js", "Firebase", "Redis"
];

const softSkills = [
  "Communication", "Leadership", "Teamwork",
  "Problem Solving", "Time Management",
  "Creativity", "Adaptability", "Critical Thinking",
  "Work Ethic", "Decision Making"
];

function Skills() {
  const [selected, setSelected] = useState([]);

  const toggleSkill = (skill) => {
    setSelected((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🎯 Select Your Skills</h1>

      {/* 💻 TECH SKILLS */}
      <h2 style={styles.subHeading}>💻 Technical Skills</h2>
      <div style={styles.grid}>
        {techSkills.map((skill) => (
          <div
            key={skill}
            onClick={() => toggleSkill(skill)}
            style={{
              ...styles.card,
              background: selected.includes(skill)
                ? "#38bdf8"
                : "#0f172a",
            }}
          >
            {skill}
          </div>
        ))}
      </div>

      {/* 🧠 SOFT SKILLS */}
      <h2 style={styles.subHeading}>🧠 Soft Skills</h2>
      <div style={styles.grid}>
        {softSkills.map((skill) => (
          <div
            key={skill}
            onClick={() => toggleSkill(skill)}
            style={{
              ...styles.card,
              background: selected.includes(skill)
                ? "#22c55e"
                : "#0f172a",
            }}
          >
            {skill}
          </div>
        ))}
      </div>

      {/* 🔥 SELECTED SKILLS */}
      <div style={styles.selectedBox}>
        <h3>✅ Selected Skills:</h3>
        <p style={styles.selectedText}>
          {selected.length > 0 ? selected.join(", ") : "None selected"}
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "#020617",
    minHeight: "100vh",
    color: "white",
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "28px",
  },

  subHeading: {
    marginTop: "30px",
    marginBottom: "10px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "15px",
  },

  card: {
    padding: "12px",
    borderRadius: "10px",
    textAlign: "center",
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.1)",
    transition: "0.3s",
  },

  selectedBox: {
    marginTop: "40px",
    padding: "20px",
    background: "#0f172a",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.1)",
  },

  selectedText: {
    marginTop: "10px",
    color: "#94a3b8",
  },
};

export default Skills;