
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Existing Vite deployment, served from the root on Vercel.
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    target: "es2020",
  },
});
