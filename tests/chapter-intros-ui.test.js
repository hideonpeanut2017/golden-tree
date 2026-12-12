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

function runScenario(scenario) {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(
    path.join(os.tmpdir(), `golden-tree-intro-${scenario}-`),
  );
  const harness = `${pathToFileURL(
    path.join(__dirname, "chapter-intros-ui-harness.html"),
  ).href}#${scenario}`;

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
        "--virtual-time-budget=8500",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 22000 },
    );
    assert.equal(run.status, 0, run.stderr);
    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, `The ${scenario} intro should return browser state.`);
    return JSON.parse(decodeURIComponent(match[1]));
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
}

test("chapter one uses the shared intro card and keeps the graveyard review", {
  skip: !findBrowser(),
}, () => {
  const state = runScenario("chapter1");

  assert.equal(state.cardVisible, true);
  assert.equal(state.cardParentIsSceneShell, true);
  assert.equal(state.cardFitsScene, true);
  assert.equal(state.number, "CHAPTER ONE");
  assert.equal(state.label, "第一章");
  assert.equal(state.title, "金树的传说");
  assert.match(state.description, /秋雨中的乡村学校/);
  assert.equal(state.buttonText, "进入第一章");
  assert.equal(state.reviewVisible, true);
  assert.equal(state.chapterOneActive, true);
  assert.deepEqual(state.seen, [1]);
});

test("chapter two card appears before Leocadia's handover dialogue", {
  skip: !findBrowser(),
}, () => {
  const state = runScenario("chapter2");

  assert.equal(state.cardVisible, true);
  assert.equal(state.number, "CHAPTER TWO");
  assert.equal(state.label, "第二章");
  assert.equal(state.title, "墙后的荒原");
  assert.match(state.description, /钥匙换了主人/);
  assert.equal(state.buttonText, "进入第二章");
  assert.equal(state.reviewVisible, false);
  assert.equal(state.dialogueBefore, "");
  assert.match(state.dialogueAfter, /Ivo 病倒了/);
  assert.equal(state.chapterTwoActive, true);
  assert.deepEqual(state.seen, [2]);
});
