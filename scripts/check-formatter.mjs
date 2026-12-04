import { readFileSync } from "node:fs"

const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"))
const expected = read("package-lock.json").packages["node_modules/prettier"].version
let installed
try {
  installed = read("node_modules/prettier/package.json").version
} catch (error) {
  if (error.code !== "ENOENT") throw error
}
if (installed !== expected) {
  throw new Error(
    `Prettier ${expected} is required by package-lock.json; found ${installed ?? "no installation"}. Run npm ci before formatting or committing.`,
  )
}
