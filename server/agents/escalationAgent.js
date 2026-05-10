export async function escalationAgent(priority, category) {
  if (priority === "High") {
    return `Escalated to ${category} Specialist Team`;
  }

  return "No escalation required";
}