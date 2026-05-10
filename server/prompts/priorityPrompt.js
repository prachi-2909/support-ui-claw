const priorityPrompt = (ticket) => `
Determine ticket priority:
- Low
- Medium
- High

Return JSON only.

Ticket:
${ticket}
`;

export default priorityPrompt;