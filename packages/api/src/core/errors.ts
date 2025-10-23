/**
 * Error handling utilities
 */

import { ORPCError } from "@orpc/server";

export function createError(
  code: string,
  message: string,
  data?: unknown
): never {
  throw new ORPCError({ code, message, data } as any);
}

export { ORPCError };
