const assert = require("node:assert/strict");
const path = require("node:path");
const { test } = require("node:test");
const { electronActions } = require("vite-plugin-electron-actions");

test("the CommonJS build transforms a function-level action", () => {
  const { renderer } = electronActions({ files: ["**/*.ts"] });
  const result = renderer.transform.handler(
    'export async function ping() { "use node"; return "pong"; }',
    path.resolve("actions.ts"),
  );

  assert.ok(result);
  assert.match(result.code, /window\.\$\$vitePluginElectronActions/);
  assert.doesNotMatch(result.code, /return "pong"/);
});
