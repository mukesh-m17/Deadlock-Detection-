import React, { useState } from "react";
import ResourceInput from "./components/ResourceInput";
import MatrixInput from "./components/MatrixInput";
import DeadlockDetector from "./components/DeadlockDetector";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [processes, setProcesses] = useState("");
  const [resources, setResources] = useState("");
  const [instances, setInstances] = useState([]);
  const [allocation, setAllocation] = useState([]);
  const [max, setMax] = useState([]);
  const [result, setResult] = useState(null);

  const handleDetect = () => {
    const res = DeadlockDetector(allocation, max, instances);
    setResult(res);
  };

  return (
    <div className="container">
      <h1>Deadlock Detection - Banking System</h1>

      {/* User input for processes and resources */}
      <div className="input-row">
        <div>
          <label className="input-label">Enter Processes:</label>
          <input
            type="number"
            value={processes}
            onChange={(e) => setProcesses(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="input-label">Enter Resources:</label>
          <input
            type="number"
            value={resources}
            onChange={(e) => setResources(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Show matrices and detection button only if valid input */}
      {processes > 0 && resources > 0 && (
        <div className="matrices-wrapper">
          {/* Resource Instances */}
          <ResourceInput resources={resources} setInstances={setInstances} />

          {/* Allocation Matrix */}
          <MatrixInput
            title="Allocation Matrix"
            processes={processes}
            resources={resources}
            setMatrix={setAllocation}
          />

          {/* Max Matrix */}
          <MatrixInput
            title="Max Matrix"
            processes={processes}
            resources={resources}
            setMatrix={setMax}
          />

          {/* Detect Button */}
          <button onClick={handleDetect}>Detect Deadlock</button>

          {/* Result */}
          <Result result={result} />
        </div>
      )}
    </div>
  );
}

export default App;