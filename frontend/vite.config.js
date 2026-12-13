import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this repository under /Portal-CPS-Web/.
// Vercel serves the frontend from the domain root.
const base = process.env.GITHUB_ACTIONS === "true" ? "/Portal-CPS-Web/" : "/";

export default defineConfig({
  base,
  plugins: [react()],
  server: { host: "0.0.0.0" },
});
