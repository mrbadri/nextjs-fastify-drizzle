import "dotenv/config";
import Fastify from "fastify";
import fastifyCors from "@fastify/cors";

import { OpenAPIHandler } from "@orpc/openapi/node";
import { OpenAPIReferencePlugin } from "@orpc/openapi/plugins";
import { ZodToJsonSchemaConverter } from "@orpc/zod/zod4";
import { RPCHandler } from "@orpc/server/node";
import { CORSPlugin } from "@orpc/server/plugins";
import { onError } from "@orpc/server";
import { appRouter, createContext } from "@my-better-t-app/api";
import { createServer } from "node:http";

const baseCorsConfig = {
  origin: process.env.CORS_ORIGIN || "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  credentials: true,
  maxAge: 86400,
};

const rpcHandler = new RPCHandler(appRouter, {
  plugins: [
    new CORSPlugin({
      origin: process.env.CORS_ORIGIN || "*",
      credentials: true,
      allowHeaders: ["Content-Type", "Authorization"],
    }),
  ],
  interceptors: [
    onError((error) => {
      console.error(error);
    }),
  ],
});

const openAPIHandler = new OpenAPIHandler(appRouter, {
  plugins: [
    new OpenAPIReferencePlugin({
      schemaConverters: [new ZodToJsonSchemaConverter()],
    }),
  ],
  interceptors: [
    onError((error) => {
      console.error(error);
    }),
  ],
});

const fastify = Fastify({
  logger: true,
  serverFactory: (fastifyHandler) => {
    const server = createServer(async (req, res) => {
      // Handle RPC requests
      const { matched } = await rpcHandler.handle(req, res, {
        context: await createContext(req.headers),
        prefix: "/rpc",
      });

      if (matched) {
        return;
      }

      // Handle OpenAPI/Documentation requests
      const openAPIResult = await openAPIHandler.handle(req, res, {
        context: await createContext(req.headers),
        prefix: "/docs",
      });

      if (openAPIResult.matched) {
        return;
      }

      // Fallback to Fastify routes
      fastifyHandler(req, res);
    });

    return server;
  },
});

fastify.register(fastifyCors, baseCorsConfig);

// Root endpoint
fastify.get("/", async () => {
  return {
    name: "My Better T-App API",
    version: "1.0.0",
    status: "running",
    endpoints: {
      api: "/rpc",
      documentation: "/docs",
      health: "/health",
    },
  };
});

// Health check endpoint
fastify.get("/health", async () => {
  return {
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  };
});

await fastify.ready();

fastify.listen({ port: 3000, host: "0.0.0.0" }, (err) => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
  console.log("🚀 Server running on port 3000");
  console.log("📚 API Documentation: http://localhost:3000/docs");
  console.log("🔌 RPC Endpoint: http://localhost:3000/rpc");
  console.log("💚 Health Check: http://localhost:3000/health");
});
