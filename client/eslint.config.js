import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),

  {
    files: ["**/*.{js,jsx}"],

    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],

    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    rules: {
      // Ignore React 19 warnings
      "react-refresh/only-export-components": "off",

      // Disable this rule causing fetchProfile()/loadHistory() errors
      "react-hooks/set-state-in-effect": "off",

      // Show unused variables as warnings
      "no-unused-vars": "warn",
    },
  },
]);