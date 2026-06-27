#!/usr/bin/env node
/**
 * Bump patch version in package.json before VSIX build.
 * Usage: node scripts/bump-version.mjs
 */
import fs from "node:fs"
import path from "node:path"

const packageJsonPath = path.join(process.cwd(), "package.json")
const pkg = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"))

const [major, minor, patch] = pkg.version.split(".").map(Number)
const newVersion = `${major}.${minor}.${patch + 1}`

pkg.version = newVersion
fs.writeFileSync(packageJsonPath, JSON.stringify(pkg, null, "\t") + "\n")

console.log(`Version bumped: ${pkg.version} → ${newVersion}`)
