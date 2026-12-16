import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Your Render URL, with no slash at the end
const BACKEND = "https://loan-backend-z78m.onrender.com";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": { target: BACKEND, changeOrigin: true },
    },
  },
});
