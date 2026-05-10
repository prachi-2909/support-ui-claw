export async function priorityAgent(ticket) {
  const text = ticket.toLowerCase();

  if (
    text.includes("money deducted") ||
    text.includes("payment failed") ||
    text.includes("fraud") ||
    text.includes("urgent")
  ) {
    return "High";
  }

  if (
    text.includes("not working") ||
    text.includes("delay")
  ) {
    return "Medium";
  }

  return "Low";
}