const analyzerPrompt = (ticket) => `
You are a support ticket analyzer.

Classify issue into:
- Billing
- Login
- Technical
- Delivery

Return JSON only.

Ticket:
${ticket}
`;

export default analyzerPrompt;