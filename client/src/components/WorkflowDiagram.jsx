import React from "react";

export default function WorkflowDiagram() {
  const steps = [
    "Ticket Intake",
    "AI Classification",
    "Priority Detection",
    "Response Generation",
    "Escalation Engine",
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">
        Autonomous Workflow Pipeline
      </h2>

      <div className="flex flex-wrap gap-4 items-center">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            <div className="bg-black text-white px-5 py-3 rounded-xl shadow-md">
              {step}
            </div>

            {index !== steps.length - 1 && (
              <div className="text-2xl font-bold">
                →
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}