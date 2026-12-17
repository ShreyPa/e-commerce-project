import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // Forward API calls to the Express backend so the frontend and backend
    // share one origin. That keeps the sameSite=strict auth cookie working
    // without any CORS setup.
    proxy: {
      "/api": "http://localhost:5001",
    },
  },
});
