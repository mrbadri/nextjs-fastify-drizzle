# Project Architecture

## 📁 **New Project Structure**

```
my-better-t-app/
├── apps/
│   ├── web/                      # Next.js Frontend (Port 3001)
│   └── server/                   # Fastify Server (Port 3000)
│
├── packages/
│   ├── contracts/                # ⭐ Shared Contracts (Zod + TypeScript)
│   │   ├── src/
│   │   │   ├── common/           # Common schemas (id, pagination, error)
│   │   │   │   ├── common.schemas.ts
│   │   │   │   ├── common.types.ts
│   │   │   │   └── index.ts
│   │   │   ├── user/             # User feature contracts
│   │   │   │   ├── user.schemas.ts     # Zod schemas (DTO/Query/Entity)
│   │   │   │   ├── user.types.ts       # Inferred TypeScript types
│   │   │   │   └── index.ts
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── db/                       # Database Layer (Drizzle ORM)
│   │   ├── src/
│   │   │   ├── schema/           # Database tables (SQL-level schema)
│   │   │   │   ├── user.table.ts
│   │   │   │   ├── post.table.ts
│   │   │   │   └── index.ts
│   │   │   ├── client.ts         # Database client + connection pooling
│   │   │   └── index.ts
│   │   └── drizzle.config.ts
│   │
│   └── api/                      # Business Logic + ORPC
│       ├── src/
│       │   ├── core/             # Core utilities
│       │   │   ├── context.ts    # Request context creation
│       │   │   ├── errors.ts     # Error handling utilities
│       │   │   ├── auth.ts       # Authentication middlewares
│       │   │   └── index.ts
│       │   ├── modules/          # ⭐ Vertical Feature Modules
│       │   │   └── user/
│       │   │       ├── user.repo.ts      # Database access layer
│       │   │       ├── user.service.ts   # Business logic
│       │   │       ├── user.router.ts    # ORPC routes
│       │   │       └── index.ts
│       │   ├── app.router.ts     # Aggregate all module routers
│       │   └── index.ts          # ORPC setup + exports
│       └── package.json
│
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

---

## 🏗️ **Architecture Principles**

### **1. Contracts-First Design**

The `contracts` package defines all interfaces and data structures:

- **Schemas**: Zod schemas for runtime validation
- **Types**: TypeScript types inferred from schemas
- **Single Source of Truth**: Shared between frontend and backend

### **2. Vertical Slice Architecture**

Each feature is organized as a self-contained module:

```
user/
├── user.repo.ts      # Data access
├── user.service.ts   # Business logic
├── user.router.ts    # API endpoints
└── index.ts          # Public exports
```

### **3. Clean Dependency Flow**

```
Frontend (web) ──→ API ──→ DB
       ↓            ↓
   Contracts    Contracts
```

---

## 📦 **Package Responsibilities**

### **`@my-better-t-app/contracts`**

**Purpose**: Shared data contracts and validation schemas

**Exports**:

- Common schemas (ID, pagination, timestamps)
- Feature-specific schemas (User DTOs, queries)
- TypeScript types inferred from Zod schemas

**Used by**: `api`, `web`

**Example**:

```typescript
import {
  createUserDtoSchema,
  type CreateUserDto,
} from "@my-better-t-app/contracts";

// Runtime validation
const result = createUserDtoSchema.parse(data);

// Type checking
const user: CreateUserDto = { email: "...", name: "..." };
```

### **`@my-better-t-app/db`**

**Purpose**: Database schema and data access

**Structure**:

- `schema/`: Drizzle table definitions
- `client.ts`: Database connection

**Exports**:

- Database client
- Table schemas
- Type-safe query builder

**Used by**: `api`

**Example**:

```typescript
import { db, users } from "@my-better-t-app/db";

const allUsers = await db.select().from(users);
```

### **`@my-better-t-app/api`**

**Purpose**: Business logic and API routes

**Structure**:

- `core/`: Cross-cutting concerns (auth, errors, context)
- `modules/`: Feature modules (user, post, etc.)
- `app.router.ts`: Route aggregation

**Pattern**:

```
Module
├── *.repo.ts      → Database operations
├── *.service.ts   → Business rules
└── *.router.ts    → API endpoints (uses contracts)
```

**Used by**: `server`, `web` (types only)

---

## 🔄 **Request Flow Example**

### **Creating a User**

1. **Frontend** (`apps/web`):

```typescript
import { orpc } from "@/utils/orpc";
import type { CreateUserDto } from "@my-better-t-app/contracts";

const data: CreateUserDto = {
  email: "user@example.com",
  name: "John Doe",
};

const user = await orpc.user.createUser.mutate(data);
```

2. **Server** (`apps/server`):

- Receives RPC request
- Routes to `app.router.user.createUser`

3. **Router** (`packages/api/modules/user/user.router.ts`):

- Validates input with `createUserDtoSchema`
- Calls `userService.createUser()`

4. **Service** (`packages/api/modules/user/user.service.ts`):

- Business logic (check duplicates, generate ID)
- Calls `userRepo.create()`

5. **Repository** (`packages/api/modules/user/user.repo.ts`):

- Executes SQL via Drizzle ORM
- Returns result

6. **Response flows back** with full type safety

---

## 🎯 **Benefits of This Structure**

### **1. Type Safety Across Layers**

- Contracts define single source of truth
- Frontend knows exact API shape
- Backend enforces validation

### **2. Separation of Concerns**

- **Repo**: Database queries only
- **Service**: Business logic only
- **Router**: API orchestration only

### **3. Scalability**

- Add new features as modules
- Each module is independent
- Easy to test in isolation

### **4. Maintainability**

- Find code by feature, not by layer
- Clear boundaries and responsibilities
- Reduced cognitive load

### **5. Reusability**

- Contracts package can be used anywhere
- Services can be called from multiple routers
- Repos can be reused across services

---

## 🚀 **Adding a New Feature**

### **Example: Adding a "Post" feature**

#### **Step 1: Define Contracts** (`packages/contracts/src/post/`)

```typescript
// post.schemas.ts
import { z } from "zod";

export const postEntitySchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  content: z.string(),
  userId: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createPostDtoSchema = z.object({
  title: z.string().min(1),
  content: z.string(),
  userId: z.string().uuid(),
});
```

#### **Step 2: Create Database Schema** (`packages/db/src/schema/post.table.ts`)

```typescript
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const posts = sqliteTable("posts", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  userId: text("user_id").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});
```

#### **Step 3: Create Module** (`packages/api/src/modules/post/`)

```typescript
// post.repo.ts
export class PostRepository {
  async create(data) {
    /* ... */
  }
  async findById(id) {
    /* ... */
  }
}

// post.service.ts
export class PostService {
  async createPost(data: CreatePostDto) {
    // Business logic
    return this.postRepo.create(data);
  }
}

// post.router.ts
export const postRouter = {
  createPost: publicProcedure
    .input(createPostDtoSchema)
    .handler(({ input }) => postService.createPost(input)),
};
```

#### **Step 4: Register in App Router** (`packages/api/src/app.router.ts`)

```typescript
import { postRouter } from "./modules/post";

export const appRouter = {
  healthCheck: /* ... */,
  user: userRouter,
  post: postRouter,  // ← Add new router
};
```

#### **Step 5: Use in Frontend**

```typescript
// Fully type-safe!
const post = await orpc.post.createPost.mutate({
  title: "Hello",
  content: "World",
  userId: "123",
});
```

---

## 📝 **Development Workflow**

### **Running the Application**

```bash
# Install dependencies
pnpm install

# Start database
cd apps/server && pnpm db:local

# Push schema to database
pnpm db:push

# Start all services
pnpm dev
```

### **Type Checking**

```bash
pnpm check-types
```

### **Building for Production**

```bash
pnpm build
```

---

## 🔧 **Key Technologies**

- **Monorepo**: Turborepo + pnpm workspaces
- **Frontend**: Next.js 16 + React 19 + TailwindCSS
- **Backend**: Fastify + ORPC
- **Database**: SQLite/Turso + Drizzle ORM
- **Validation**: Zod
- **Type Safety**: TypeScript end-to-end

---

## 📚 **Further Reading**

- [ORPC Documentation](https://orpc.dev)
- [Drizzle ORM](https://orm.drizzle.team)
- [Zod](https://zod.dev)
- [Turborepo](https://turbo.build)
- [Vertical Slice Architecture](https://www.jimmybogard.com/vertical-slice-architecture/)
