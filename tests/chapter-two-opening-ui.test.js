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

test("chapter two opening cutscene and Mateo dialogue run in the browser", {
  skip: !findBrowser(),
}, () => {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-ch2-"));
  const harness = pathToFileURL(
    path.join(__dirname, "chapter-two-opening-harness.html"),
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
        "--virtual-time-budget=7500",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 20000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return the chapter two opening state.");
    const state = JSON.parse(decodeURIComponent(match[1]));

    assert.equal(state.announcementSpeaker, "LEOCADIA");
    assert.match(state.announcementText, /Ivo 病倒了/);
    assert.equal(state.keyVisible, true);
    assert.equal(state.ivoVisibleDuringAnnouncement, true);
    assert.equal(state.ivoHiddenAfterAnnouncement, true);
    assert.equal(state.persistedIvoPresent, false);
    assert.equal(state.mateoVisible, true);
    assert.equal(state.bookVisible, true);
    assert.equal(state.mateoDialogueSpeaker, "ANA");
    assert.equal(state.mateoDialogueText, "你看见金树了吗？");
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
});
