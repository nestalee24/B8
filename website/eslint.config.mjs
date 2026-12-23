import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Apostrophes are normal in copy; still catch stray > and }.
  { rules: { "react/no-unescaped-entities": ["error", { forbid: [">", "}"] }] } },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Third-party MetalForge effects, kept as shipped.
    "vendor/metalforge/pixelsite/**",
    "public/vendor/**",
  ]),
]);

export default eslintConfig;
