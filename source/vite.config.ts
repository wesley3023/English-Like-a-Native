import { copyFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/** Puts the script and the styles inside index.html, so the whole tool is one file, and copies it to the top folder. */
const oneFile = (): Plugin => ({
  name: "one-file",
  enforce: "post",
  generateBundle(_options, bundle) {
    const page = bundle["index.html"];
    if (page?.type !== "asset") return;
    let html = String(page.source);
    let script = "";
    for (const [name, item] of Object.entries(bundle)) {
      if (item === page) continue;
      if (item.type === "chunk") {
        script += `<script>${item.code.replaceAll("</script", "<\\/script")}</script>`;
        html = html.replace(new RegExp(`\\s*<script[^>]*${name}[^>]*></script>`), "");
      } else if (name.endsWith(".css")) {
        const style = `<style>${String(item.source)}</style>`;
        html = html.replace(new RegExp(`<link[^>]*${name}[^>]*>`), () => style);
      } else this.error(`${name} would be a second file`);
      delete bundle[name];
    }
    page.source = html.replace("</body>", () => `  ${script}\n  </body>`);
  },
  writeBundle() {
    copyFileSync("dist/index.html", "../index.html");
  },
});

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as { version: string };

export default defineConfig({
  define: { __VERSION__: JSON.stringify(version) },
  base: "./",
  plugins: [react(), tailwindcss(), oneFile()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    assetsInlineLimit: 1_000_000,
    chunkSizeWarningLimit: 2_000,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: { output: { format: "iife" } },
  },
});
