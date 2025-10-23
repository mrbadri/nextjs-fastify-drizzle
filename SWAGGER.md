# ORPC OpenAPI Documentation

## 📚 Overview

This project uses **ORPC's native OpenAPI integration** for automatic API documentation. The documentation is generated directly from your ORPC routers and Zod schemas, ensuring it's always in sync with your code.

## 🌐 Accessing Documentation

Once the server is running, you can access the API documentation at:

- **OpenAPI Documentation**: http://localhost:3000/docs
- **RPC Endpoint**: http://localhost:3000/rpc
- **Health Check**: http://localhost:3000/health

## 🚀 Quick Start

1. Start the server:

```bash
pnpm dev
```

2. Open your browser and navigate to:

```
http://localhost:3000/docs
```

## ✨ Why ORPC OpenAPI?

### Advantages over Traditional Swagger:

1. **🔄 Auto-Generated** - Documentation is automatically generated from your actual code
2. **🎯 Type-Safe** - Based on your Zod schemas and TypeScript types
3. **✅ Always in Sync** - Changes to code automatically update documentation
4. **📦 No Duplication** - Single source of truth (your ORPC routers)
5. **🛠️ Developer Experience** - Works seamlessly with your existing ORPC setup

### What You Get:

- ✅ Interactive API explorer
- ✅ Request/Response schemas from Zod
- ✅ Type information from TypeScript
- ✅ Automatic validation documentation
- ✅ Example requests and responses

## 📖 How It Works

### 1. Define Your Schema in Contracts

```typescript
// packages/contracts/src/user/user.schemas.ts
import { z } from "zod";

export const createUserDtoSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(255),
});
```

### 2. Create ORPC Router

```typescript
// packages/api/src/modules/user/user.router.ts
import { publicProcedure } from "../../core/procedures";

export const userRouter = {
  createUser: publicProcedure
    .input(createUserDtoSchema)
    .handler(async ({ input }) => {
      return await userService.createUser(input);
    }),
};
```

### 3. Documentation is Automatically Generated! 🎉

The ORPC OpenAPI handler reads your routers and generates documentation automatically. No manual schema definitions needed!

## 📝 Available Endpoints

All endpoints defined in your ORPC routers are automatically documented:

### User Management

- **user.getUser** - Get user by ID
- **user.listUsers** - List all users with pagination
- **user.createUser** - Create a new user
- **user.updateUser** - Update user information
- **user.deleteUser** - Delete a user

### Health Check

- **healthCheck** - Check API health status

## 🔧 Customizing Documentation

### Configuration

The ORPC OpenAPI handler is configured in `apps/server/src/index.ts`:

```typescript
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
```

The documentation is automatically generated from your router structure and Zod schemas!

### Adding Descriptions to Procedures

Use Zod's `.describe()` method:

```typescript
export const createUserDtoSchema = z.object({
  email: z.string().email().describe("User's email address"),
  name: z.string().min(1).max(255).describe("User's full name"),
});

export const userRouter = {
  createUser: publicProcedure
    .input(createUserDtoSchema)
    .output(userResponseSchema)
    .handler(async ({ input }) => {
      // Implementation
    }),
};
```

## 🆕 Adding Documentation for New Features

When you add a new feature module:

1. **Define schemas in `contracts`**:

```typescript
// packages/contracts/src/post/post.schemas.ts
export const createPostDtoSchema = z.object({
  title: z.string().describe("Post title"),
  content: z.string().describe("Post content"),
});
```

2. **Create ORPC router**:

```typescript
// packages/api/src/modules/post/post.router.ts
export const postRouter = {
  createPost: publicProcedure
    .input(createPostDtoSchema)
    .handler(async ({ input }) => {
      return await postService.createPost(input);
    }),
};
```

3. **Add to app router**:

```typescript
// packages/api/src/app.router.ts
export const appRouter = {
  user: userRouter,
  post: postRouter, // ← Automatically documented!
};
```

That's it! The documentation updates automatically. ✨

## 🔄 ORPC Client Integration

The documentation also shows how to use the ORPC client:

```typescript
// Frontend usage (fully type-safe!)
import { orpc } from "@/utils/orpc";

const user = await orpc.user.createUser.mutate({
  email: "user@example.com",
  name: "John Doe",
});
```

## 📊 OpenAPI Specification

Access the raw OpenAPI JSON specification at:

```
http://localhost:3000/docs/json
```

Use this with:

- API testing tools (Postman, Insomnia)
- Code generators
- API gateways
- Third-party integrations

## 🎯 Best Practices

1. **Use Zod `.describe()`** for field documentation
2. **Define input and output schemas** explicitly
3. **Group related procedures** in routers
4. **Use meaningful router names** (e.g., `userRouter`, `postRouter`)
5. **Add tags** in the OpenAPI config for organization
6. **Keep schemas in contracts** for reusability

## 🔐 Authentication (Future Enhancement)

When adding authentication, update procedures:

```typescript
// Protected procedure example
export const protectedProcedure = publicProcedure.use(async ({ ctx, next }) => {
  if (!ctx.session) {
    throw new ORPCError({ code: "UNAUTHORIZED", message: "Auth required" });
  }
  return next({ ctx });
});

// Use in routers
export const userRouter = {
  updateProfile: protectedProcedure
    .input(updateProfileSchema)
    .handler(async ({ input, ctx }) => {
      // ctx.session is guaranteed to exist
    }),
};
```

## 🚦 Error Documentation

ORPC automatically documents error responses based on your error handling:

```typescript
if (!user) {
  createError("NOT_FOUND", `User with id '${id}' not found`);
}
// Automatically documented as 404 error
```

## 📚 Additional Resources

- [ORPC Documentation](https://orpc.dev)
- [ORPC OpenAPI Plugin](https://orpc.dev/docs/openapi)
- [Zod Documentation](https://zod.dev)
- [OpenAPI Specification](https://swagger.io/specification/)

## 💡 Tips

1. Documentation updates in **real-time** as you modify routers
2. Use **Zod refinements** for complex validation (automatically documented)
3. **Type safety** extends to documentation - if it compiles, it's documented
4. **No maintenance overhead** - documentation is always current
5. Frontend gets **full type information** from the same source

---

**The best documentation is the code itself!** 🎯
