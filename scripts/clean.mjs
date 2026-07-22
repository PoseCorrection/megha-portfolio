import { rm } from "node:fs/promises";

await Promise.all([
  rm("dist", { recursive: true, force: true }),
  rm(".parcel-cache", { recursive: true, force: true }),
]);

console.log("Removed dist and Parcel cache.");
