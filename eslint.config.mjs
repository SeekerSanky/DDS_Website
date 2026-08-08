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
    // Build output moved here off the damaged .next path — see next.config.ts.
    ".next-build/**",
    // Quarantined dependency tree. Files inside hit I/O errors on this volume,
    // so it could not be deleted or moved. Remove this line once it is gone.
    "node_modules.corrupt.*/**",
  ]),
]);

export default eslintConfig;
