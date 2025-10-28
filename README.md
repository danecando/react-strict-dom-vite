# Vite

<p className="text-xl">Learn how to configure Vite to use React Strict DOM.</p>

## About Vite

[Vite](https://vite.dev) is a fast, modern build tool for web applications that is fully compatible with React Strict DOM. The instructions in the rest of this guide are tailored to Vite, but can be adapted by readers to work with other build tools.

Follow the Vite instructions on how to [create a new project](https://vite.dev/guide/#scaffolding-your-first-vite-project). Then follow the steps in the [Installation](https://github.com/facebook/react-strict-dom/blob/main/packages/website/docs/learn/01-installation.md) guide to install React Strict DOM.

## Babel configuration

Create a `babelLoader.config.js` (not `babel.config.js`) file as follows. This is used to optimize builds and enables static extraction of CSS for web. Learn how to configure the [babel-preset](https://github.com/facebook/react-strict-dom/blob/main/packages/website/docs/api/babel-preset.md) in the API docs.

```js
// babelLoader.config.js
const dev = process.env.NODE_ENV !== "production";

const config = {
  parserOpts: {
    plugins: ["typescript", "jsx"],
  },
  presets: [
    [
      "react-strict-dom/babel-preset",
      {
        debug: dev,
        dev,
        platform: "web",
        rootDir: process.cwd(),
      },
    ],
  ],
};

export default config;
```

## PostCSS configuration

[PostCSS](https://postcss.org/) is a tool for generating CSS. It's the recommended way to extract React Strict DOM styles to static CSS for web builds. `react-strict-dom/postcss-plugin` can be used to extract styles.

**Note**: The current setup does not include PostCSS configuration. While React Strict DOM will work without it, adding PostCSS is recommended for production builds as it enables static CSS extraction and better performance.

To add PostCSS support, install `postcss` and create a `postcss.config.mjs` file:

```js
// postcss.config.mjs
// Be sure to share the babel configuration between Vite and PostCSS
import babelLoader from "./babelLoader.config.js";

const config = {
  plugins: {
    "react-strict-dom/postcss-plugin": {
      include: [
        // Include source files to watch for style changes
        "src/**/*.{js,jsx,mjs,ts,tsx}",
        // List any installed node_modules that include UI built with React Strict DOM
        "node_modules/<package-name>/*.js",
      ],
      babelConfig: babelLoader,
      useLayers: true,
    },
  },
};

export default config;
```

Then create a CSS file with the `@react-strict-dom` directive and import it in your app root.

## Vite configuration

Create or edit the `vite.config.ts` file as follows:

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import babelLoader from "./babelLoader.config.js";

// Platform-specific extensions for react-strict-dom
const WEB_EXTENSIONS = [".web.js", ".web.jsx", ".web.ts", ".web.tsx"];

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
```

## Platform-specific files

React Strict DOM relies on platform-specific extensions to create platform-specific implementations of components, hooks, etc. For example, web bundles should package `*.web.js` file extensions but not `*.native.js` files. Vite handles the presence of platform-specific extensions by prepending web-specific extensions to the default resolution order:

```ts
// Platform-specific extensions for react-strict-dom
const WEB_EXTENSIONS = [".web.js", ".web.jsx", ".web.ts", ".web.tsx"];

export default defineConfig({
  // ...
  resolve: {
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
});
```

By placing web-specific extensions first, Vite will prioritize `Button.web.tsx` over `Button.tsx` when both files exist. Native extensions (`.native.js`, `.ios.js`, `.android.js`) are automatically excluded because they are never listed in the extensions array, so they won't be resolved or bundled for web builds.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then run the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.

You can start editing the page by modifying `src/App.tsx`. The page auto-updates as you edit the file.

## Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```
