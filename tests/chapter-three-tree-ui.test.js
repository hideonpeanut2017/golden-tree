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

test("two leaves and the Arzadu flower restore the golden tree in the browser", {
  skip: !findBrowser(),
}, () => {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-tree-"));
  const harness = pathToFileURL(
    path.join(__dirname, "chapter-three-tree-ui-harness.html"),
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
        "--virtual-time-budget=10000",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 22000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return the golden tree state.");
    const state = JSON.parse(decodeURIComponent(match[1]));

    assert.equal(state.crackParentIsSceneShell, true);
    assert.equal(state.crackViewerCount, 1);
    assert.equal(state.inventoryParentIsGameShell, true);
    assert.equal(state.crackMatchesScene, true);
    assert.equal(state.crackAvoidsInventory, true);
    assert.equal(state.inventoryUnobstructed, true);
    assert.equal(state.inventoryZIndex, "2");
    assert.match(state.crackBackdropFilter, /blur\(7px\)/);
    assert.equal(state.inventoryBackdropFilter, "none");
    assert.equal(state.inventoryFilter, "none");
    assert.equal(state.gameShellBackdropFilter, "none");
    assert.equal(state.gameShellFilter, "none");
    assert.equal(state.sceneIsolation, "isolate");
    assert.equal(state.ariaModal, "false");
    assert.equal(state.ghostFollowedPointer, true);
    assert.equal(state.wrongDropPreservedItem, true);
    assert.equal(state.treeFitsFrame, true);
    assert.equal(state.treeHotspotsClickable, true);
    assert.ok(
      Math.abs(state.leftCanopyScale - 1.8) < 0.05,
      `left canopy scale was ${state.leftCanopyScale}`,
    );
    assert.ok(
      state.rightCanopyScale >= 2.15,
      `right canopy scale was ${state.rightCanopyScale}`,
    );
    assert.ok(
      state.rightCanopyTranslateY < -5,
      `right canopy Y offset was ${state.rightCanopyTranslateY}`,
    );
    assert.match(state.firstDialogue, /枝头终于有了一些光泽/);
    assert.match(state.secondDialogue, /为什么还是没有光芒/);
    assert.match(state.finalDialogue, /他看到的世界/);
    assert.equal(state.bothCanopies, true);
    assert.equal(state.leavesRemoved, true);
    assert.equal(state.flowerRemoved, true);
    assert.equal(state.restored, true);
    assert.equal(state.closeHiddenDuringFirstDialogue, true);
    assert.equal(state.closeVisibleAfterFirstDialogue, true);
    assert.equal(state.closedLeftLeaves, true);
    assert.equal(state.closedViewer, false);
    assert.equal(state.leftCanopyPreserved, true);
    assert.equal(state.reopeningHasNoDialogue, true);
    assert.equal(state.closeHiddenWhileTreeFinishes, true);
    assert.equal(state.cemeteryVisible, true);
    assert.equal(state.cemeteryTreeVisible, true);
    assert.equal(state.viewerHiddenAtEnd, true);
    assert.equal(state.blackoutHidden, true);
    assert.equal(state.adultAnaVisible, true);
    assert.equal(state.finalEndingStarted, true);
    assert.equal(state.finalAdultAna, true);
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
});
