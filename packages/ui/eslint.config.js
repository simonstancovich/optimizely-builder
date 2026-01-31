import baseConfig from "../config/eslint.base.js";
import tseslint from "@typescript-eslint/parser";

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...baseConfig,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tseslint,
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      // React-specific rules can be added here
      // Note: React-specific plugins would need to be installed separately
      // For now, we rely on TypeScript for type checking
    },
  },
];
