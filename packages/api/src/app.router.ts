import { publicProcedure } from "./core/procedures";
import { userRouter } from "./modules/user";
import type { RouterClient } from "@orpc/server";

/**
 * Application Router
 * Combines all module routers
 */
export const appRouter = {
  // Health check endpoint
  healthCheck: publicProcedure.handler(() => {
    return "OK";
  }),

  // User module routes
  user: userRouter,
};

export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
