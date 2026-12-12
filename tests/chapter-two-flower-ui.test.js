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

test("the Arzadu flower can be collected during chapter two", {
  skip: !findBrowser(),
}, () => {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-flower-"));
  const harness = pathToFileURL(
    path.join(__dirname, "chapter-two-flower-harness.html"),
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
        "--virtual-time-budget=3500",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 14000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return the flower collection state.");
    const state = JSON.parse(decodeURIComponent(match[1]));

    assert.equal(state.flowerVisibleBefore, true);
    assert.equal(state.flowerbedVisibleBefore, true);
    assert.equal(state.flowerInsideFlowerbed, true);
    assert.equal(state.nearWallBand, true);
    assert.equal(state.flowerBelowAna, true);
    assert.ok(state.flowerbedZ < state.anaZ);
    assert.ok(state.flowerHotspotZ < state.anaZ);
    assert.equal(state.flowerCollected, true);
    assert.equal(state.flowerHiddenAfterCollect, true);
    assert.equal(state.flowerInInventory, true);
    assert.equal(state.inventoryItemVisible, true);
    assert.equal(state.flowerbedStillVisible, true);
    assert.equal(state.adultStillAsleep, false);
    assert.equal(state.chapterThreeExploreUnlocked, false);
    assert.equal(state.treePuzzleLocked, true);
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
});
