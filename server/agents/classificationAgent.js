export async function classificationAgent(ticket) {
  const text = ticket.toLowerCase();

  if (
    text.includes("payment") ||
    text.includes("money deducted") ||
    text.includes("refund")
  ) {
    return "Payment Issue";
  }

  if (
    text.includes("login") ||
    text.includes("otp")
  ) {
    return "Authentication Issue";
  }

  if (
    text.includes("bug") ||
    text.includes("app crash")
  ) {
    return "Technical Issue";
  }

  return "General Query";
}