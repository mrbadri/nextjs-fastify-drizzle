# No-Build Development Setup

## 🚀 Overview

All packages (`contracts`, `api`, `db`) now use **direct source imports** - no build step required for development!

## ✨ What Changed

### Before:

```json
{
  "exports": {
    ".": {
      "types": "./dist/index.d.ts", // ❌ Requires build
      "default": "./src/index.ts"
    }
  }
}
```

### After:

```json
{
  "exports": {
    ".": "./src/index.ts" // ✅ Direct source
  },
  "main": "./src/index.ts",
  "types": "./src/index.ts"
}
```

## 🎯 Benefits

### 1. **Real-Time Development**

- ✅ Edit contracts → See changes immediately
- ✅ No build step needed
- ✅ Faster iteration cycle
- ✅ Hot reload works perfectly

### 2. **Better DX (Developer Experience)**

```typescript
// Edit this in contracts:
export const userSchema = z.object({
  name: z.string(),
  age: z.number(), // ← Add new field
});

// Use immediately in API (no build needed!):
import { userSchema } from "@my-better-t-app/contracts";
```

### 3. **Simplified Workflow**

```bash
# Old workflow:
pnpm --filter contracts build  # ❌ Build contracts
pnpm dev                       # Then run

# New workflow:
pnpm dev                       # ✅ Just run!
```

### 4. **Source Maps Just Work**

- Debugging points to actual `.ts` files
- No mapping through compiled code
- Better error messages with exact line numbers

## 📦 Package Configuration

All three packages now use the same pattern:

### `packages/contracts/package.json`

```json
{
  "exports": {
    ".": "./src/index.ts",
    "./*": "./src/*.ts"
  },
  "main": "./src/index.ts",
  "types": "./src/index.ts"
}
```

### `packages/api/package.json`

```json
{
  "exports": {
    ".": "./src/index.ts",
    "./*": "./src/*.ts"
  },
  "main": "./src/index.ts",
  "types": "./src/index.ts"
}
```

### `packages/db/package.json`

```json
{
  "exports": {
    ".": "./src/index.ts",
    "./*": "./src/*.ts"
  },
  "main": "./src/index.ts",
  "types": "./src/index.ts"
}
```

## 🔧 How It Works

### TypeScript Resolution

When you import from a workspace package:

```typescript
import { userSchema } from "@my-better-t-app/contracts";
```

Node.js and TypeScript resolve it to:

```
packages/contracts/src/index.ts  // ← Direct source file!
```

### Runtime Transpilation

- **Development**: `tsx` (server) and Next.js (web) transpile TypeScript on-the-fly
- **Production**: Build step still available via `pnpm build`

## 🏃 Development Workflow

### Starting Development

```bash
# No pre-build needed!
pnpm dev
```

### Making Changes

1. **Edit Contracts**:

```typescript
// packages/contracts/src/user/user.schemas.ts
export const createUserDtoSchema = z.object({
  email: z.string().email(),
  name: z.string(),
  bio: z.string().optional(), // ← Add new field
});
```

2. **Use Immediately in API**:

```typescript
// packages/api/src/modules/user/user.router.ts
// Already using createUserDtoSchema - it just works!
export const userRouter = {
  createUser: publicProcedure
    .input(createUserDtoSchema) // ← Bio field available now!
    .handler(async ({ input }) => {
      // input.bio is typed!
    }),
};
```

3. **No restart or rebuild needed!** 🎉

### Type Checking

```bash
# Check types across all packages
pnpm check-types
```

## 🏗️ Production Builds

### Development vs Production

**Development** (what you're using now):

- Direct TypeScript imports
- Fast iteration
- Real-time changes
- No build artifacts

**Production** (optional):

```bash
pnpm build
```

This creates optimized JavaScript bundles in `dist/` folders for deployment.

## 🎯 Use Cases

### ✅ Perfect For:

1. **Rapid prototyping** - Change contracts and see results immediately
2. **Learning the codebase** - Jump to actual source, not compiled code
3. **Debugging** - Breakpoints in actual `.ts` files
4. **Type-safe refactoring** - See all errors across packages instantly

### 🏭 Production Deployment:

For production, you can still build:

```bash
pnpm build
```

This creates optimized bundles. Then update package.json exports to use `dist/` for production.

## 🔍 Monorepo Benefits

With this setup, your monorepo acts like a single codebase:

```
my-better-t-app/
├── packages/
│   ├── contracts/src/    ← Edit here
│   ├── api/src/          ← Uses immediately
│   └── db/src/           ← No build needed
└── apps/
    ├── server/           ← Sees changes instantly
    └── web/              ← Sees changes instantly
```

## 💡 Tips

### 1. **Use Absolute Imports**

```typescript
// ✅ Good
import { userSchema } from "@my-better-t-app/contracts";

// ❌ Avoid
import { userSchema } from "../../../packages/contracts/src/user";
```

### 2. **TypeScript Path Mapping**

Already configured in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@my-better-t-app/*": ["./packages/*/src"]
    }
  }
}
```

### 3. **Hot Reload**

Both `tsx watch` (server) and Next.js (web) watch for changes:

- Save file → Auto-reload
- No manual restart needed

## 🚨 Troubleshooting

### "Cannot find module @my-better-t-app/contracts"

**Solution**: Restart the dev server

```bash
pnpm dev
```

### Types Not Updating

**Solution**: Clear TypeScript cache

```bash
rm -rf packages/*/tsconfig.tsbuildinfo
pnpm check-types
```

### Import Errors in IDE

**Solution**: Reload TypeScript server

- VS Code: `Cmd/Ctrl + Shift + P` → "TypeScript: Restart TS Server"

## 📊 Performance

### Development:

- **Startup Time**: Same or faster (no build wait)
- **Hot Reload**: Instant
- **Type Checking**: Same speed

### Production:

- Build step still available for optimization
- Can pre-compile for faster cold starts

## 🎓 Learning Resources

- [TypeScript Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)
- [Node.js Package Exports](https://nodejs.org/api/packages.html#exports)
- [pnpm Workspace Protocol](https://pnpm.io/workspaces#workspace-protocol-workspace)

## ✅ Summary

You now have a **true real-time development experience**:

1. ✅ No build step required
2. ✅ Edit contracts → Changes visible immediately
3. ✅ Full type safety maintained
4. ✅ Faster development cycle
5. ✅ Better debugging experience

**Write code. See results. That's it!** 🚀
