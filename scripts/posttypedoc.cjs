const { copyFileSync } = require("node:fs");

copyFileSync(
  "origin/ImportMeta.md",
  "docs/api/reference/00__web/namespaces/ImportMeta.md",
);
