import React, { useState } from "react";

import Navbar from "./components/Navbar";
import WorkflowDiagram from "./components/WorkflowDiagram";
import TicketForm from "./components/TicketForm";
import ResultCard from "./components/ResultCard";
import AgentLogs from "./components/AgentLogs";

export default function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">
        <WorkflowDiagram />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <TicketForm setResult={setResult} />

          <ResultCard result={result} />
        </div>

        <AgentLogs logs={result?.logs} />
      </div>
    </div>
  );
}