# Cart Refactor - Manual Verification Guide

## Quick Verification Steps

### 1. **Test: Add Item with Quantity 2**
1. Navigate to any product detail page (`/products/[id]`)
2. Click the `+` button to set quantity to 2
3. Click "Thêm vào giỏ" (Add to Cart)
4. ✅ Check header: Badge should show `2` (not 1)
5. ✅ Navigate to `/cart`: Show 1 line item, quantity displays as `2`, subtotal = price × 2

### 2. **Test: Add Same Product Again (Merge)**
1. From the same product detail page, set quantity to 3
2. Click "Thêm vào giỏ" again
3. ✅ Check header badge: Should now show `5` (not 6)
4. ✅ Navigate to `/cart`: Still shows 1 line item, quantity now `5`, subtotal = price × 5

### 3. **Test: Quantity Controls in Cart**
1. In cart page, for the item with qty 5:
2. Click the `-` button twice → Quantity becomes `3`, subtotal updates, badge shows `3` ✅
3. Click the `+` button → Quantity becomes `4`, all updates ✅

### 4. **Test: Remove Item**
1. In cart page, click the "Xóa" button on any item
2. ✅ Item disappears from cart
3. ✅ Header badge updates correctly
4. ✅ Totals recalculate

### 5. **Test: Persistence**
1. Add some items to cart
2. Note the badge count
3. Refresh the page (F5)
4. ✅ Cart items are still there with same quantities
5. Close browser completely and reopen the app
6. ✅ Cart still persists (loaded from localStorage)

### 6. **Test: Multiple Different Products**
1. Add product A with qty 2
2. Add product B with qty 3
3. ✅ Header badge shows `5` (total)
4. ✅ Cart shows 2 line items
5. ✅ "Số mặt hàng" = 2, "Tổng số lượng" = 5

### 7. **Test: Clear Cart**
1. Add some items
2. Click "Xóa giỏ" button in cart page header
3. ✅ All items removed
4. ✅ Badge shows `0`
5. ✅ Cart shows empty message

### 8. **Test: Add from Product List**
1. Go to `/products` (list view)
2. Click cart icon on a product card (should have `e.stopPropagation()` so no navigation)
3. ✅ Item added to cart with quantity 1
4. ✅ Does NOT navigate away from page
5. ✅ Badge updates

## Expected Behaviors

| Action | Before | After |
|--------|--------|-------|
| Add qty 2 apple | Badge: 0 | Badge: 2 |
| Add qty 3 same apple | Badge: 2, Cart: 1 item (qty 2) | Badge: 5, Cart: 1 item (qty 5) |
| Click `-` once | Badge: 5, Cart: qty 5 | Badge: 4, Cart: qty 4 |
| Click `+` once | Badge: 4, Cart: qty 4 | Badge: 5, Cart: qty 5 |
| Click Remove | Badge: 5 | Badge: 0 |
| Page refresh | Cart persists | Cart persists ✅ |

## Key Calculations

**Badge shows:** Sum of all item quantities across entire cart
```
cartCount = item1.qty + item2.qty + item3.qty + ...
```

**Cart summary shows:**
- "Số mặt hàng" = Number of distinct line items (cartItems.length)
- "Tổng số lượng" = Sum of all quantities (like badge)
- "Tạm tính" = Sum of (price × quantity) for all items

## Code Locations for Reference

| Feature | File |
|---------|------|
| Store logic & merge | `src/store/store.ts` |
| Data creator | `src/data/gio-hang/san-pham/du-lieu-cart-trang-san-pham.ts` |
| Cart page UI | `src/app/(user)/cart/page.tsx` |
| Product detail | `src/app/products/[slug]/page.tsx` |
| Product list | `src/app/products/page.tsx` |
| Header badge | `src/components/user/Header.tsx` (no change needed) |
| Hydration | `src/components/app/HydrateStore.tsx` |
| Root layout | `src/app/layout.tsx` |

## Type Safety

Run type checking:
```bash
npm run typecheck
```

Expected pre-existing errors (not related to cart refactor):
- API route Next.js 16 async params (in validator.ts)
- Missing `@types/mssql`
- Some missing Property errors in other components

The cart system itself should have no TypeScript errors.

## Browser DevTools Verification

1. Open DevTools → Application → Local Storage
2. Look for key: `fruit_store_cart`
3. Value should be a JSON array of CartItem objects:
```json
[
  {
    "id": "1",
    "name": "Apple",
    "price": 10000,
    "image": "...",
    "source": "san-pham",
    "quantity": 5,
    "unit": "kg"
  }
]
```

4. After clearing cart, this key should be empty or deleted
5. After page refresh, the same items should reappear

## Troubleshooting

**Issue:** Badge still shows 1 when qty = 2 added
- Check: Cart page shows correct qty? If yes, issue is in Header component reading cartCount
- Check: Browser console for errors
- Check: HydrateStore is mounted in layout.tsx

**Issue:** Items don't persist after page refresh
- Check: localStorage key `fruit_store_cart` in DevTools
- Check: Hydrate action called (HydrateStore component in layout)
- Check: Browser has localStorage enabled

**Issue:** Can't click cart icon on product list
- Verify: `e.stopPropagation()` in onAddToCart handler in products/page.tsx

---

**All these behaviors are now implemented and should work end-to-end!** 🎉
