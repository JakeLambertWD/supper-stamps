import type { z } from "zod";

/**
 * Returns undefined unless the body is JSON that fits the schema. Insisting on the JSON content type
 * makes browsers block other websites from sending these requests.
 */
export async function readJsonBody<Schema extends z.ZodType>(
  request: Request,
  schema: Schema,
): Promise<z.infer<Schema> | undefined> {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return undefined;

  const body = await request.json().catch(() => undefined);

  return schema.safeParse(body).data;
}
