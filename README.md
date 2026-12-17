# Gym Management: Front-end

Vue 3, Vue Router, Axios and Tailwind CSS. Start the **back-end first**.

```bash
npm install
npm run dev               # http://localhost:5173
```

Requests to `/api` are forwarded to `http://localhost:4000` (see `vite.config.js`).
If the API is hosted elsewhere, set `VITE_API_URL` (for example in a `.env` file) before building.

Gym name, address, currency and main photo are in `src/config.js`.
