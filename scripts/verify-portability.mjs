import { readFile } from "node:fs/promises";
import { readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const lockPath = path.join(root, "package-lock.json");
const lockText = await readFile(lockPath, "utf8");
const lock = JSON.parse(lockText);

const badHosts = [];
for (const [packagePath, metadata] of Object.entries(lock.packages ?? {})) {
  const resolved = metadata?.resolved;
  if (!resolved || !resolved.startsWith("http")) continue;
  const host = new URL(resolved).hostname;
  if (host !== "registry.npmjs.org") {
    badHosts.push(`${packagePath || "<root>"}: ${resolved}`);
  }
}

async function collectSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectSourceFiles(fullPath));
    else if (/\.(jsx?|tsx?)$/.test(entry.name)) files.push(fullPath);
  }
  return files;
}

const sourceFiles = await collectSourceFiles(path.join(root, "src"));
const wrapperImports = [];
for (const file of sourceFiles) {
  const text = await readFile(file, "utf8");
  if (text.includes('from "motion/react"') || text.includes("from 'motion/react'")) {
    wrapperImports.push(path.relative(root, file));
  }
}

if (badHosts.length || wrapperImports.length) {
  console.error("Portability verification failed.");
  if (badHosts.length) {
    console.error("\nNon-public package URLs found:");
    for (const item of badHosts) console.error(`- ${item}`);
  }
  if (wrapperImports.length) {
    console.error("\nUnsupported motion/react wrapper imports found for this Parcel setup:");
    for (const item of wrapperImports) console.error(`- ${item}`);
  }
  process.exit(1);
}

console.log("Portability verification passed: public npm URLs and Parcel-safe animation imports.");
