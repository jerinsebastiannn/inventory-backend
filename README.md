# Inventory Backend

A backend-only Inventory Management System using Node.js and Express with an array-based in-memory store. Built without a database.

## Features
- **Clean RESTful CRUD operations:** Add, update, delete, fetch single, and fetch all items.
- **Array-based in-memory data store:** Data is stored inside arrays in runtime memory instead of a database.
- **Query parameters filtering and searching:** Filtering by category or quantity, and searching by item name.
- **Input validation middleware & Centralized error handling:** Robust validation and organized error processing.
- **Modular MVC-like folder architecture:** Separated controllers, routers, models, and middleware.

## Requirements Checklist
- [x] Node.js + Express
- [x] Routing, Controllers, Modular Files
- [x] REST API CRUD Operations
- [x] Query Params Handling (Filters & Search)
- [x] In-Memory Array Data Structures
- [x] Validation & Error Handling Middleware
- [x] Version Control (.gitignore provided, initialize git repo manually)

## Setup and Installation
1. Initialize the project:
   `npm install`

2. Configure environment variables (create a `.env` file if not present):
   `PORT=5000`

3. Start the server
   - Development mode: `npm run dev`
   - Production mode: `npm start`

## API Endpoints Overview
Standard response format is implemented in JSON.

### Base URL: `/api/inventory`

- **GET `/api/inventory`** - Get all items (Accepts `?category=x`, `?search=y`, `?minQuantity=1`, `?maxQuantity=10` query params)
- **GET `/api/inventory/:id`** - Get a single item by ID
- **POST `/api/inventory`** - Create a new item
  - Body (JSON): `{ "name": "...", "category": "...", "quantity": 10, "price": 99.99 }`
- **PUT `/api/inventory/:id`** - Update an item
  - Body (JSON): Optional fields to update
- **DELETE `/api/inventory/:id`** - Delete an item
