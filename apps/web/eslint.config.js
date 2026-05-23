import { nextJsConfig } from "@fjkm-quebec/eslint-config/next-js";

/** @type {import("eslint").Linter.Config[]} */
export default [
  {
    ignores: ["components/calendar/**", "components/ui/**"],
  },
  ...nextJsConfig,
];
