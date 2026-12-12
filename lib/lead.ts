/**
 * Sends a lead to NEXT_PUBLIC_LEAD_ENDPOINT when it is set.
 * When it is not set this is a DEMO: nothing is stored or sent.
 */
export async function submitLead(email: string): Promise<void> {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
  if (!endpoint) return;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new Error(`Lead endpoint returned ${res.status}`);
}
