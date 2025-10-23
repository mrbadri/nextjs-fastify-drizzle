import type { z } from "zod";
import type {
  userEntitySchema,
  createUserDtoSchema,
  updateUserDtoSchema,
  userResponseSchema,
  getUserQuerySchema,
  listUsersQuerySchema,
} from "./user.schemas";

export type UserEntity = z.infer<typeof userEntitySchema>;
export type CreateUserDto = z.infer<typeof createUserDtoSchema>;
export type UpdateUserDto = z.infer<typeof updateUserDtoSchema>;
export type UserResponse = z.infer<typeof userResponseSchema>;
export type GetUserQuery = z.infer<typeof getUserQuerySchema>;
export type ListUsersQuery = z.infer<typeof listUsersQuerySchema>;
