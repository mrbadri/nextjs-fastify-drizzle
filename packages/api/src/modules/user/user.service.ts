import type { CreateUserDto, UpdateUserDto } from "@my-better-t-app/contracts";
import { userRepository, type UserRepository } from "./user.repo";
import { createError } from "../../core/errors";
import { randomUUID } from "node:crypto";

/**
 * User Service
 * Contains business logic for user operations
 */
export class UserService {
  constructor(private userRepo: UserRepository = userRepository) {}

  async getUserById(id: string) {
    const user = await this.userRepo.findById(id);
    if (!user) {
      createError("NOT_FOUND", `User with id '${id}' not found`);
    }
    return user;
  }

  async listUsers(params?: { page?: number; limit?: number; search?: string }) {
    const page = params?.page ?? 1;
    const limit = params?.limit ?? 10;
    const offset = (page - 1) * limit;

    const users = await this.userRepo.findAll({ limit, offset });
    const total = await this.userRepo.count();

    return {
      data: users,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async createUser(data: CreateUserDto) {
    // Check if user with email already exists
    const existingUser = await this.userRepo.findByEmail(data.email);
    if (existingUser) {
      createError("BAD_REQUEST", "User with this email already exists", {
        field: "email",
      });
    }

    const userId = randomUUID();
    const user = await this.userRepo.create({
      id: userId,
      ...data,
    });

    return user;
  }

  async updateUser(id: string, data: UpdateUserDto) {
    const existingUser = await this.userRepo.findById(id);
    if (!existingUser) {
      createError("NOT_FOUND", `User with id '${id}' not found`);
    }

    // Check if email is being changed and if it's already taken
    if (data.email && data.email !== existingUser?.email) {
      const userWithEmail = await this.userRepo.findByEmail(data.email);
      if (userWithEmail) {
        createError("BAD_REQUEST", "User with this email already exists", {
          field: "email",
        });
      }
    }

    const user = await this.userRepo.update(id, data);
    return user;
  }

  async deleteUser(id: string) {
    const existingUser = await this.userRepo.findById(id);
    if (!existingUser) {
      createError("NOT_FOUND", `User with id '${id}' not found`);
    }

    await this.userRepo.delete(id);
    return { success: true };
  }
}

export const userService = new UserService();
