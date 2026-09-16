import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Any browser request to /api/* is forwarded by the Vite dev server
    // to the Express API. React code never needs to know the port 3001.
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
