// Be sure to share the babel configuration between Vite and PostCSS
import babelLoader from "./babelLoader.config.js";

const config = {
  plugins: {
    "react-strict-dom/postcss-plugin": {
      include: [
        // Include source files to watch for style changes
        "src/**/*.{js,jsx,mjs,ts,tsx}",
        // List any installed node_modules that include UI built with React Strict DOM
        // "node_modules/<package-name>/*.js",
      ],
      babelConfig: babelLoader,
      useLayers: true,
    },
  },
};

export default config;
