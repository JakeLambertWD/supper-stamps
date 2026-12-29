/** Throws an Error with a message that can be shown to the user. */
export async function postJson<Result>(url: string, body: unknown): Promise<Result> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => {
    throw new Error("The app couldn’t be reached. Check that it’s still running, then try again.");
  });

  const result = await response.json().catch(() => null);
  if (!response.ok) throw new Error(result?.error ?? "Something went wrong. Please try again.");

  return result;
}
