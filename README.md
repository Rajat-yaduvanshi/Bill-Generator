# Shri Durga Ice and Chilling Plant — website

Static marketing site with admin billing entry (demo client-side auth).

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. To allow other devices on your LAN, bind the dev server to all interfaces (example):

```bash
npx next dev -H 0.0.0.0 -p 3000
```

## Build

```bash
npm run build
npm start
```

Admin demo credentials are configured in `src/lib/auth/admin-config.ts`.
