#!/usr/bin/env node
// Reads RefSceneRenderer.tsx and writes src/theme/refstyle/contracts.json:
// for every element type, the exact set of JSON props the renderer actually reads (el.<prop>).
// validate-reel.mjs uses it, so a prop that the renderer ignores is caught BEFORE rendering.
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = fs.readFileSync(path.join(root, "src/theme/refstyle/RefSceneRenderer.tsx"), "utf8");
const start = src.indexOf("switch (el.type)");
const body = src.slice(start, src.indexOf("default:", start));
const parts = body.split(/\n\s*case "/).slice(1);
const contracts = {};
for (const p of parts) {
  const type = p.slice(0, p.indexOf('"'));
  const props = new Set([...p.matchAll(/\bel\.(\w+)/g)].map((m) => m[1]));
  contracts[type] = { props: [...props].sort() };
}
fs.writeFileSync(path.join(root, "src/theme/refstyle/contracts.json"), JSON.stringify(contracts, null, 2) + "\n");
console.log(`contracts.json: ${Object.keys(contracts).length} element types`);
