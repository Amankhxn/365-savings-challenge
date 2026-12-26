# 365 Savings Challenge

Save ₹1 to ₹365, one number at a time. Target: ₹66,795.

## Requirements
Node.js 20.19+ or 22.12+ (check with `node -v`).

## Run
```bash
npm install
npm run dev
```
Open http://localhost:5173

Production build:
```bash
npm run build
npm run preview
```

## Dependencies (all installed by `npm install`)
- Runtime: react, react-dom, idb, lucide-react
- Dev: vite, @vitejs/plugin-react, typescript, tailwindcss, @tailwindcss/vite, @types/react, @types/react-dom

## Your data
- Stored in IndexedDB, in this browser on this device only. It does not sync.
- Clearing browser/site data deletes it. Private/incognito windows don't keep it.
- Data is tied to the address. `localhost:5173`, `127.0.0.1:5173` and a deployed URL
  each have separate data. To move, export on one and import on the other.
- Export a backup regularly (gear icon).
