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

function runPiggyHarness(windowSize) {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-piggy-"));
  const harness = pathToFileURL(
    path.join(__dirname, "chapter-two-piggy-ui-harness.html"),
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
        `--window-size=${windowSize}`,
        "--force-device-scale-factor=1",
        "--virtual-time-budget=4500",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 20000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return the piggy interaction state.");
    return JSON.parse(decodeURIComponent(match[1]));
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
}

for (const { label, windowSize } of [
  { label: "phone", windowSize: "390,844" },
  { label: "tablet", windowSize: "820,1180" },
]) {
  test(
    `piggy bank touch drag works at ${label} size`,
    { skip: !findBrowser() },
    () => {
      const state = runPiggyHarness(windowSize);

      assert.equal(state.coinsVisible, true);
      assert.equal(state.piggyGone, true);
      assert.equal(state.piggyTouchAction, "none");
      assert.equal(state.coinCount, "5");
      assert.equal(state.coinCountText, "×5");
    },
  );
}
