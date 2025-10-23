import { z } from "zod";

// Common ID schema
export const idSchema = z.string().uuid();

// Pagination schemas
export const paginationQuerySchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10),
});

export const paginationMetaSchema = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number(),
});

export const createPaginatedResponseSchema = <T extends z.ZodTypeAny>(
  dataSchema: T
) => {
  return z.object({
    data: z.array(dataSchema),
    meta: paginationMetaSchema,
  });
};

// Common error schemas
export const errorSchema = z.object({
  code: z.string(),
  message: z.string(),
  details: z.record(z.string(), z.unknown()).optional(),
});

// Timestamp schemas
export const timestampsSchema = z.object({
  createdAt: z.date(),
  updatedAt: z.date(),
});
