import { analyzerAgent } from "../agents/analyzerAgent.js";

import { classificationAgent } from "../agents/classificationAgent.js";

import { priorityAgent } from "../agents/priorityAgent.js";

import { responseAgent } from "../agents/responseAgent.js";

import { escalationAgent } from "../agents/escalationAgent.js";

export async function workflowOrchestrator(ticket) {
  const logs = [];

  logs.push("Ticket received");

  const analysis = await analyzerAgent(ticket);

  logs.push("Analyzer Agent completed");

  const category =
    await classificationAgent(ticket);

  logs.push("Classification Agent completed");

  const priority =
    await priorityAgent(ticket);

  logs.push("Priority Agent completed");

  const response =
    await responseAgent(ticket, category);

  logs.push("Response Agent completed");

  const escalation =
    await escalationAgent(
      priority,
      category
    );

  logs.push("Escalation Agent completed");

  return {
    analysis,
    category,
    priority,
    response,
    escalation,
    logs,
  };
}