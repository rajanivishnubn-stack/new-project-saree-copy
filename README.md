# Saree Shop (Demo)

This is a minimal e-commerce demo with a React (Vite) frontend and Node/Express backend.

Server (backend): /server
Client (frontend): /client

Run backend:

```bash
cd server
npm install
npm start
```

Run frontend:

```bash
cd client
npm install
npm run dev
```

The frontend expects the backend at `http://localhost:5001` (or change the URL in `CartContext.jsx` and API calls).

## Environment variables

The server uses the following (you can create a `.env` file or export them):

- `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_HOST` – MySQL connection parameters (defaults are provided for development).
- `JWT_SECRET` – secret string for signing authentication tokens.
- `EMAIL_KEY` – key used to encrypt user email addresses in the database.
- `STRIPE_SECRET_KEY` – your Stripe secret key for payments (use test key during development).
- `CLIENT_URL` – base URL of the React app (used when generating Stripe success/cancel URLs; defaults to `http://localhost:5173`).

## Database

Sequelize will automatically `sync()` the models and create the necessary tables (`users`, `sarees`, `orders`) when the server starts. If the saree table is empty it will be seeded with sample JSON data that drives the catalogue display.

Run the server with your MySQL instance running, or adjust the environment variables to match your database.
