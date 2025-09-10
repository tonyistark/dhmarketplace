# Dealer Hub Marketplace MVP

A comprehensive B2B automotive dealer marketplace featuring three core components:
1. **App Marketplace** - Discover and install dealer software
2. **Connector System** - Build and share integrations
3. **Data Marketplace** - Share industry insights and data

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis (optional, for caching)
- Docker (recommended for local development)

### 1. Clone and Install
```bash
git clone <repository-url>
cd dealer-marketplace
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env
# Edit .env with your database credentials
```

### 3. Database Setup
```bash
# Using Docker (recommended)
docker-compose up -d

# Or manually create PostgreSQL database
createdb dealerhub
psql dealerhub < database/init.sql
```

### 4. Start Development Servers
```bash
# Start all services
npm run dev

# Or start individually
npm run dev:web    # Frontend (port 3000)
npm run dev:api    # Backend API (port 4000)
```

## 📁 Project Structure

```
dealer-marketplace/
├── apps/
│   ├── web/                 # Next.js frontend
│   │   ├── app/            # App router pages
│   │   ├── components/     # React components
│   │   └── lib/           # Utilities
│   └── api/                # Node.js backend
│       ├── src/
│       │   ├── routes/    # API endpoints
│       │   ├── middleware/# Auth & validation
│       │   └── config/    # Database config
├── packages/
│   ├── ui/                # Shared UI components
│   ├── eslint-config/     # Shared ESLint config
│   └── typescript-config/ # Shared TypeScript config
├── database/
│   └── init.sql          # Database schema
└── docker-compose.yml    # Local development
```

You can develop a specific package by using a [filter](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters):

```
# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo dev --filter=web

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo dev --filter=web
yarn exec turbo dev --filter=web
pnpm exec turbo dev --filter=web
```

