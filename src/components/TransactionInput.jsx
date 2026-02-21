import React, { useState, useEffect } from "react";

function TransactionInput({ title, setMatrix }) {
  const rows = 3;
  const cols = 3;

  const [matrix, setLocalMatrix] = useState(
    Array(rows).fill(0).map(() => Array(cols).fill(0))
  );

  const handleChange = (i, j, value) => {
    const newMatrix = matrix.map(row => [...row]);
    newMatrix[i][j] = parseInt(value) || 0;
    
    setLocalMatrix(newMatrix);
    setMatrix(newMatrix);
  };

  return (
    <div>
     <h2 className="section-title">{title}</h2>
      {matrix.map((row, i) => (
        <div key={i} className="matrix-row">
  <span className="transaction-label">T{i}</span>

  {row.map((val, j) => (
    <input
      key={j}
      type="number"
      value={val}
      onChange={(e) => handleChange(i, j, e.target.value)}
    />
  ))}
</div>
      ))}
    </div>
  );
}

export default TransactionInput;