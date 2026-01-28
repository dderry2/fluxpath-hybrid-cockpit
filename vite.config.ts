import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import invalidCharCheck from "./vite.invalid-char-check.js";

export default defineConfig({
  plugins: [
    react(),
    invalidCharCheck()
  ]
});
