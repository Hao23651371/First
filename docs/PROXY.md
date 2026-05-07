# Route Protection via Proxy (src/proxy.ts)

## Overview

This project uses **Next.js Proxy** (`src/proxy.ts`) to protect admin routes and user-specific pages. The proxy runs on every request before route handlers are executed, enforcing authentication and authorization rules.

**Note**: Next.js 16+ uses the "proxy" pattern instead of the older "middleware" convention.

## Architecture

- **File**: `src/proxy.ts` - Route protection logic
- **Auth Logic**: `src/lib/auth.ts` - JWT token handling and verification
- **Auth Storage**: `auth_token` cookie (httpOnly, secure)
- **Token Type**: JWT with 24-hour expiration by default

## Protected Routes

### Admin Routes (require authentication + admin role)
```
/admin/*
├── /admin/dashboard
├── /admin/products
├── /admin/orders
├── /admin/customers
└── /admin/reports
```

**Behavior**: 
- Unauthenticated users → redirect to `/login`
- Non-admin users → redirect to `/login`

### User Protected Routes (require authentication only)
```
/account/*
/checkout/*
```

**Behavior**:
- Unauthenticated users → redirect to `/login`
- Authenticated users → allowed

### Auth Pages (login, register)
```
/login
/register
```

**Behavior**:
- Unauthenticated users → allowed (for login/register)
- Authenticated users → redirect to `/` (prevent re-login)

### Public Routes (no protection)
```
/                    (homepage)
/products            (product listing)
/products/[slug]    (product detail)
/blog                (blog listing)
/blog/[id]          (blog detail)
/contact             (contact form)
/promotions          (promotions)
/api/products/*     (public product API)
/api/auth/login     (login endpoint)
/api/auth/register  (register endpoint)
```

## How the Proxy Works

1. **Request arrives** at Next.js server
2. **Proxy intercepts** based on matcher rules
3. **Extract user** from JWT cookie via `getAuthenticatedUserFromRequest()`
4. **Check route** against protection rules
5. **Redirect or allow** based on auth status and role:
   - `NextResponse.redirect()` → browser navigates to new URL
   - `NextResponse.next()` → request continues to handler
   - `NextResponse.json()` → return error response (for APIs)
6. **Request continues** to page handler or API route (if allowed)

## Configuration

### Demo Accounts

Three accounts available by default (from `src/data/mockData.ts`):

| Role  | Email                      | Password | Access Level      |
|-------|----------------------------|----------|------------------|
| Admin | admin@freshfruit.com      | 2        | Full admin panel  |
| User  | nguyenvana@example.com   | 1        | Browse & checkout |
| User  | tranthib@example.com     | hashed   | Browse & checkout |

**Login flow**:
1. Go to http://localhost:3000/login
2. Enter credentials from table above
3. Admin redirects to `/admin`, users redirect to `/`

### Environment Variables

Set in `.env.local`:

```env
# JWT Secret - change to secure value in production
AUTH_SECRET=your-super-secret-jwt-key-change-in-production

# Session configuration
SESSION_EXPIRE_SECONDS=86400  # 24 hours default

# Application URLs
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

**Generate secure AUTH_SECRET**:
```bash
# Linux/Mac
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

### Proxy Matcher Configuration

The proxy only runs on these routes (from `export const config` in `src/proxy.ts`):

```typescript
matcher: [
  '/admin/:path*',       // Admin pages
  '/account/:path*',     // User account pages
  '/checkout/:path*',    // Checkout flow
  '/login',              // Login page
  '/register',           // Register page
  '/api/admin/:path*',   // Admin APIs
  '/api/orders/:path*',  // Orders APIs
]
```

This ensures the proxy only runs where needed, improving performance by skipping static assets, images, and public routes.

## Request Flow Examples

### Example 1: Unauthenticated User Accesses Admin

```
Browser: GET /admin/dashboard
  ↓
Proxy intercepts (matches /admin/:path*)
  ↓
getAuthenticatedUserFromRequest() → null (no token)
  ↓
if (!currentUser) → true
  ↓
Proxy: return NextResponse.redirect('/login')
  ↓
Browser: Navigates to /login
```

### Example 2: Admin User Accesses Admin

```
Browser: GET /admin/dashboard (with auth_token cookie)
  ↓
Proxy intercepts
  ↓
getAuthenticatedUserFromRequest() → { id: 'U001', role: 'admin', ... }
  ↓
if (currentUser.role === 'admin') → true
  ↓
Proxy: return NextResponse.next()
  ↓
Request continues to /admin/dashboard handler
  ↓
Page renders admin dashboard
```

### Example 3: Non-Admin User Accesses Admin

```
Browser: GET /admin/dashboard (user role, with token)
  ↓
Proxy intercepts
  ↓
getAuthenticatedUserFromRequest() → { id: 'U002', role: 'user', ... }
  ↓
if (currentUser.role !== 'admin') → true
  ↓
Proxy: return NextResponse.redirect('/login')
  ↓
Browser: Navigates to /login
```

### Example 4: API Call Without Auth

```
JavaScript: fetch('/api/admin/reports')
  ↓
Proxy intercepts (matches /api/admin/:path*)
  ↓
getAuthenticatedUserFromRequest() → null (no cookie)
  ↓
if (!currentUser) → true
  ↓
Proxy: return NextResponse.json(
  { message: 'Unauthorized' },
  { status: 401 }
)
  ↓
JavaScript: Receives error response
```

## API Route Protection

All API endpoints are protected by the proxy:

| Route | Method | Auth Required | Role Required | Returns |
|-------|--------|---|---|---------|
| `/api/admin/*` | Any | Yes | admin | 401 if no auth, 403 if not admin |
| `/api/orders/*` | Any | Yes | none | 401 if no auth |
| `/api/products` | GET | No | - | Public product list |
| `/api/products/search` | GET | No | - | Public search results |
| `/api/auth/login` | POST | No | - | Token + user data |
| `/api/auth/register` | POST | No | - | Token + user data |
| `/api/auth/logout` | POST | No | - | Clears auth |

## Development & Testing

### Test Protected Routes

```bash
# Test 1: Access admin page without login
curl http://localhost:3000/admin
# Expected: HTTP 307 redirect to /login

# Test 2: Access API without token
curl http://localhost:3000/api/admin/reports
# Expected: HTTP 401 with { message: 'Unauthorized' }

# Test 3: Access public API (no auth)
curl http://localhost:3000/api/products
# Expected: HTTP 200 with product list

# Test 4: Login then access admin
# First log in via UI to get auth_token cookie
# Browser will automatically send cookies on same origin
```

### Debugging Proxy

Add temporary debug logging:

```typescript
// In src/proxy.ts
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const currentUser = await getAuthenticatedUserFromRequest(request);
  
  // Debug log
  console.log('[PROXY]', pathname, 'User:', currentUser?.role);
  
  // ... rest of proxy logic
}
```

Check in browser console:

```javascript
// View auth cookie
document.cookie  // Look for auth_token

// Check token value (for debugging)
document.cookie.split('; ').find(row => row.startsWith('auth_token'))
```

Check in DevTools Network tab:
- Look for redirect responses (307, 302)
- Check for `Set-Cookie` headers when logging in
- Inspect request cookies sent with each request

## Common Issues & Solutions

### Issue: Unauthenticated users can access /admin

**Cause**: JWT token is missing, invalid, or verification failed

**Solution**:
```bash
# 1. Clear all cookies and log in again
# DevTools → Application → Cookies → Remove auth_token

# 2. Check browser console for errors
# Look for auth verification messages

# 3. Verify AUTH_SECRET in .env.local
# Should match the value used for token signing
```

### Issue: Infinite redirect loop

**Symptoms**: Page keeps redirecting (ERR_TOO_MANY_REDIRECTS)

**Causes**:
- `/login` page itself is protected (prevents access)
- Token validation throws error
- Redirect target is also protected

**Solution**:
- Verify `/login` and `/register` are NOT protected
- Add debug log to catch validation errors
- Check proxy.ts logic for redirect loops

### Issue: API requests fail with 401

**Symptoms**: API calls return 401 even when logged in

**Causes**:
- Browser not sending auth cookie with request
- Token expired
- CORS issue with credentials

**Solution**:
```javascript
// Make sure to send credentials with fetch
fetch('/api/admin/reports', {
  credentials: 'include',  // Critical!
  headers: {
    'Content-Type': 'application/json',
  },
})
```

### Issue: Changes to mock data not showing after login

**Solution**: Restart server (Ctrl+C then `npm run dev`)
- Proxy only protects routes, doesn't affect data
- See [SETUP.md](./SETUP.md) for data refresh troubleshooting

## Future Enhancements

1. **Refresh Token Flow**: Auto-refresh tokens before expiry
2. **Fine-Grained Roles**: Support manager, staff, support roles
3. **API Key Auth**: Machine-to-machine authentication
4. **Two-Factor Auth**: Additional security for admin accounts  
5. **Rate Limiting**: Prevent brute force attempts
6. **Audit Logging**: Track admin actions
7. **Session Management**: Allow logout from all devices
8. **Remember Me**: Extended session option
