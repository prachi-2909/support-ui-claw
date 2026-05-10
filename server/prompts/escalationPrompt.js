const escalationPrompt = (ticket) => `
Should this issue be escalated?

Return JSON only:
{
  "escalate": true/false,
  "team": ""
}

Ticket:
${ticket}
`;

export default escalationPrompt;