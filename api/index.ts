import type { IncomingMessage, ServerResponse } from "node:http";
import app from "../dist/app.js";
import { connectToDatabase } from "../dist/config/db.js";

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  await connectToDatabase();
  app(req as Parameters<typeof app>[0], res as Parameters<typeof app>[1]);
}
