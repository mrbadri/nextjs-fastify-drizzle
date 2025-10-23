import type { Context } from "./context";
import { createError } from "./errors";

/**
 * Example authentication middleware
 * Check if user is authenticated
 */
export async function requireAuth(ctx: Context) {
  if (!ctx.session) {
    createError("UNAUTHORIZED", "Authentication required");
  }
  return ctx;
}

/**
 * Example role-based authorization middleware
 */
export async function requireRole(ctx: Context, _role: string) {
  if (!ctx.session) {
    createError("UNAUTHORIZED", "Authentication required");
  }
  // Add your role checking logic here
  // if (ctx.session.role !== _role) {
  //   createError("FORBIDDEN", `Role '${_role}' required`);
  // }
  return ctx;
}
