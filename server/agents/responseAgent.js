export async function responseAgent(
  ticket,
  category
) {
  if (category === "Payment Issue") {
    return `
    We understand your payment concern.

    Our payment operations team has been notified and your transaction is being reviewed.

    Resolution is expected shortly.
    `;
  }

  if (category === "Authentication Issue") {
    return `
    We detected a login/authentication issue.

    Please retry after some time while our support team investigates the problem.
    `;
  }

  if (category === "Technical Issue") {
    return `
    We are sorry for the inconvenience.

    Our engineering team is currently reviewing the technical issue reported.
    `;
  }

  return `
  Thank you for contacting support.

  Our support team is reviewing your request.
  `;
}