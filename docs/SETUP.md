# SETUP.md - Fresh Fruit Application Setup Guide

## Quick Start (5 minutes)

### 1. Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### 2. Installation

```bash
# Clone repository (if not already done)
git clone <repository-url>
cd my-project

# Install dependencies
npm install

# Create environment configuration
cp .env.example .env.local

# Start development server
npm run dev
```

The app will be available at **http://localhost:3000**

## Environment Configuration

### .env.local Setup

Copy `.env.example` to `.env.local` and update values:

```bash
cp .env.example .env.local
```

**Key variables**:

```env
# IMPORTANT: Change in production
AUTH_SECRET=your-secure-random-jwt-secret

# Application URLs (usually don't need to change for local dev)
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

**Generate secure AUTH_SECRET**:
```bash
# On Linux/Mac
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

## Demo Accounts

Three accounts available for testing:

| Role  | Email                      | Password | Notes         |
|-------|----------------------------|----------|---------------|
| Admin | admin@freshfruit.com      | 2        | Full access   |
| User  | nguyenvana@example.com   | 1        | Customer only |
| User  | tranthib@example.com     | hashed   | Customer only |

**Login flow**:
1. Go to http://localhost:3000/login
2. Enter credentials from table above
3. Admin redirects to `/admin`, users redirect to `/`

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (user)/            # User pages (cart, account, checkout)
│   ├── (dashboard)/       # Admin pages
│   └── api/               # API routes
├── components/            # React components
├── lib/                   # Shared utilities
│   ├── auth.ts           # Authentication logic
│   └── db.ts             # Database adapter (uses mock data)
├── data/                 # Mock data
│   ├── mockData.ts       # Source of truth
│   └── mockDb.ts         # In-memory database
├── store/                # Zustand global state
├── types/                # TypeScript definitions
└── middleware.ts         # Route protection middleware

docs/
├── README.md            # Project overview
├── ARCHITECTURE.md      # Tech stack details
├── API_SPEC.md         # API documentation
├── MIDDLEWARE.md       # Route protection guide
└── SPRINT_*.md         # Sprint progress reports

```

## Database

**Important**: This project uses **mock data only** (no SQL database needed).

All data comes from:
- **Source**: `src/data/mockData.ts` (30 products, 3 users, 5 orders)
- **Adapter**: `src/lib/db.ts` (converts SQL-like queries to mock data)
- **Runtime**: `src/data/mockDb.ts` (in-memory store with `structuredClone` isolation)

**Data persistence**:
- ✅ Cart: Persists to localStorage (survives page refresh)
- ✅ Orders: In-memory only (lost on server restart)
- ✅ Products: In-memory only (lost on server restart)

To change mock data:
1. Edit `src/data/mockData.ts`
2. **Restart server** with `npm run dev` (not just browser refresh)

## Scripts

```bash
# Development
npm run dev              # Start dev server on port 3000

# Building
npm run build            # Build for production
npm start                # Start production server

# Testing & Quality
npm run test             # Run unit tests (Vitest)
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
npm run format:check     # Check formatting without changes

# Other
npm run type-check       # TypeScript type checking
npm run test:coverage    # Test coverage report
```

## Common Tasks

### Change Admin Password

Edit `src/data/mockData.ts`:

```typescript
// Find this user
{ id: 'U001', name: 'Admin', email: 'admin@freshfruit.com', role: 'admin', password: '2' }

// Change password field, then restart server
```

### Add New Product

Edit `src/data/mockData.ts` in the `products` array:

```typescript
{
  productId: 'P031',
  productName: 'Your Fruit Name',
  description: 'Description',
  price: 50000,
  stock: 100,
  origin: 'Vietnam',
  weight: '1kg',
  imageUrl: 'https://example.com/image.jpg',
  status: 'normal',
  discountPercent: 0,
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date(),
}
```

Then restart the server.

### Clear Data / Reset to Default

1. Delete `node_modules/.vite` cache
2. Delete `.next` build cache
3. Run `npm run dev` to restart with fresh mock data

## Troubleshooting

### Issue: Port 3000 already in use
```bash
# Solution: Kill the process using port 3000
# Windows (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# Then restart
npm run dev
```

### Issue: Changes to mockData.ts not showing
```bash
# Browser refresh is not enough. Must restart server:
# Kill current dev server (Ctrl+C)
npm run dev
```

### Issue: Login fails
1. Check that account exists in `src/data/mockData.ts`
2. Verify credentials match exactly (case-sensitive)
3. Check browser console for error messages
4. Clear browser cookies: DevTools → Application → Cookies → Clear

### Issue: Admin routes not protected
1. Verify `src/middleware.ts` exists
2. Check that you're logged in as admin
3. Restart dev server
4. Check browser console for redirect logs

## Next Steps

- Read [ARCHITECTURE.md](./ARCHITECTURE.md) for tech stack details
- Read [API_SPEC.md](./API_SPEC.md) for API endpoint documentation
- Read [MIDDLEWARE.md](./MIDDLEWARE.md) for route protection details
- Check [SPRINT reports](./SPRINT_1.md) for feature progress

## Support

For issues or questions:
1. Check the relevant documentation file
2. Look in browser DevTools Console for errors
3. Verify environment configuration in `.env.local`
4. Check that server was restarted after changes
