import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const docsRoot = path.resolve(scriptDirectory, "../client/src/docs");
const deepRelativeImport = /from\s+["']\.\.\//;
const fencedCode = /```(?:ts|typescript|tsx)\s*\n([\s\S]*?)```/g;

async function collectMdxFiles(directory) {
  const entries = await import("node:fs/promises").then(({ readdir }) =>
    readdir(directory, { withFileTypes: true })
  );
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collectMdxFiles(entryPath)));
    else if (entry.isFile() && entry.name.endsWith(".mdx"))
      files.push(entryPath);
  }

  return files.sort();
}

const failures = [];
const files = await collectMdxFiles(docsRoot);

for (const filePath of files) {
  const source = await readFile(filePath, "utf8");
  let match;
  let blockNumber = 0;

  while ((match = fencedCode.exec(source)) !== null) {
    blockNumber += 1;
    const code = match[1];
    const line = source.slice(0, match.index).split("\n").length;
    const result = ts.transpileModule(code, {
      compilerOptions: {
        jsx: ts.JsxEmit.ReactJSX,
        module: ts.ModuleKind.NodeNext,
        moduleResolution: ts.ModuleResolutionKind.NodeNext,
        target: ts.ScriptTarget.ES2022,
      },
      fileName: path.basename(filePath).replace(/\.mdx$/, ".ts"),
      reportDiagnostics: true,
    });

    for (const diagnostic of result.diagnostics ?? []) {
      failures.push(
        `${path.relative(process.cwd(), filePath)}:${line} block ${blockNumber}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText, " ")}`
      );
    }

    if (deepRelativeImport.test(code)) {
      failures.push(
        `${path.relative(process.cwd(), filePath)}:${line} block ${blockNumber}: use @langgraph-toolkit/* package aliases instead of deep relative imports`
      );
    }
  }
}

if (failures.length > 0) {
  console.error("MDX code example validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`MDX code example validation passed for ${files.length} files.`);
}
