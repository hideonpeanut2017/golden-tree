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

test("chapter three opening transitions to the snowy memory window", {
  skip: !findBrowser(),
}, () => {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-ch3-"));
  const harness = pathToFileURL(
    path.join(__dirname, "chapter-three-opening-ui-harness.html"),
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
        "--virtual-time-budget=9000",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 22000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return the chapter three opening.");
    const state = JSON.parse(decodeURIComponent(match[1]));

    assert.equal(state.viewerOpen, true);
    assert.equal(state.barrenVisible, true);
    assert.equal(state.chapterCardVisible, true);
    assert.equal(state.chapterTitle, "雪落荒原");
    assert.equal(state.reviewOpeningHidden, true);
    assert.equal(state.dialogueBeforeIntro, "");
    assert.equal(state.realizationText, "明明什么都没有嘛……");
    assert.equal(state.globalDialogueHidden, true);
    assert.equal(state.closeHiddenDuringOpening, true);
    assert.equal(state.snowVisible, true);
    assert.equal(state.snowImageLoaded, true);
    assert.match(state.snowFirstLine, /下雪了/);
    assert.equal(state.treeVisible, true);
    assert.match(state.treeDialogue, /这就是 Ivo 所描述的黄金之树吗/);
    assert.equal(state.adultStillHidden, true);
    assert.equal(state.closeHiddenDuringMonologues, true);
    assert.equal(state.closeHiddenBeforeFinalLine, true);
    assert.equal(state.closeVisibleAfterMonologues, true);
    assert.equal(state.adultVisible, true);
    assert.equal(state.childHidden, true);
    assert.equal(state.persistedAdultAna, true);
    assert.equal(state.persistedExploreUnlocked, true);
    assert.equal(state.persistedWorld, "snowTree");
    assert.equal(state.stayedInTower, true);
    assert.equal(state.viewerHiddenAfterClose, true);
    assert.equal(state.crackOwnAnaAbsent, true);
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
});
