export async function analyzerAgent(ticket) {
  const text = ticket.toLowerCase();

  let analysis =
    "Customer support request detected.";

  if (
    text.includes("payment") ||
    text.includes("money deducted")
  ) {
    analysis =
      "Customer is facing a payment or wallet-related issue.";
  }

  else if (
    text.includes("otp") ||
    text.includes("login")
  ) {
    analysis =
      "Customer is facing authentication/login difficulty.";
  }

  else if (
    text.includes("crash") ||
    text.includes("bug")
  ) {
    analysis =
      "Customer reported technical application instability.";
  }

  return analysis;
}