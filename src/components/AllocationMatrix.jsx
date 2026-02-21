import React from "react";

function AllocationMatrix({ title, processes, setAllocation }) {
  const handleChange = (p, r, value) => {
    setAllocation((prev) => {
      let temp = [...prev];
      temp[p] = temp[p] || Array(processes).fill(0); // handle variable resources
      temp[p][r] = parseInt(value) || 0;
      return temp;
    });
  };

  return (
    <div className="matrix-container">
      <h3 className="section-title">{title}</h3>
      <p className="matrix-subtitle">Process vs Resources</p>

      {[...Array(processes)].map((_, p) => (
        <div className="matrix-row" key={p}>
          <span className="transaction-label">P{p}</span>

          {/* Adjust input boxes dynamically based on processes/resources */}
          {[...Array(3)].map((_, r) => (  // Replace 3 with resources if dynamic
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

export default AllocationMatrix;