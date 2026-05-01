# Cart System Refactor (May 2026)

## Overview
Refactored the cart system to properly handle item quantities and persistence.

### Key Changes

#### 1. **CartItem Type** (`src/data/gio-hang/du-lieu-gio-hang.ts`)
- Changed `quantity` from optional (`quantity?: number`) to **required** (`quantity: number`)
- All cart items now always have a valid quantity >= 1

#### 2. **Store Refactor** (`src/store/store.ts`)
New features:
- **Merge logic**: When adding the same product (same `id` + `source`), the quantity increments instead of creating a duplicate
- **Update/Remove actions**: `updateItemQuantity()` and `removeItem()` for cart management
- **localStorage persistence**: Cart state auto-saves and rehydrates on app load (client-side only)
- **Calculated cartCount**: Always accurate sum of all item quantities across cart

Actions available:
- `addSanPhamItem(item)` — Add or merge product to cart
- `addKhuyenMaiItem(item)` — Add or merge promotion to cart  
- `updateItemQuantity(id, source, quantity)` — Update quantity, enforces min qty = 1
- `removeItem(id, source)` — Remove item from cart
- `clearCart()` — Clear all items
- `hydrate()` — Restore cart from localStorage (called in app root layout)

#### 3. **Data Creator** (`src/data/gio-hang/san-pham/du-lieu-cart-trang-san-pham.ts`)
- Now accepts optional `quantity` parameter: `taoDuLieuCartTrangSanPham(product, quantity?)`
- Defaults to 1 if not provided, enforces min qty = 1

#### 4. **Product Pages** Updated
- `src/app/products/[slug]/page.tsx` — Product detail now passes quantity to creator
- `src/app/products/page.tsx` — Product list cards use updated helper

#### 5. **Cart UI Enhancements** (`src/app/(user)/cart/page.tsx`)
New features:
- Quantity increment/decrement buttons for each item
- Remove item button
- Display both item count and total quantity in summary
- Corrected subtotal calculation using item.quantity

#### 6. **Hydration** (`src/app/layout.tsx`, `src/components/app/HydrateStore.tsx`)
- New `HydrateStore` component runs on client mount to restore cart from localStorage
- Safe SSR checks (`typeof window !== 'undefined'`)

### Usage Examples

**Add item with quantity 2:**
```typescript
const item = taoDuLieuCartTrangSanPham(product, 2);
addSanPhamItem(item);
```

**Merge same item (quantity increases):**
```typescript
addSanPhamItem(taoDuLieuCartTrangSanPham(product, 2));
addSanPhamItem(taoDuLieuCartTrangSanPham(product, 3));
// Result: 1 item in cart with quantity 5
```

**Update quantity:**
```typescript
updateItemQuantity(productId, 'san-pham', 10);
```

**Remove item:**
```typescript
removeItem(productId, 'san-pham');
```

### Testing
Unit tests in `src/store/store.test.ts` cover:
- Adding items with quantity
- Merging same items
- Default quantity behavior
- Multiple different items
- Updating quantity
- Removing items
- Clearing cart
- cartCount calculation

Run with: `npm test` (requires Jest to be set up)

### Browser Persistence
- Cart is saved to `localStorage` with key `fruit_store_cart`
- Persists across browser sessions
- Auto-loads on app startup via `hydrate()` action
- Client-side only (server renders with empty cart initially)

### Behavior Examples

**Scenario 1: User adds 2 apples**
1. Header badge: `+2` (shows total qty)
2. Cart shows 1 line item with qty = 2, subtotal = price × 2

**Scenario 2: User adds same apple 3 more times**
1. Header badge: `+5` (updated)
2. Cart shows 1 line item with qty = 5

**Scenario 3: User clicks quantity -1 button**
1. Item qty updates to 4
2. All totals recalculate
3. Cart persisted

### Migration Notes
- Old `setCartCount()` action removed (now calculated automatically)
- All cart mutations now properly update `cartCount`
- Existing code using `cartItems` and `cartCount` continues to work
- No breaking changes to component APIs (Header, ProductCard, etc.)

### Future Improvements
1. Server-side persistence (requires user auth)
2. Variant support (size/weight as part of merge key)
3. Cart API endpoints for sync across devices
4. Analytics for abandoned carts
