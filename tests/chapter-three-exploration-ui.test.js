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

test("adult Ana can close and reopen the snow window, then explore the past maps", {
  skip: !findBrowser(),
}, () => {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-explore-"));
  const harness = pathToFileURL(
    path.join(__dirname, "chapter-three-exploration-ui-harness.html"),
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
        "--virtual-time-budget=4000",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 16000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return chapter three exploration.");
    const state = JSON.parse(decodeURIComponent(match[1]));

    assert.equal(state.exteriorVisible, true);
    assert.equal(state.flowerInInventory, true);
    assert.equal(state.flowerCollected, true);
    assert.equal(state.viewerHiddenAfterClose, true);
    assert.equal(state.closedCrackState, false);
    assert.equal(state.reopenedCrackState, true);
    assert.equal(state.reopenedSnow, true);
    assert.equal(state.reopeningDialogueHidden, true);
    assert.equal(state.towerVisible, true);
    assert.equal(state.adultVisibleBeforeClose, true);
    assert.equal(state.adultVisibleAfterClose, true);
    assert.equal(state.adultVisibleInExterior, true);
    assert.equal(state.childHiddenAfterClose, true);
    assert.equal(state.finalAdultState, true);
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
});
