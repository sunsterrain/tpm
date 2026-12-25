// Bundles one application module so a plain Node test can call it.
// `stubs` maps the end of an import path to replacement source, for storage and browser modules a test does not need.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

export async function loadSource(file, stubs = {}) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "load-source-"));
  const outfile = path.join(folder, "module.mjs");
  try {
    await build({
      entryPoints: [path.resolve("source", file)],
      outfile,
      bundle: true,
      format: "esm",
      platform: "node",
      jsx: "automatic",
      logLevel: "silent",
      banner: { js: 'import { createRequire as __createRequire } from "node:module"; const require = __createRequire(import.meta.url);' },
      plugins: [
        {
          name: "stubs",
          setup(builder) {
            builder.onResolve({ filter: /.*/ }, ({ path: wanted }) => {
              const key = Object.keys(stubs).find((end) => wanted.endsWith(end));
              return key ? { path: key, namespace: "stub" } : undefined;
            });
            builder.onLoad({ filter: /.*/, namespace: "stub" }, ({ path: key }) => ({ contents: stubs[key], loader: "jsx", resolveDir: path.resolve("source") }));
          },
        },
      ],
    });
    return await import(pathToFileURL(outfile).href);
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
}
