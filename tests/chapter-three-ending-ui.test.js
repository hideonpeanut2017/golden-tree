const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { pathToFileURL } = require("node:url");

function findBrowser() {
  return [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ].find((candidate) => fs.existsSync(candidate));
}

test("the cemetery golden tree accepts the bird and reaches the final screen", {
  skip: !findBrowser(),
}, () => {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-final-"));
  const harness = pathToFileURL(
    path.join(__dirname, "chapter-three-ending-ui-harness.html"),
  ).href;

  try {
    const run = spawnSync(
      browser,
      [
        "--headless=new",
        "--no-sandbox",
        "--disable-gpu",
        "--disable-gpu-compositing",
        "--disable-dev-shm-usage",
        "--in-process-gpu",
        "--use-gl=swiftshader",
        "--allow-file-access-from-files",
        "--virtual-time-budget=15000",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 26000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return the final ending state.");
    const state = JSON.parse(decodeURIComponent(match[1]));

    assert.equal(state.treeVisible, true);
    assert.match(state.memoryText, /鸟儿停在/);
    assert.equal(state.birdRemoved, true);
    assert.equal(state.gildingStarted, true);
    assert.match(state.gildingTransition, /2\.4s/);
    assert.equal(state.flyingStarted, true);
    assert.equal(state.flightDuration, "7.8s");
    assert.match(state.finalDialogue, /奇异而巨大的喜悦/);
    assert.equal(state.finalScreenVisible, true);
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
});
