import React, { useState, useEffect } from "react";

function ResourceInput({ resources, setInstances }) {

  const [values, setValues] = useState([]);

  useEffect(() => {
  const arr = new Array(resources).fill(0);
  setValues(arr);

  if (setInstances) {
    setInstances(arr);
  }

}, [resources, setInstances]);

  const handleChange = (index, value) => {
    const newValues = [...values];
    newValues[index] = parseInt(value) || 0;

    setValues(newValues);
    setInstances(newValues);
  };

  return (
    <div>

      <h3 className="section-title">
        Resource Instances
      </h3>

      <div className="matrix-row">

        {values.map((val, i) => (
          <div key={i}>

            <span className="resource-label">
              R{i}
            </span>

            <input
              type="number"
              value={val}
              onChange={(e) =>
                handleChange(i, e.target.value)
              }
            />

          </div>
        ))}

      </div>

    </div>
  );
}

export default ResourceInput;