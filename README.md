# E-Commerce API (Node.js & MongoDB)

**Git-Repositry:** [https://github.com/mosmantech/E-commerce_API](https://github.com/mosmantech/E-commerce_API)

A clean and simple e-commerce platform built using Node.js and mongoDB Atals services for database.

## How to run
  ### 1.Install Dependencies
Open your terminal in the project folder and run: `npm install`

  ### 2.Set up environment variables
  Create `.env` file in the root directory and add those configrations:

```
PORT = 3000
MONGO_URI = mongodb+srv://mohammed_db_user:mohammed123@cluster0.wixp5b1.mongodb.net/?appName=Cluster0
```

  ### 3.Start server
  - Development mode

  ```
  node --watch server.js
  ```
  - Production mode

  ```
  node --watch server.js
  ```
<hr>

## Quick API Endpoints Reference
  ### 📂 1. Categories (/api/categories)
  * POST / - Create a new category.
  * GET / - Get all categories.
  * GET /:id - Get a single category by ID.
  * PUT /:id - Update a category name.
  * DELETE /:id - Delete a category.

  ### 🏷️ 2. Products (/api/products)
  * POST / - Create a product.

  * GET / - Get all products (Supports filtering: ?minPrice=10&maxPrice=100).

  * GET /:id - Get a single product by ID.

  * PUT /:id - Update product details.

  * DELETE /:id - Delete a product.

  ### 🛒 3. Cart (/api/cart)
  * POST / - Add an item to the cart (auto-updates quantity if product exists).

  * GET / - View cart details (Requires Query: ?userId=user_123).

  * DELETE /:productId - Remove a specific product completely from the cart.

  * DELETE / - Clear the entire cart for a user.

  Developed with a global error handler and structured responses (Message first, then Data).