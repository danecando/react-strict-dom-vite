import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import babelLoader from "./babelLoader.config.js";

// Platform-specific extensions for react-strict-dom
const WEB_EXTENSIONS = [".web.js", ".web.jsx", ".web.ts", ".web.tsx"];

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: babelLoader,
      // Exclude node_modules EXCEPT react-strict-dom
      // react-strict-dom ships with untransformed stylex.create calls that need babel transformation
      exclude: /node_modules\/(?!react-strict-dom)/,
    }),
  ],
  resolve: {
    // Prioritize web-specific extensions over generic ones
    // This ensures .web.tsx is resolved before .tsx for web builds
    extensions: [
      ...WEB_EXTENSIONS,
      ".mjs",
      ".js",
      ".mts",
      ".ts",
      ".jsx",
      ".tsx",
      ".json",
    ],
  },
  optimizeDeps: {
    // Don't pre-bundle these packages - they need Babel transformation
    exclude: ["react-strict-dom"],
  },
});
