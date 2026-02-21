import React, { useState } from "react";

function InstanceInput({ setInstances }) {
  const [values, setValues] = useState([0, 0, 0]);

  const handleChange = (i, val) => {
    let temp = [...values];
    temp[i] = parseInt(val) || 0;
    setValues(temp);
    setInstances(temp);
  };

  return (
    <div>
      <h3 className="matrix-title">Resource Instances (A B C)</h3>
      <div className="matrix-row">
        {values.map((v, i) => (
          <input
            key={i}
            type="number"
            onChange={(e) => handleChange(i, e.target.value)}
          />
        ))}
      </div>
    </div>
  );
}

export default InstanceInput;