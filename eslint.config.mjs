export default [
  { ignores: ["node_modules/**"] },
  {
    files: ["**/*.mjs"],
    languageOptions: { ecmaVersion: "latest", sourceType: "module" },
    rules: {
      "no-unused-vars": "error",
      "no-unreachable": "error",
      eqeqeq: "error",
      curly: "error",
    },
  },
];
