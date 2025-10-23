# 🚀 Quick Start Guide

## Setup & Run

```bash
# Install dependencies
pnpm install

# Start local database
cd apps/server && pnpm db:local

# In another terminal, push database schema
pnpm db:push

# Start development servers (no build needed!)
pnpm dev
```

> 💡 **Pro Tip**: All packages use direct source imports. No build step required! Changes are immediate.

## 🌐 Access Points

| Service          | URL                          | Description                         |
| ---------------- | ---------------------------- | ----------------------------------- |
| **Frontend**     | http://localhost:3001        | Next.js Web Application             |
| **API Server**   | http://localhost:3000        | Fastify Backend                     |
| **OpenAPI Docs** | http://localhost:3000/docs   | 📚 Auto-generated API Documentation |
| **RPC Endpoint** | http://localhost:3000/rpc    | ORPC API Endpoint                   |
| **Health Check** | http://localhost:3000/health | API Health Status                   |

## 📁 Project Structure

```
my-better-t-app/
├── apps/
│   ├── web/              # Next.js Frontend
│   └── server/           # Fastify API Server
├── packages/
│   ├── contracts/        # Shared Zod schemas & types
│   ├── db/              # Drizzle ORM & database
│   └── api/             # Business logic & ORPC routes
```

## 🎯 Key Features

### ✅ Type-Safe API

- End-to-end type safety with ORPC
- Shared contracts between frontend & backend
- Automatic type inference from Zod schemas

### 📚 OpenAPI Documentation (ORPC Native)

- Auto-generated from ORPC routers
- Always in sync with code
- Type-safe documentation from Zod schemas

### 🏗️ Vertical Slice Architecture

- Features organized by domain (user, post, etc.)
- Each module has: repo → service → router
- Clear separation of concerns

## 🔧 Common Commands

```bash
# Development
pnpm dev              # Start all services
pnpm dev:web          # Frontend only
pnpm dev:server       # Backend only

# Type Checking
pnpm check-types      # Check all packages

# Database
pnpm db:push          # Apply schema changes
pnpm db:studio        # Open Drizzle Studio

# Build
pnpm build            # Production build
```

## 📖 Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Detailed architecture guide
- [SWAGGER.md](./SWAGGER.md) - API documentation guide
- [README.md](./README.md) - Project overview

## 🆕 Adding a New Feature

1. **Define contracts** in `packages/contracts/src/[feature]/`
2. **Create database schema** in `packages/db/src/schema/[feature].table.ts`
3. **Build module** in `packages/api/src/modules/[feature]/`:
   - `[feature].repo.ts` - Database operations
   - `[feature].service.ts` - Business logic
   - `[feature].router.ts` - API endpoints
4. **Register in app router** at `packages/api/src/app.router.ts`
5. **Documentation auto-generated** from your ORPC routers!

## 🎨 Tech Stack

- **Frontend**: Next.js 16 + React 19 + TailwindCSS + shadcn/ui
- **Backend**: Fastify + ORPC
- **Database**: SQLite/Turso + Drizzle ORM
- **Validation**: Zod
- **Monorepo**: Turborepo + pnpm workspaces
- **Documentation**: Swagger UI + OpenAPI

## 💡 Tips

1. **Type Safety**: Always import types from `@my-better-t-app/contracts`
2. **Database Changes**: Run `pnpm db:push` after schema updates
3. **API Testing**: Use Swagger UI at `/docs` for quick testing
4. **Frontend Development**: Use ORPC client from `@/utils/orpc`
5. **Error Handling**: Use `createError()` from `core/errors`

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000 or 3001
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

### TypeScript Errors

```bash
# Clear cache and rebuild
rm -rf node_modules/.cache
pnpm check-types
```

### Database Issues

```bash
# Reset local database
rm apps/server/local.db
pnpm db:push
```

## 📞 Next Steps

1. ✅ Explore the API at http://localhost:3000/docs
2. ✅ Check the architecture guide in `ARCHITECTURE.md`
3. ✅ Add your first feature following the module pattern
4. ✅ Read `SWAGGER.md` for API documentation best practices
