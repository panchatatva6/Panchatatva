import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // The CMS loads external data (Supabase / localStorage) once on mount;
      // setting state in an effect after a fetch is the sanctioned pattern here.
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);

export default eslintConfig;
