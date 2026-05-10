import React from "react";

export default function ResultCard({ result }) {
  if (!result) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-center">
        <p className="text-gray-500 text-lg">
          AI workflow results will appear here...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">
        AI Analysis Results
      </h2>

      <div className="space-y-5">
        <div className="border rounded-xl p-4">
          <h3 className="font-bold text-lg mb-2">
            Ticket Analysis
          </h3>

          <p>{result.analysis}</p>
        </div>

        <div className="border rounded-xl p-4">
          <h3 className="font-bold text-lg mb-2">
            Priority Level
          </h3>

          <p className="text-red-500 font-bold">
            {result.priority}
          </p>
        </div>

        <div className="border rounded-xl p-4">
          <h3 className="font-bold text-lg mb-2">
            AI Draft Response
          </h3>

          <p>{result.response}</p>
        </div>

        <div className="border rounded-xl p-4">
          <h3 className="font-bold text-lg mb-2">
            Escalation Status
          </h3>

          <p>{result.escalation}</p>
        </div>
      </div>
    </div>
  );
}