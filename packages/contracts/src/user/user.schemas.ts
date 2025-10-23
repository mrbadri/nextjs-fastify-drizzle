import { z } from "zod";
import { idSchema, timestampsSchema } from "../common";

// Entity schema (database representation)
export const userEntitySchema = z.object({
  id: idSchema,
  email: z.string().email(),
  name: z.string().min(1).max(255),
  ...timestampsSchema.shape,
});

// DTO schemas (API input/output)
export const createUserDtoSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(255),
});

export const updateUserDtoSchema = z.object({
  email: z.string().email().optional(),
  name: z.string().min(1).max(255).optional(),
});

export const userResponseSchema = z.object({
  id: idSchema,
  email: z.string().email(),
  name: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Query schemas
export const getUserQuerySchema = z.object({
  id: idSchema,
});

export const listUsersQuerySchema = z.object({
  search: z.string().optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10),
});
