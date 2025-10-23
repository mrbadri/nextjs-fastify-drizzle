# Migration to ORPC Native OpenAPI

## Summary

Successfully migrated from Fastify Swagger to **ORPC's native OpenAPI integration**.

## Why This Change?

### Problems with Fastify Swagger:

- ❌ Manual schema definitions (duplication)
- ❌ Separate from actual API implementation
- ❌ Documentation can drift from code
- ❌ Extra maintenance overhead

### Benefits of ORPC OpenAPI:

- ✅ **Auto-generated** from ORPC routers
- ✅ **Type-safe** - based on Zod schemas
- ✅ **Always in sync** - documentation IS your code
- ✅ **Zero maintenance** - updates automatically
- ✅ **Single source of truth** - your contracts package

## What Changed

### Removed:

- `@fastify/swagger` package
- `@fastify/swagger-ui` package
- ~200 lines of manual Swagger endpoint definitions
- Manual schema synchronization

### Added:

- Enhanced ORPC `OpenAPIHandler` configuration
- Cleaner server setup
- Better documentation

### Updated Files:

1. `apps/server/src/index.ts` - Simplified to use ORPC OpenAPI
2. `SWAGGER.md` - Updated to reflect ORPC approach
3. `README.md` - Updated documentation links
4. `QUICK_START.md` - Updated access points

## New Documentation Endpoint

- **Before**: Multiple endpoints (Swagger UI, OpenAPI JSON, ORPC Reference)
- **After**: Single unified endpoint at `/docs`

```
http://localhost:3000/docs
```

## How It Works Now

### 1. Define Contract (Zod Schema)

```typescript
// packages/contracts/src/user/user.schemas.ts
export const createUserDtoSchema = z.object({
  email: z.string().email().describe("User email"),
  name: z.string().min(1).describe("Full name"),
});
```

### 2. Create ORPC Router

```typescript
// packages/api/src/modules/user/user.router.ts
export const userRouter = {
  createUser: publicProcedure
    .input(createUserDtoSchema)
    .handler(async ({ input }) => {
      return await userService.createUser(input);
    }),
};
```

### 3. Documentation Auto-Generated! ✨

No additional work needed - the documentation updates automatically when you:

- Add new routers
- Modify schemas
- Change procedure signatures

## Developer Experience

### Before (Fastify Swagger):

```typescript
// 1. Define Zod schema
const createUserSchema = z.object({...});

// 2. Define ORPC procedure
createUser: publicProcedure.input(createUserSchema)...

// 3. ALSO define Swagger endpoint (duplication!)
fastify.post("/api/users", {
  schema: {
    body: { type: "object", properties: {...} }  // Manual!
  }
});
```

### After (ORPC OpenAPI):

```typescript
// 1. Define Zod schema
const createUserSchema = z.object({...});

// 2. Define ORPC procedure
createUser: publicProcedure.input(createUserSchema)...

// That's it! Documentation generated automatically! ✨
```

## Type Safety Flow

```
Zod Schema → ORPC Router → Auto-generated Docs
     ↓
TypeScript Types → Frontend Client
```

Everything flows from your contracts package!

## Testing the New Setup

```bash
# Start the server
pnpm dev:server

# Access documentation
open http://localhost:3000/docs

# View server info
curl http://localhost:3000/

# Health check
curl http://localhost:3000/health
```

## Key Endpoints

| Endpoint  | Description                          |
| --------- | ------------------------------------ |
| `/`       | Server information and endpoints     |
| `/rpc`    | ORPC API endpoint (used by frontend) |
| `/docs`   | OpenAPI documentation (ORPC native)  |
| `/health` | Health check                         |

## Adding New Features

Simply add a new module and it appears in documentation automatically:

```typescript
// 1. Create module
export const postRouter = {
  createPost: publicProcedure.input(createPostSchema).handler(...),
};

// 2. Register in app router
export const appRouter = {
  user: userRouter,
  post: postRouter,  // ← Appears in /docs automatically!
};
```

## Code Quality Improvements

- **Lines of code removed**: ~200+
- **Maintenance burden**: Significantly reduced
- **Type safety**: Improved (no manual schema drift)
- **Developer velocity**: Faster (no duplication)

## Compatibility

✅ All existing ORPC endpoints still work
✅ Frontend client unchanged
✅ Database layer unchanged
✅ Business logic unchanged

Only the documentation generation improved!

## Future Enhancements

With ORPC OpenAPI, you can easily:

- Add authentication documentation
- Export OpenAPI spec for other tools
- Generate client libraries for other languages
- Integrate with API gateways

## Conclusion

By using ORPC's native OpenAPI integration, we've achieved:

- 🎯 **Single source of truth** - contracts package
- 🚀 **Zero maintenance** - auto-generated docs
- 🔒 **Type safety** - TypeScript + Zod
- 📚 **Better docs** - always current
- ⚡ **Faster development** - less code to write

**The best API documentation is your actual code!**
