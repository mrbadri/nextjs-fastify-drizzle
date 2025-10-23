import { publicProcedure } from "../../core/procedures";
import { userService } from "./user.service";
import {
  getUserQuerySchema,
  listUsersQuerySchema,
  createUserDtoSchema,
  updateUserDtoSchema,
} from "@my-better-t-app/contracts";

export const userRouter = {
  // Get user by ID
  getUser: publicProcedure
    .input(getUserQuerySchema)
    .handler(async ({ input }) => {
      return await userService.getUserById(input.id);
    }),

  // List all users with pagination
  listUsers: publicProcedure
    .input(listUsersQuerySchema)
    .handler(async ({ input }) => {
      return await userService.listUsers(input);
    }),

  // Create new user
  createUser: publicProcedure
    .input(createUserDtoSchema)
    .handler(async ({ input }) => {
      return await userService.createUser(input);
    }),

  // Update user
  updateUser: publicProcedure
    .input(getUserQuerySchema.merge(updateUserDtoSchema))
    .handler(async ({ input }) => {
      const { id, ...data } = input;
      return await userService.updateUser(id, data);
    }),

  // Delete user
  deleteUser: publicProcedure
    .input(getUserQuerySchema)
    .handler(async ({ input }) => {
      return await userService.deleteUser(input.id);
    }),
};
