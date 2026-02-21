import React from "react";

function Result({ result }) {
  // Prevent errors if result is null or undefined
  if (!result) {
    return (
      <div className="result-container">
        <div className="result">
          <p>No Result Yet</p>
        </div>
      </div>
    );
  }

  const isSafe = result.message === "Safe State";

  return (
    <div className="result-container">
      <div className={`result ${isSafe ? "safe" : "deadlock"}`}>
        <p>{result.message}</p>

        {/* Show safe sequence if safe */}
        {isSafe && result.safeSequence && (
          <p>
            <b>Safe Sequence:</b> {result.safeSequence.join(" → ")}
          </p>
        )}

        {/* Show deadlocked processes if deadlock */}
        {!isSafe && result.deadlock && result.deadlock.length > 0 && (
          <p>
            <b>Deadlocked Processes:</b> {result.deadlock.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}

export default Result;