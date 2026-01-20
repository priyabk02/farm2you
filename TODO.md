# Farm2You Checkout Fix Tasks

## Backend Tasks
- [ ] 1. Add POST route `/cart/checkout` in `backend/routes/cartRoutes.js`
  - [ ] Use authMiddleware
  - [ ] Find cart by customerId (req.user.id)
  - [ ] Check if cart exists and not empty
  - [ ] Ensure customerAddress exists in cart
  - [ ] Create Order documents for cart items
  - [ ] Copy customerAddress into Order.customerAddress
  - [ ] Copy farmerAddress into Order.farmerAddress
  - [ ] Reduce Product.quantity
  - [ ] Automatically delete products with quantity <= 0
  - [ ] Clear cart after successful checkout
  - [ ] Return success message

- [ ] 2. Update order fetching security in `backend/routes/orderRoutes.js`
  - [ ] Customers see ONLY their own orders
  - [ ] Farmers see ONLY orders related to their products
  - [ ] Admin sees all (if exists)

- [ ] 3. Update invoice PDF generation
  - [ ] Show Customer Name
  - [ ] Show Customer Address (full)
  - [ ] Show Farmer Name
  - [ ] Show Farmer Address
  - [ ] Show Products
  - [ ] Show Total Amount

- [ ] 4. Allow Farmers to BUY products (role logic)
  - [ ] Do NOT block checkout based on role

## Frontend Tasks
- [ ] 5. Update Cart.jsx
  - [ ] Ensure checkout API points to `/cart/checkout`
  - [ ] Show proper success and error messages
  - [ ] After success: Clear cart UI, Redirect to orders page

## Testing
- [ ] Verify project runs without new errors
