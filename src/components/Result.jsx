import React from "react";

function Result({ result }) {
  const isDeadlock = result.includes("Deadlock");

  return (
    <div className="result-container">
  <div className={`result ${result.includes("Deadlock") ? "deadlock" : "safe"}`}>
    {result}
  </div>
</div>
  );
}

export default Result;