import type { IncomingHttpHeaders } from "node:http";

export async function createContext(req: IncomingHttpHeaders) {
  // Extract authorization if needed
  // const authHeader = req.authorization;

  // No auth configured yet
  return {
    session: null,
    headers: req,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
