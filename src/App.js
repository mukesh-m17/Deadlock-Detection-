import React, { useState } from "react";
import BankInput from "./components/BankInput";
import TransactionInput from "./components/TransactionInput";
import DeadlockDetector from "./components/DeadlockDetector";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [allocation, setAllocation] = useState([]);
  const [request, setRequest] = useState([]);
  const [available, setAvailable] = useState([]);
  const [result, setResult] = useState("");

  const handleDetect = () => {
    const res = DeadlockDetector(allocation, request, available);
    setResult(res);
  };

  return (
    <div className="container">
      <h1 className="main-title">
        Deadlock Detection-
        <span className="sub-title">
          Banking Transaction System
        </span>
      </h1>

      <TransactionInput title="Allocation" setMatrix={setAllocation} />
      <TransactionInput title="Request" setMatrix={setRequest} />
      <BankInput setAvailable={setAvailable} />

      <button onClick={handleDetect}>
        Detect Deadlock
      </button>

      <Result result={result} />
    </div>
  );
}

export default App;