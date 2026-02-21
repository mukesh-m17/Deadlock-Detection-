import React from "react";

function MaxMatrix({ title,processes, setMax }) {
  const handleChange = (p, r, value) => {
    setMax((prev) => {
      let temp = [...prev];
      temp[p] = temp[p] || [0, 0, 0];
      temp[p][r] = parseInt(value) || 0;
      return temp;
    });
  };

  return (
    <div>
      <h3 className="section-title">{title}</h3>
      <p className="matrix-subtitle">Process vs Resources</p>

      {[...Array(processes)].map((_, p) => (
        <div className="matrix-row" key={p}>
          <span className="transaction-label">P{p}</span>

          {[0, 1, 2].map((r) => (
            <input
              key={r}
              type="number"
              onChange={(e) =>
                handleChange(p, r, e.target.value)
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default MaxMatrix;