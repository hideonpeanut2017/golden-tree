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

function readMovementState() {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-move-"));
  const harness = pathToFileURL(
    path.join(__dirname, "classroom-movement-harness.html"),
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
        "--virtual-time-budget=3500",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 15000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return classroom movement state.");
    return JSON.parse(decodeURIComponent(match[1]));
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
}

let movementState = null;

test("classroom keyboard movement changes Ana's vertical position", {
  skip: !findBrowser(),
}, () => {
  movementState ||= readMovementState();

  assert.ok(movementState.afterUpTop < movementState.initialTop - 0.5);
  assert.match(movementState.afterUpSrc, /ana-child-up-idle\.svg$/);
});

test("clicking the classroom floor moves Ana toward the target and shows the marker", {
  skip: !findBrowser(),
}, () => {
  movementState ||= readMovementState();

  assert.equal(movementState.markerVisible, true);
  assert.ok(movementState.afterClickTop > movementState.afterUpTop);
  assert.match(movementState.afterClickSrc, /ana-child-right-idle\.svg$/);
});
