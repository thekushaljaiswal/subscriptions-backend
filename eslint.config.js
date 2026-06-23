import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: {
        ...globals.browser, // Keeps browser globals if you are sharing configs
        ...globals.node    // Adds Node.js globals like 'process', '__dirname', etc.
      }
    }
  },
]);