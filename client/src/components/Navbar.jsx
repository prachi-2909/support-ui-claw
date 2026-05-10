import React from "react";

export default function Navbar() {
  return (
    <div className="bg-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">
            Support UI Claw
          </h1>

          <p className="text-gray-300 text-sm mt-1">
            Autonomous AI Support Workflow Dashboard
          </p>
        </div>

        <div className="bg-green-500 px-4 py-2 rounded-full text-sm font-semibold">
          AI Agents Active
        </div>
      </div>
    </div>
  );
}