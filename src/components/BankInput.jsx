import React, { useState } from "react";

function BankInput({ setAvailable }) {
  const [values, setValues] = useState([0, 0, 0]);

  const handleChange = (index, value) => {
    const newValues = [...values];
    newValues[index] = parseInt(value) || 0;

    setValues(newValues);
    setAvailable(newValues);
  };

  return (
  <div>
    <h2 className="section-title">Available Accounts</h2>

    <div className="matrix-row">
      <span className="resource-label">A</span>
      <input
        type="number"
        value={values[0]}
        onChange={(e) => handleChange(0, e.target.value)}
      />

      <span className="resource-label">B</span>
      <input
        type="number"
        value={values[1]}
        onChange={(e) => handleChange(1, e.target.value)}
      />

      <span className="resource-label">C</span>
      <input
        type="number"
        value={values[2]}
        onChange={(e) => handleChange(2, e.target.value)}
      />
    </div>
  </div>
);
}

export default BankInput;