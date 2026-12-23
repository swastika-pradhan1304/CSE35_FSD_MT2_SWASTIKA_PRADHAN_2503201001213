# ShopEase — React + Express shopping cart

## Requirements
- Node.js 18 or newer (Node 20 LTS is a good choice)
- npm

## 1. Start the Express backend
Open a terminal:
```bash
cd react-express-shopping-cart/server
npm install
npm run dev
```
The API runs at `http://localhost:5000`.

## 2. Start the React frontend
Open a **second** terminal:
```bash
cd react-express-shopping-cart/client
npm install
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/products` | Get products |
| GET | `/products/:id` | Get one product |
| GET | `/products/search?q=phone` | Search products |
| POST | `/cart` | Add `{ "productId": 1, "quantity": 1 }` |
| GET | `/cart` | Get cart items |
| GET | `/cart/summary` | Get item count and subtotal |
| PUT | `/cart/:id` | Update `{ "quantity": 2 }` |
| DELETE | `/cart/:id` | Remove one item |
| DELETE | `/cart` | Clear cart |

Note: the requested summary path is written as `/cart /summary` in the brief; the valid endpoint implemented here is `/cart/summary` (no space).

## How it works
1. The browser React app calls only `http://localhost:5000` through `src/api.js`.
2. Express fetches product data from DummyJSON and sends it to React.
3. Express keeps cart items in a simple in-memory array for this learning/demo project.
4. Cart updates and summary calculations happen on the server.

## Important demo limitation
The cart is stored in memory, so it clears when the Express server restarts and is shared by all visitors using this server. For a real multi-user store, use a database and user/session-specific carts. This project does not process payments.

## Troubleshooting
- If the frontend cannot connect, check that the backend terminal says it is running on port 5000.
- If port 5000 is busy, set `PORT=5001` before starting the server and update `API` in `client/src/api.js`.
- Use Node 18+ because the backend uses the built-in `fetch` API.
