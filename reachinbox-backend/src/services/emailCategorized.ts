// Simple rule-based classifier for MVP. Replace with LLM integration for better results.
export async function categorizeEmail(
  subject = "",
  body = ""
): Promise<string> {
  const text = (subject + " " + body).toLowerCase();

  if (/out\s+of\s+office|on\s+leave|away\s+from\s+office/.test(text))
    return "Out of Office";
  if (
    /schedule|meeting|call|zoom|google meet|calendly|cal.com|book(ed)?\b/.test(
      text
    )
  )
    return "Meeting Booked";
  if (/interested|keen|would like|love to|count me in|i am in\b/.test(text))
    return "Interested";
  if (/unsubscribe|spam|sale|free\s+trial|click\s+here/.test(text))
    return "Spam";
  return "Not Interested";
}
