
import React from "react";

function Counter() {
  return (
    <div style={styles.container}>
      <h2 style={styles.number}>0</h2>
      <button style={styles.button}>Increase</button>
    </div>
  );
}

const styles = {
  container: {
    width: "200px",
    padding: "20px",
    textAlign: "center",
    border: "2px solid #ddd",
    borderRadius: "10px",
    margin: "20px auto",
    fontFamily: "Arial"
  },
  number: {
    fontSize: "32px",
    marginBottom: "15px"
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer"
  }
};

export default Counter;
 