import type { z } from "zod";
import type {
  idSchema,
  paginationQuerySchema,
  paginationMetaSchema,
  errorSchema,
  timestampsSchema,
} from "./common.schemas";

export type Id = z.infer<typeof idSchema>;
export type PaginationQuery = z.infer<typeof paginationQuerySchema>;
export type PaginationMeta = z.infer<typeof paginationMetaSchema>;
export type ErrorResponse = z.infer<typeof errorSchema>;
export type Timestamps = z.infer<typeof timestampsSchema>;
