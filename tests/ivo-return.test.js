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

test("Ivo returns through a blackout and can start the flower dialogue", {
  skip: !findBrowser(),
}, () => {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-return-"));
  const harness = pathToFileURL(
    path.join(__dirname, "ivo-return-harness.html"),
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
        "--disable-background-timer-throttling",
        "--disable-backgrounding-occluded-windows",
        "--disable-renderer-backgrounding",
        "--disable-frame-rate-limit",
        "--virtual-time-budget=10000",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 20000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return the Ivo return sequence.");
    const sequence = JSON.parse(decodeURIComponent(match[1]));

    assert.equal(sequence.sawBlack, true);
    assert.equal(sequence.sawReturning, true);
    assert.equal(sequence.finalVisible, true);
    assert.equal(sequence.finalBlackHidden, true);
    assert.equal(sequence.dialogueSpeaker, "ANA");
    assert.equal(sequence.dialogueText, "你看见了吗？");
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
});
