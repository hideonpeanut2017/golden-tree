const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { pathToFileURL } = require("node:url");

const PixelScenes = require("../pixel-scenes.js");

function createRecordingContext() {
  const rectangles = [];
  return {
    rectangles,
    fillStyle: "",
    clearRect() {},
    fillRect(x, y, width, height) {
      rectangles.push({
        color: this.fillStyle,
        x,
        y,
        width,
        height,
      });
    },
  };
}

function findBrowser() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  return candidates.find((candidate) => fs.existsSync(candidate));
}

test("Ana is layered above every other classroom actor", {
  skip: !findBrowser(),
}, () => {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-layout-"));
  const harness = pathToFileURL(
    path.join(__dirname, "classroom-layout-harness.html"),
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
        "--virtual-time-budget=2500",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 15000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return classroom computed styles.");
    const { actors } = JSON.parse(decodeURIComponent(match[1]));
    const anaLayer = actors.classroomAnaSprite.z;
    const otherLayers = [
      actors.mateoSprite.z,
      actors.leocadiaSprite.z,
      actors.ivoSprite.z,
    ];

    assert.ok(otherLayers.every((layer) => anaLayer > layer));
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
});

test("the classroom draws three equally spaced student desks", () => {
  const context = createRecordingContext();
  PixelScenes.drawClassroom(context);
  const deskTops = context.rectangles.filter(
    (rectangle) =>
      rectangle.color === PixelScenes.palette.woodLight &&
      rectangle.y >= 150 &&
      rectangle.height === 7,
  );

  assert.equal(deskTops.length, 3);
  const centers = deskTops.map(
    (desk) => desk.x + desk.width / 2,
  );
  assert.equal(centers[1] - centers[0], 60);
  assert.equal(centers[2] - centers[1], 60);
});

test("Ana, Mateo, and Ivo align with their evenly spaced desks", {
  skip: !findBrowser(),
}, () => {
  const browser = findBrowser();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-layout-"));
  const harness = pathToFileURL(
    path.join(__dirname, "classroom-layout-harness.html"),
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
        "--virtual-time-budget=2500",
        `--user-data-dir=${profile}`,
        "--dump-dom",
        harness,
      ],
      { encoding: "utf8", timeout: 15000 },
    );
    assert.equal(run.status, 0, run.stderr);

    const match = run.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    assert.ok(match, "The browser should return classroom actor positions.");
    const { actors } = JSON.parse(decodeURIComponent(match[1]));

    assert.ok(Math.abs(actors.mateoSprite.left - (82 / 384) * 100) < 0.05);
    assert.ok(Math.abs(actors.classroomAnaSprite.left - (142 / 384) * 100) < 0.05);
    assert.ok(Math.abs(actors.ivoSprite.left - (202 / 384) * 100) < 0.05);
    assert.equal(actors.mateoSprite.top, 84);
    assert.equal(actors.classroomAnaSprite.top, 84);
    assert.equal(actors.ivoSprite.top, 84);
  } finally {
    fs.rmSync(profile, { recursive: true, force: true });
  }
});
