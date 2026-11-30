import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const repoRoot = process.cwd();
const distDir = path.join(repoRoot, "dist");

/**
 * Run a git command synchronously in the target directory.
 */
function runGit(args, cwd = repoRoot, capture = false) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: capture ? ["ignore", "pipe", "pipe"] : "inherit",
  });
}

function main() {
  console.log("[publish-pages] Step 1/4: Building locally with npm run build...");
  const buildResult = spawnSync("npm run build", {
    cwd: repoRoot,
    shell: true,
    stdio: "inherit",
  });

  if (buildResult.status !== 0) {
    console.error(
      "[publish-pages] Local build failed. Fix the build errors before pushing or publishing."
    );
    process.exit(buildResult.status ?? 1);
  }

  if (!fs.existsSync(distDir)) {
    console.error("[publish-pages] Build output directory ./dist was not found.");
    process.exit(1);
  }

  const originUrl = runGit(["remote", "get-url", "origin"], repoRoot, true).trim();
  if (!originUrl) {
    console.error("[publish-pages] Could not resolve git remote 'origin'.");
    process.exit(1);
  }

  const commitMessage =
    process.argv.slice(2).join(" ").trim() || "Update app and publish to GitHub Pages";

  console.log("[publish-pages] Step 2/4: Checking git working tree...");
  const dirtyStatus = runGit(["status", "--porcelain"], repoRoot, true).trim();
  if (dirtyStatus) {
    runGit(["add", "-A"], repoRoot);
    runGit(["commit", "-m", commitMessage], repoRoot);
  } else {
    console.log("[publish-pages] Working tree clean; skipping commit.");
  }

  console.log("[publish-pages] Step 3/4: Pushing main to origin...");
  runGit(["push", "origin", "main"], repoRoot);

  const shortSha = runGit(["rev-parse", "--short", "HEAD"], repoRoot, true).trim();

  console.log("[publish-pages] Step 4/4: Publishing ./dist to gh-pages branch...");
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "gh-pages-"));
  try {
    fs.cpSync(distDir, tempDir, { recursive: true });
    fs.writeFileSync(path.join(tempDir, ".nojekyll"), "", "utf8");

    runGit(["init"], tempDir);
    runGit(["checkout", "-b", "gh-pages"], tempDir);
    runGit(["config", "user.name", runGit(["config", "user.name"], repoRoot, true).trim() || "GitHub Pages Publisher"], tempDir);
    runGit(["config", "user.email", runGit(["config", "user.email"], repoRoot, true).trim() || "noreply@users.noreply.github.com"], tempDir);
    runGit(["add", "-A"], tempDir);
    runGit(["commit", "-m", `Publish GitHub Pages from ${shortSha}`], tempDir);
    runGit(["push", "--force", originUrl, "gh-pages"], tempDir);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }

  console.log(`[publish-pages] Done! Pushed main (${shortSha}) and published gh-pages.`);
}

main();
