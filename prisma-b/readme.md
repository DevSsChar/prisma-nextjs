# Prisma Setup Guide

This project demonstrates a complete Prisma setup with PostgreSQL, including TypeScript configuration for ES modules.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Project Overview](#project-overview)
- [Step-by-Step Setup Guide](#step-by-step-setup-guide)
- [Database Schema](#database-schema)
- [Running the Project](#running-the-project)
- [Troubleshooting](#troubleshooting)

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn package manager

## Project Overview

This project includes:
- **Prisma ORM** for database management
- **TypeScript** with ES modules configuration
- **PostgreSQL** database with relational models
- **tsx** for running TypeScript files (alternative to ts-node for ES modules)
- **Nodemon** for development with auto-restart

### Database Models

- **User** - User accounts with preferences and posts
- **UserPreference** - User notification preferences
- **Post** - Blog posts with authors and favorites
- **Category** - Post categories (many-to-many with posts)

## Step-by-Step Setup Guide

### 1. Initialize the Project

```bash
# Create project directory
mkdir prisma-b
cd prisma-b

# Initialize npm project
npm init -y
```

### 2. Install Dependencies

```bash
# Install Prisma and database client
npm install @prisma/client dotenv

# Install development dependencies
npm install -D prisma typescript @types/node tsx nodemon
```

### 3. Configure TypeScript

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "module": "ESNext",
    "moduleResolution": "node",
    "target": "ES2023",
    "strict": true,
    "esModuleInterop": true
  }
}
```

### 4. Update package.json

Set up ES modules and scripts:

```json
{
  "type": "module",
  "scripts": {
    "start": "nodemon --exec npx tsx script.ts"
  }
}
```

### 5. Initialize Prisma

```bash
# Initialize Prisma with PostgreSQL
npx prisma init --datasource-provider postgresql
```

This creates:
- `prisma/schema.prisma` - Your database schema
- `.env` - Environment variables (add to .gitignore)

### 6. Configure Database Connection

Create `.env` file:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name?schema=public"
```

Replace with your actual PostgreSQL credentials.

### 7. Define Your Schema

Edit `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id               String          @id @default(uuid())
  age              Int
  name             String
  email            String          @unique
  role             Role            @default(BASIC)
  writtenPosts     Post[]          @relation("WrittenPosts")
  favoritePosts    Post[]          @relation("FavoritePosts")
  userPreference   UserPreference? @relation(fields: [userPreferenceId], references: [id])
  userPreferenceId String?         @unique

  @@unique([name, age])
  @@index([email])
}

model UserPreference {
  id           String  @id @default(uuid())
  emailUpdates Boolean @default(false)
  user         User?
}

model Post {
  id             String     @id @default(uuid())
  title          String
  averagerRating Float
  createdAt      DateTime   @default(now())
  updatedAt      DateTime   @updatedAt
  author         User       @relation("WrittenPosts", fields: [authorId], references: [id])
  authorId       String
  favoritedBy    User?      @relation("FavoritePosts", fields: [favoriteById], references: [id])
  favoriteById   String
  catgories      Category[]
}

model Category {
  id    String @id @default(uuid())
  name  String @unique
  posts Post[]
}

enum Role {
  BASIC
  ADMIN
}
```

### 8. Create and Apply Migrations

```bash
# Create initial migration
npx prisma migrate dev --name init

# This will:
# - Create migration files
# - Apply migration to database
# - Generate Prisma Client
```

### 9. Generate Prisma Client

```bash
# Generate client (happens automatically with migrate dev)
npx prisma generate
```

### 10. Create Your Script

Create `script.ts`:

```typescript
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient({ log: ["query"] });

async function main() {
    // Create a user
    const user = await prisma.user.create({ 
        data: { 
            name: "Dev",
            email: "dev@example.com",
            age: 25
        }
    });
    
    // Update a user
    const updatedUser = await prisma.user.update({
        where: {
            email: "dev@example.com"
        },
        data: {
            email: "newdev@example.com"
        }
    });
    
    console.log(updatedUser);
}

main()
    .catch((e) => {
        console.error(e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
```

## Running the Project

### Development Mode (with auto-restart)

```bash
npm run start
```

### Single Run

```bash
npx tsx script.ts
```

### Alternative with Node Loader (if tsx not available)

```bash
node --loader ts-node/esm script.ts
```

## Common Prisma Commands

```bash
# Open Prisma Studio (GUI for database)
npx prisma studio

# Create new migration
npx prisma migrate dev --name migration_name

# Reset database (⚠️ deletes all data)
npx prisma migrate reset

# Check migration status
npx prisma migrate status

# Format schema file
npx prisma format

# Pull schema from existing database
npx prisma db pull

# Push schema without migrations (for prototyping)
npx prisma db push
```

## Troubleshooting

### Error: "Unknown file extension .ts"

**Problem:** When using `"type": "module"` in package.json, ts-node has issues with ES modules.

**Solution 1 - Use tsx (Recommended):**
```bash
npm install -D tsx
npx tsx script.ts
```

**Solution 2 - Use Node loader:**
```bash
node --loader ts-node/esm script.ts
```

**Solution 3 - Configure ts-node in tsconfig.json:**
```json
{
  "ts-node": {
    "esm": true
  }
}
```

### Migration Issues

```bash
# If migrations are out of sync
npx prisma migrate reset

# If you need to manually apply migrations
npx prisma migrate deploy
```

### Connection Issues

- Verify DATABASE_URL in `.env`
- Ensure PostgreSQL is running
- Check firewall/network settings
- Verify credentials and database exists

## Project Structure

```
prisma-b/
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── migrations/             # Migration history
│       └── 20251212045103_init/
│           └── migration.sql
├── generated/                  # Generated Prisma Client
│   └── prisma/
├── script.ts                   # Main application file
├── package.json                # Dependencies & scripts
├── tsconfig.json               # TypeScript configuration
└── .env                        # Environment variables (not in git)
```

## Key Features Implemented

✅ PostgreSQL database integration  
✅ TypeScript with ES modules support  
✅ Prisma ORM with type-safe queries  
✅ One-to-one relationships (User ↔ UserPreference)  
✅ One-to-many relationships (User → Posts)  
✅ Many-to-many relationships (Posts ↔ Categories)  
✅ Self-referencing relations (Posts favorites)  
✅ Unique constraints and composite keys  
✅ Database indexes for performance  
✅ Enums for fixed value sets  
✅ Auto-generated UUIDs  
✅ Timestamps (createdAt, updatedAt)  
✅ Query logging for debugging  

## Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)
- [Prisma Client API](https://www.prisma.io/docs/reference/api-reference/prisma-client-reference)
- [TypeScript ES Modules](https://www.typescriptlang.org/docs/handbook/esm-node.html)

---

**Last Updated:** December 12, 2025
