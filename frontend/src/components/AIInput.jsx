import React, { useState } from "react";

function AIInput() {
  const [input, setInput] = useState("");

  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder="Tell me your interests..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={styles.input}
      />

      <button style={styles.button}>Ask AI</button>
    </div>
  );
}

const styles = {
  container: {
    marginTop: "50px",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
  input: {
    padding: "12px",
    width: "300px",
    borderRadius: "8px",
    border: "none",
  },
  button: {
    padding: "12px 20px",
    background: "#38bdf8",
    border: "none",
    borderRadius: "8px",
  },
};

export default AIInput;