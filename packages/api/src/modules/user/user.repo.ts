import { db as defaultDb, users, type Database } from "@my-better-t-app/db";
import { eq } from "drizzle-orm";

/**
 * User Repository
 * Handles all database operations for users
 */
export class UserRepository {
  constructor(private db: Database = defaultDb) {}

  async findById(id: string) {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);
    return user;
  }

  async findByEmail(email: string) {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    return user;
  }

  async findAll(params?: { limit?: number; offset?: number }) {
    return await this.db
      .select()
      .from(users)
      .limit(params?.limit ?? 10)
      .offset(params?.offset ?? 0);
  }

  async create(data: { id: string; email: string; name: string }) {
    const [user] = await this.db.insert(users).values(data).returning();
    return user;
  }

  async update(id: string, data: { email?: string; name?: string }) {
    const [user] = await this.db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async delete(id: string) {
    const [user] = await this.db
      .delete(users)
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async count() {
    // For SQLite, we need to use a different approach
    const result = await this.db.select().from(users);
    return result.length;
  }
}

export const userRepository = new UserRepository();
