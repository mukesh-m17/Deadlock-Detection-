import React from "react";

function ProcessInput({ setProcesses }) {
  return (
    <div className="matrix-title">
      <h3>Number of Processes</h3>
      <input
        type="number"
        min="1"
        max="10"
        onChange={(e) => setProcesses(parseInt(e.target.value))}
      />
    </div>
  );
}

export default ProcessInput;