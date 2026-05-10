import React from "react";

export default function AgentLogs({ logs }) {
  if (!logs) return null;

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mt-6 mb-10">
      <h2 className="text-2xl font-bold mb-5">
        Agent Execution Logs
      </h2>

      <div className="space-y-3">
        {logs.map((log, index) => (
          <div
            key={index}
            className="bg-gray-100 border-l-4 border-black p-4 rounded-lg"
          >
            ✅ {log}
          </div>
        ))}
      </div>
    </div>
  );
}