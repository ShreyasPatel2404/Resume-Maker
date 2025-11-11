# Blog placeholders for SPA + API integration

This project previously mounted a separate blog sub-app at `/blog`. That mount has been removed.

- Frontend blog lives inside the Vite React app via routes like `/blog`, `/blog/:idOrSlug`, etc.
- Backend blog API remains under `/api/blog` and is handled by Express routes/controllers.

You can add blog-specific client code here if you want a dedicated module boundary (e.g. local state, helpers).
