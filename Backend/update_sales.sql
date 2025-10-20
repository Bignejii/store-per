-- Update products to add sale information
UPDATE Product SET 
  isOnSale = true,
  discountPercent = 25,
  originalPrice = price * 1.33
WHERE id IN (1, 2, 4, 5);

-- Update specific products with custom sale data
UPDATE Product SET 
  price = 89.99,
  originalPrice = 119.99,
  discountPercent = 25,
  isOnSale = true
WHERE id = 1;

UPDATE Product SET 
  price = 101.25,
  originalPrice = 135.00,
  discountPercent = 25,
  isOnSale = true
WHERE id = 2;