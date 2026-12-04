import { build } from "esbuild";
import { mkdirSync, cpSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { gzipSync } from "node:zlib";

// Use the same React screens and guide as the hosted Next.js application.
const bundle = await build({
  stdin: {
    contents:
      "import {createRoot} from 'react-dom/client'; import Home from './app/page'; createRoot(document.getElementById('app')).render(<Home/>);",
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  bundle: true,
  platform: "browser",
  format: "iife",
  minify: true,
  write: false,
  jsx: "automatic",
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env.NEXT_PUBLIC_PORTABLE": '"1"',
  },
});
const script = gzipSync(bundle.outputFiles[0].text).toString("base64");
mkdirSync("dist", { recursive: true });

// Publish readable HTML for deep links, including when the browser runs no JS.
const generator = "dist/render-guides.cjs";
await build({
  entryPoints: ["scripts/portable-pages.jsx"], outfile: generator,
  platform: "node", bundle: true, format: "cjs", jsx: "automatic",
  loader: { ".css": "text" }, packages: "external",
});
try {
  execFileSync(process.execPath, [generator], { input: script, stdio: ["pipe", "inherit", "inherit"] });
} finally {
  unlinkSync(generator);
}
cpSync("public/rehber", "dist/rehber", { recursive: true });
