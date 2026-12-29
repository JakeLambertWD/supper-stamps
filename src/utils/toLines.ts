/** Splits text into its lines, without blank ones or the bullets and numbers of a pasted list. */
export function toLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim().replace(/^([-*•–]|\d+[.)])\s+/, ""))
    .filter((line) => line !== "");
}
