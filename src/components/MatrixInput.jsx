import React, { useState, useEffect } from "react";

function MatrixInput({ title, processes, resources, setMatrix }) {

  const [matrix, setLocalMatrix] = useState([]);

  useEffect(() => {

    const newMatrix = [];

    for (let i = 0; i < processes; i++) {
      newMatrix.push(new Array(resources).fill(""));
    }

    setLocalMatrix(newMatrix);
    setMatrix(newMatrix);

  }, [processes, resources, setMatrix]);

  const handleChange = (i, j, value) => {

    const newMatrix = [...matrix];
    newMatrix[i][j] = value;

    setLocalMatrix(newMatrix);
    setMatrix(newMatrix);
  };

  return (
    <div>

      <h3>{title}</h3>

      {matrix.map((row, i) => (

        <div key={i} className="matrix-row">

          <span>P{i}</span>

          {row.map((val, j) => (

            <input
              key={j}
              type="number"
              value={val}
              onChange={(e) =>
                handleChange(i, j, e.target.value)
              }
            />

          ))}

        </div>

      ))}

    </div>
  );
}

export default MatrixInput;