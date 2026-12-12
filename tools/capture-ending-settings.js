const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const projectRoot = path.join(__dirname, "..");
const gameUrl = new URL(
  `file:///${path.join(projectRoot, "index.html").replace(/\\/g, "/")}`,
).href;
const outputPath = path.join(
  projectRoot,
  "design",
  "qa",
  "end-settings.png",
);
const endOutputPath = path.join(
  projectRoot,
  "design",
  "qa",
  "end.png",
);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "golden-tree-cdp-"));
const port = 9333;
const completedState = {
  scene: "cemetery",
  dialogueStep: null,
  graveRead: true,
  leafCollected: true,
  inventory: [],
  chapterStarted: true,
  chapterOneActive: true,
  chapterTwoActive: true,
  chapterTwoComplete: true,
  chapterThreeStarted: true,
  chapterThreePhase: "ending",
  chapterIntroSeen: [1, 2, 3],
  pendingChapterIntro: null,
  activeChapterDialogue: null,
  adultAnaAwakened: true,
  chapterThreeExploreUnlocked: true,
  goldenTreeLeftLeavesPlaced: true,
  goldenTreeRightLeavesPlaced: true,
  arzaduFlowerPlaced: true,
  goldenTreePuzzleCompleted: true,
  endingStarted: true,
  cemeteryGoldenTreeVisible: true,
  birdPlaced: true,
  birdFlightCompleted: true,
  gameCompleted: true,
  crackViewOpen: false,
  crackWorldState: "snowTree",
  crackOpeningSeen: true,
  crackOpeningDialogueCompleted: true,
  crackTransformationCompleted: true,
  bareTreeVisible: true,
  unlockedMaps: ["cemetery", "classroom", "exterior", "tower"],
  completedEvents: [],
  hintMode: false,
};

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class Cdp {
  constructor(url) {
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.socket = new WebSocket(url);
  }

  async open() {
    await new Promise((resolve, reject) => {
      this.socket.addEventListener("open", resolve, { once: true });
      this.socket.addEventListener("error", reject, { once: true });
    });
    this.socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const pending = this.pending.get(message.id);
        this.pending.delete(message.id);
        if (message.error) pending.reject(new Error(message.error.message));
        else pending.resolve(message.result);
        return;
      }
      const listeners = this.listeners.get(message.method) || [];
      listeners.splice(0).forEach((resolve) => resolve(message.params));
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    this.socket.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
  }

  waitFor(method) {
    return new Promise((resolve) => {
      const listeners = this.listeners.get(method) || [];
      listeners.push(resolve);
      this.listeners.set(method, listeners);
    });
  }

  close() {
    this.socket.close();
  }
}

async function main() {
  const chrome = spawn(
    chromePath,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-gpu-compositing",
      "--disable-dev-shm-usage",
      "--in-process-gpu",
      "--use-gl=swiftshader",
      "--allow-file-access-from-files",
      "--hide-scrollbars",
      "--window-size=1536,960",
      "--force-device-scale-factor=1",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`,
      "about:blank",
    ],
    { windowsHide: true, stdio: ["ignore", "ignore", "pipe"] },
  );

  try {
    await delay(900);
    const tabs = await fetch(`http://127.0.0.1:${port}/json/list`).then(
      (response) => response.json(),
    );
    const page = tabs.find((tab) => tab.type === "page");
    if (!page) throw new Error("Chromium did not expose a page target.");

    const cdp = new Cdp(page.webSocketDebuggerUrl);
    await cdp.open();
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    let loaded = cdp.waitFor("Page.loadEventFired");
    await cdp.send("Page.navigate", { url: gameUrl });
    await loaded;

    await cdp.send("Runtime.evaluate", {
      expression: `localStorage.setItem("golden-tree-save-v2", ${JSON.stringify(
        JSON.stringify(completedState),
      )})`,
    });
    loaded = cdp.waitFor("Page.loadEventFired");
    await cdp.send("Page.reload", { ignoreCache: true });
    await loaded;

    await cdp.send("Runtime.evaluate", {
      expression: `document.getElementById("startButton").click();
        document.getElementById("startScreen").hidden = true;`,
    });
    await delay(2200);
    const endingFrame = await cdp.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false,
    });
    fs.writeFileSync(endOutputPath, Buffer.from(endingFrame.data, "base64"));
    await cdp.send("Runtime.evaluate", {
      expression: `document.getElementById("finalSettingsButton").click()`,
    });
    await delay(250);

    const state = await cdp.send("Runtime.evaluate", {
      expression: `JSON.stringify({
        finalVisible: !document.getElementById("finalScreen").hidden,
        settingsVisible: !document.getElementById("settingsPanel").hidden,
        display: getComputedStyle(document.getElementById("settingsPanel")).display,
        visibility: getComputedStyle(document.getElementById("settingsPanel")).visibility,
        opacity: getComputedStyle(document.getElementById("settingsPanel")).opacity,
        zIndex: getComputedStyle(document.getElementById("settingsPanel")).zIndex,
        rect: document.getElementById("settingsPanel").getBoundingClientRect().toJSON(),
        topElement: (() => {
          const rect = document.getElementById("settingsPanel").getBoundingClientRect();
          const node = document.elementFromPoint(rect.width / 2, rect.height / 2);
          return node ? (node.id || node.className || node.tagName) : null;
        })()
      })`,
      returnByValue: true,
    });
    const parsed = JSON.parse(state.result.value);
    console.log(state.result.value);
    if (!parsed.finalVisible || !parsed.settingsVisible) {
      throw new Error(`Ending settings did not open: ${state.result.value}`);
    }

    await cdp.send("Page.bringToFront");
    await cdp.send("Runtime.evaluate", {
      expression:
        "new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))",
      awaitPromise: true,
    });
    const screenshot = await cdp.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false,
    });
    fs.writeFileSync(outputPath, Buffer.from(screenshot.data, "base64"));
    console.log(endOutputPath);
    console.log(outputPath);
    await cdp.send("Browser.close");
    cdp.close();
  } finally {
    chrome.kill();
    await new Promise((resolve) => {
      chrome.once("exit", resolve);
      setTimeout(resolve, 1200);
    });
    try {
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
    } catch {
      // Chromium can briefly retain profile locks after Browser.close.
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
