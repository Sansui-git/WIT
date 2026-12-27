/**
 * Lets `node --test` load the site's own files as Next does: "@/..." and extensionless imports, .tsx and CSS modules.
 * Import this first in a test, then load the file under test with `await import(...)`.
 */
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const root = pathToFileURL(`${process.cwd()}/`);

registerHooks({
  resolve(specifier, context, next) {
    // Next's own entry files need their ending here, as Node asks for it and Next's bundler does not.
    if (specifier === "next/server" || specifier === "next/link") return next(`${specifier}.js`, context);
    const local = specifier.startsWith("@/")
      ? new URL(specifier.slice(2), root)
      : /^\.\.?\//.test(specifier) && !context.parentURL?.includes("/node_modules/")
        ? new URL(specifier, context.parentURL)
        : null;
    if (!local) return next(specifier, context);
    const extension = ["", ".ts", ".tsx"].find((e) => existsSync(fileURLToPath(local) + e)) ?? "";
    return next(`${local.origin === "null" ? "file://" : local.origin}${local.pathname}${extension}${local.search}`, context);
  },
  load(url, context, next) {
    const path = url.split("?")[0];
    if (path.endsWith(".css")) return { format: "module", source: "export default {};", shortCircuit: true };
    if (!path.endsWith(".tsx")) return next(url, path.endsWith(".ts") ? { ...context, format: "module-typescript" } : context);
    const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(path), "utf8"), {
      compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});
