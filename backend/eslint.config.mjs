import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: {
        ...globals.browser, // agar front-end ham bo‘lsa
        ...globals.node     // Node.js global o'zgaruvchilari
      }
    }
  },
  pluginReact.configs.flat.recommended,
]);
