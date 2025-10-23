import dotenv from "dotenv";

dotenv.config({
  path: "../../apps/server/.env",
});

export * from "./schema";
export * from "./client";
