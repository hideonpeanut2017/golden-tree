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

test("the crack shows the barren plain and starts chapter three", {
  skip: !findBrowser(),
}, () => {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-ending-"));
  const harness = pathToFileURL(
    path.join(__dirname, "chapter-two-ending-ui-harness.html"),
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
        "--virtual-time-budget=6500",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 18000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return the chapter ending state.");
    const state = JSON.parse(decodeURIComponent(match[1]));

    assert.equal(state.viewerVisible, true);
    assert.equal(state.chapterCardVisible, true);
    assert.equal(state.chapterTitle, "雪落荒原");
    assert.equal(state.dialogueBeforeIntro, "");
    assert.equal(state.imageLoaded, true);
    assert.equal(state.closeHidden, true);
    assert.equal(state.viewTextRemoved, true);
    assert.equal(state.interactionNoteHidden, true);
    assert.equal(state.globalDialogueHidden, true);
    assert.equal(state.viewerHiddenAfterClose, false);
    assert.equal(state.savedCrackOpen, true);
    assert.equal(state.savedWorld, "barren");
    assert.equal(state.stayedInTower, true);
    assert.equal(state.childAnaVisible, true);
    assert.equal(state.realizationSpeaker, "ANA");
    assert.equal(state.realizationText, "明明什么都没有嘛……");
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
});
