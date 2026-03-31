import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CareerTest() {
  const [interest, setInterest] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    let career = "";
    let skills = "";

    // 🔥 SMART LOGIC
    if (interest.toLowerCase().includes("ai")) {
      career = "AI Engineer";
      skills = "Python, Machine Learning, Deep Learning";
    } else if (interest.toLowerCase().includes("coding")) {
      career = "Software Developer";
      skills = "DSA, JavaScript, React";
    } else if (interest.toLowerCase().includes("business")) {
      career = "Business Analyst";
      skills = "Excel, SQL, Communication";
    } else {
      career = "Data Scientist";
      skills = "Python, SQL, Data Analysis";
    }

    navigate("/result", {
      state: { interest, career, skills },
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Career Test</h2>

      <input
        type="text"
        placeholder="Enter your interest (AI, Coding, Business...)"
        onChange={(e) => setInterest(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>Get Result</button>
    </div>
  );
}

export default CareerTest;