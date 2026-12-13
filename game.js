(function startGoldenTreeDemo() {
  const {
    CHAPTER_DIALOGUE,
    OPENING_DIALOGUE,
    canCollectLeaf,
    canCollectNotebook,
    createGameState,
    currentChapterLine,
    dispatch,
  } = window.GoldenTree;
  const {
    directionFromVector,
    tryMove,
    stepToward,
    findPath,
  } = window.GoldenTreeMovement;
  const PixelScenes = window.GoldenTreePixelScenes;

  const byId = (id) => document.getElementById(id);
  const elements = {
    scene: byId("scene"),
    cemeteryLayer: byId("cemeteryLayer"),
    classroomLayer: byId("classroomLayer"),
    exteriorLayer: byId("exteriorLayer"),
    towerLayer: byId("towerLayer"),
    cemeteryCanvas: byId("cemeteryCanvas"),
    classroomCanvas: byId("classroomCanvas"),
    playerSprite: byId("playerSprite"),
    classroomAnaSprite: byId("classroomAnaSprite"),
    adultWorldAnaSprite: byId("adultWorldAnaSprite"),
    mateoSprite: byId("mateoSprite"),
    mateoKeyIndicator: byId("mateoKeyIndicator"),
    lecternBook: byId("lecternBook"),
    leocadiaSprite: byId("leocadiaSprite"),
    ivoSprite: byId("ivoSprite"),
    notebookHotspot: byId("notebookHotspot"),
    doorbellHotspot: byId("doorbellHotspot"),
    mateoHotspot: byId("mateoHotspot"),
    leocadiaHotspot: byId("leocadiaHotspot"),
    ivoHotspot: byId("ivoHotspot"),
    rightDoorHotspot: byId("rightDoorHotspot"),
    anaDeskHotspot: byId("anaDeskHotspot"),
    groundCoinsHotspot: byId("groundCoinsHotspot"),
    exteriorSchoolDoorHotspot: byId("exteriorSchoolDoorHotspot"),
    exteriorTowerDoorHotspot: byId("exteriorTowerDoorHotspot"),
    arzaduFlowerHotspot: byId("arzaduFlowerHotspot"),
    towerExitHotspot: byId("towerExitHotspot"),
    towerCabinetArt: byId("towerCabinetArt"),
    towerCabinetHotspot: byId("towerCabinetHotspot"),
    towerCrackHotspot: byId("towerCrackHotspot"),
    crackInnerBlackout: byId("crackInnerBlackout"),
    crackBarrenImage: byId("crackBarrenImage"),
    crackSnowWorld: byId("crackSnowWorld"),
    crackDialogue: byId("crackDialogue"),
    crackDialogueSpeaker: byId("crackDialogueSpeaker"),
    crackDialogueText: byId("crackDialogueText"),
    crackDialogueNext: byId("crackDialogueNext"),
    snowField: byId("snowField"),
    bareTreeArt: byId("bareTreeArt"),
    goldCanopyLeft: byId("goldCanopyLeft"),
    goldCanopyRight: byId("goldCanopyRight"),
    treeFlowerOverlay: byId("treeFlowerOverlay"),
    treeLeafLeftHotspot: byId("treeLeafLeftHotspot"),
    treeLeafRightHotspot: byId("treeLeafRightHotspot"),
    treeFlowerHotspot: byId("treeFlowerHotspot"),
    classroomLeafHotspot: byId("classroomLeafHotspot"),
    walkMarker: byId("walkMarker"),
    graveHotspot: byId("graveHotspot"),
    leafHotspot: byId("leafHotspot"),
    cemeteryGoldenTree: byId("cemeteryGoldenTree"),
    cemeteryGoldenTreeHotspot: byId("cemeteryGoldenTreeHotspot"),
    endingBird: byId("endingBird"),
    dialogueBox: byId("dialogueBox"),
    dialogueText: byId("dialogueText"),
    dialogueSpeaker: byId("dialogueSpeaker"),
    dialogueContext: byId("dialogueContext"),
    dialogueNext: byId("dialogueNext"),
    interactionNote: byId("interactionNote"),
    locationName: byId("locationName"),
    locationTime: byId("locationTime"),
    inventoryList: byId("inventoryList"),
    eyeButton: byId("eyeButton"),
    settingsButton: byId("settingsButton"),
    settingsPanel: byId("settingsPanel"),
    closeSettingsButton: byId("closeSettingsButton"),
    resumeButton: byId("resumeButton"),
    restartButton: byId("restartButton"),
    fullscreenButton: byId("fullscreenButton"),
    soundButton: byId("soundButton"),
    soundButtonState: byId("soundButtonState"),
    manualSaveButton: byId("manualSaveButton"),
    manualSaveState: byId("manualSaveState"),
    manualLoadButton: byId("manualLoadButton"),
    manualLoadState: byId("manualLoadState"),
    startScreen: byId("startScreen"),
    startButton: byId("startButton"),
    rainField: byId("rainField"),
    transitionWash: byId("transitionWash"),
    blackoutOverlay: byId("blackoutOverlay"),
    blackoutCaption: byId("blackoutCaption"),
    toast: byId("toast"),
    chapterCard: byId("chapterCard"),
    chapterNumber: byId("chapterNumber"),
    chapterLabel: byId("chapterLabel"),
    chapterTitle: byId("chapterTitle"),
    chapterDescription: byId("chapterDescription"),
    continueButton: byId("continueButton"),
    reviewOpeningButton: byId("reviewOpeningButton"),
    locationCard: byId("locationCard"),
    notebookViewer: byId("notebookViewer"),
    notebookClose: byId("notebookClose"),
    birdHotspot: byId("birdHotspot"),
    crackViewer: byId("crackViewer"),
    crackCloseButton: byId("crackCloseButton"),
    finalScreen: byId("finalScreen"),
    finalSettingsButton: byId("finalSettingsButton"),
    finalRestartButton: byId("finalRestartButton"),
    finalTitleButton: byId("finalTitleButton"),
  };

  const SAVE_KEY = "golden-tree-save-v2";
  const MANUAL_SAVE_KEY = "golden-tree-manual-save-v1";
  const CHAPTER_INTROS = {
    1: {
      number: "CHAPTER ONE",
      label: "第一章",
      title: "金树的传说",
      description:
        "秋雨中的乡村学校里，Ana 遇见 Ivo，第一次听见金树的故事。",
      button: "进入第一章",
    },
    2: {
      number: "CHAPTER TWO",
      label: "第二章",
      title: "墙后的荒原",
      description:
        "Ivo 病倒后，小塔楼的钥匙换了主人。Ana 开始追寻那个男孩留下的秘密。",
      button: "进入第二章",
    },
    3: {
      number: "CHAPTER THREE",
      label: "第三章",
      title: "雪落荒原",
      description:
        "多年后的 Ana 再次走进记忆，熟悉的荒原在雪中发生变化。",
      button: "进入第三章",
    },
  };
  const ITEM_DEFINITIONS = {
    "golden-leaf": {
      label: "金色树叶",
      icon: "assets/leaf.svg",
      stackKey: "golden-leaf",
    },
    "ivo-notebook": {
      label: "Ivo 的笔记本",
      icon: "assets/notebook.svg",
    },
    "golden-leaf-ivo": {
      label: "金色树叶",
      icon: "assets/leaf.svg",
      stackKey: "golden-leaf",
    },
    bird: {
      label: "小鸟",
      icon: "assets/bird.svg",
    },
    "tower-key": {
      label: "小塔钥匙",
      icon: "assets/tower-key.svg",
    },
    "piggy-bank": {
      label: "存钱罐",
      icon: "assets/piggy-bank.svg",
    },
    coin: {
      label: "钱币",
      icon: "assets/coin.svg",
      stackKey: "coin",
    },
    "arzadu-flower": {
      label: "阿尔萨杜花",
      icon: "assets/arzadu-flower.svg",
    },
  };

  const soundscape = createSoundscape();
  let state = loadGameState();
  let interactionLocked = false;
  let toastTimer = null;
  let lastFocusedElement = null;
  let started = false;
  let lastFrameTime = 0;
  let stepClock = 0;
  let walkFrame = 0;
  let movementPath = [];
  let pendingInteraction = null;
  let classroomTarget = null;
  let ivoExitStarted = false;
  let ivoReturnSequenceStarted = false;
  let inventoryDrag = null;
  let suppressInventoryClick = false;
  const pressedKeys = new Set();
  const player = {
    x: 108,
    y: 219,
    facing: "down",
    moving: false,
  };
  const PLAYER_SPAWN = { x: 108, y: 219 };
  const WORLD = { width: 384, height: 256, tile: 8 };
  const CLASSROOM_SPAWN = { x: 142, y: 215 };
  const CLASSROOM_BOUNDS = {
    minX: 38,
    maxX: WORLD.width - 38,
    minY: 184,
    maxY: 240,
  };
  const EXTERIOR_BOUNDS = {
    minX: 20,
    maxX: 364,
    minY: 194,
    maxY: 242,
  };
  const TOWER_BOUNDS = {
    minX: 28,
    maxX: 356,
    minY: 190,
    maxY: 242,
  };
  const CEMETERY_OBSTACLES = [
    { x: 0, y: 0, width: 384, height: 164 },
    { x: 0, y: 0, width: 18, height: 256 },
    { x: 367, y: 0, width: 17, height: 256 },
    { x: 269, y: 119, width: 48, height: 95 },
    { x: 227, y: 146, width: 18, height: 80 },
    { x: 26, y: 179, width: 36, height: 30 },
    { x: 116, y: 185, width: 28, height: 28 },
    { x: 316, y: 188, width: 30, height: 31 },
    { x: 148, y: 211, width: 22, height: 20 },
  ];

  function loadGameState() {
    try {
      const saved = window.localStorage.getItem(SAVE_KEY);
      if (!saved) {
        return createGameState();
      }
      return hydrateSavedState(JSON.parse(saved));
    } catch {
      return createGameState();
    }
  }

  function saveGameState() {
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch {
      // The game remains playable when browser storage is unavailable.
    }
  }

  function clearGameState() {
    try {
      window.localStorage.removeItem(SAVE_KEY);
    } catch {
      // Ignore storage restrictions in local file contexts.
    }
  }

  function hydrateSavedState(parsed) {
    const fresh = createGameState();
    const savedInventory = Array.isArray(parsed?.inventory)
      ? parsed.inventory
      : [];
    const birdUnlocked =
      parsed?.birdCollected || savedInventory.includes("bird-drawing");
    const inventory = savedInventory.filter(
      (item) =>
        item !== "bird-drawing" &&
        item !== "memory-fragment" &&
        !(birdUnlocked && item === "ivo-notebook"),
    );
    if (birdUnlocked && !inventory.includes("bird")) {
      inventory.push("bird");
    }
    const hydrated = {
      ...fresh,
      ...(parsed || {}),
      inventory,
      unlockedMaps: Array.isArray(parsed?.unlockedMaps)
        ? parsed.unlockedMaps
        : fresh.unlockedMaps,
      completedEvents: Array.isArray(parsed?.completedEvents)
        ? parsed.completedEvents
        : [],
    };
    const crackWorldState =
      parsed?.crackWorldState === "snowTree" || parsed?.snowViewOpen
        ? "snowTree"
        : "barren";
    const crackTransformationCompleted =
      crackWorldState === "snowTree" ||
      Boolean(parsed?.crackTransformationCompleted);

    return {
      ...hydrated,
      crackWorldState,
      crackOpeningSeen: Boolean(
        parsed?.crackOpeningSeen || crackTransformationCompleted,
      ),
      crackOpeningDialogueCompleted: Boolean(
        parsed?.crackOpeningDialogueCompleted ||
          crackTransformationCompleted,
      ),
      crackTransformationCompleted,
      bareTreeVisible: Boolean(
        parsed?.bareTreeVisible || crackTransformationCompleted,
      ),
      adultAnaAwakened: Boolean(
        parsed?.adultAnaAwakened || hydrated.chapterThreeExploreUnlocked,
      ),
      crackViewOpen:
        Boolean(parsed?.crackViewOpen) &&
        hydrated.scene === "tower" &&
        !hydrated.endingStarted &&
        !hydrated.gameCompleted,
    };
  }

  function readManualSave() {
    try {
      const raw = window.localStorage.getItem(MANUAL_SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function refreshManualSaveControls() {
    const manual = readManualSave();
    elements.manualLoadButton.disabled = !manual;
    if (!manual) {
      elements.manualSaveState.textContent = "保存当前进度";
      elements.manualLoadState.textContent = "无手动存档";
      return;
    }

    const savedAt = manual.savedAt ? new Date(manual.savedAt) : null;
    const label =
      savedAt && !Number.isNaN(savedAt.getTime())
        ? new Intl.DateTimeFormat("zh-CN", {
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
          }).format(savedAt)
        : "已有存档";
    elements.manualSaveState.textContent = "覆盖当前存档";
    elements.manualLoadState.textContent = label;
  }

  function saveManualGame() {
    try {
      const payload = {
        savedAt: new Date().toISOString(),
        state,
        player: {
          x: player.x,
          y: player.y,
          facing: player.facing,
        },
      };
      window.localStorage.setItem(MANUAL_SAVE_KEY, JSON.stringify(payload));
      refreshManualSaveControls();
      showToast("手动存档已保存", 1600);
    } catch {
      showToast("当前浏览器无法写入手动存档", 1900);
    }
  }

  function loadManualGame() {
    const manual = readManualSave();
    if (!manual?.state) {
      showToast("还没有可读取的手动存档", 1700);
      return;
    }

    state = hydrateSavedState(manual.state);
    player.x = Number(manual.player?.x) || player.x;
    player.y = Number(manual.player?.y) || player.y;
    player.facing = manual.player?.facing || player.facing;
    player.moving = false;
    interactionLocked = state.gameCompleted;
    ivoExitStarted = false;
    ivoReturnSequenceStarted = false;
    classroomTarget = null;
    movementPath = [];
    pendingInteraction = null;
    pressedKeys.clear();
    inventoryDrag?.ghost.remove();
    inventoryDrag = null;
    elements.settingsPanel.hidden = true;
    elements.finalScreen.hidden = !state.gameCompleted;
    elements.blackoutOverlay.hidden = true;
    elements.blackoutOverlay.classList.remove("is-black");
    elements.blackoutCaption.classList.remove("is-visible");
    elements.transitionWash.classList.remove("is-active");
    saveGameState();
    render();
    showToast("已读取手动存档", 1800);
    if (state.gameCompleted) {
      window.setTimeout(() => elements.finalRestartButton.focus(), 20);
    }
  }

  function createRain() {
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < 44; index += 1) {
      const drop = document.createElement("span");
      const size = ((index * 37) % 100) / 100;
      const left = ((index * 61) % 107) + 1;
      const duration = 1.5 + ((index * 13) % 20) / 10;
      const delay = -((index * 19) % 300) / 100;
      drop.className = "rain-drop";
      drop.style.left = `${left}%`;
      drop.style.setProperty("--size", size.toFixed(2));
      drop.style.setProperty("--duration", `${duration.toFixed(2)}s`);
      drop.style.setProperty("--delay", `${delay.toFixed(2)}s`);
      fragment.append(drop);
    }
    elements.rainField.append(fragment);
  }

  function createSnowfall() {
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < 64; index += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.style.left = `${((index * 47) % 103) - 1}%`;
      flake.style.setProperty(
        "--snow-size",
        `${1 + ((index * 13) % 4)}px`,
      );
      flake.style.setProperty(
        "--snow-duration",
        `${5.5 + ((index * 17) % 40) / 10}s`,
      );
      flake.style.setProperty(
        "--snow-delay",
        `${-((index * 29) % 80) / 10}s`,
      );
      flake.style.setProperty(
        "--snow-drift",
        `${-24 + ((index * 23) % 49)}px`,
      );
      fragment.append(flake);
    }
    elements.snowField.append(fragment);
  }

  function drawPixelScenes() {
    PixelScenes.drawCemetery(elements.cemeteryCanvas.getContext("2d"), {
      showLeaflessTree: !state.cemeteryGoldenTreeVisible,
    });
    PixelScenes.drawClassroom(elements.classroomCanvas.getContext("2d"));
  }

  function isBlockedWorld(x, y) {
    const radius = 6;
    if (
      x - radius < 16 ||
      x + radius > WORLD.width - 16 ||
      y - radius < 160 ||
      y + radius > WORLD.height - 8
    ) {
      return true;
    }
    return CEMETERY_OBSTACLES.some(
      (obstacle) =>
        x + radius > obstacle.x &&
        x - radius < obstacle.x + obstacle.width &&
        y + radius > obstacle.y &&
        y - radius < obstacle.y + obstacle.height,
    );
  }

  function toTileX(x) {
    return Math.floor(x / WORLD.tile);
  }

  function toTileY(y) {
    return Math.floor(y / WORLD.tile);
  }

  function tileBlocked(x, y) {
    return isBlockedWorld(x * WORLD.tile, y * WORLD.tile);
  }

  function nearestWalkablePoint(point) {
    const baseX = toTileX(point.x);
    const baseY = toTileY(point.y);
    const offsets = [
      [0, 0], [1, 0], [-1, 0], [0, 1], [0, -1],
      [2, 0], [-2, 0], [0, 2], [0, -2],
      [2, 1], [2, -1], [-2, 1], [-2, -1],
      [1, 2], [-1, 2], [1, -2], [-1, -2],
    ];
    const found = offsets.find(
      ([offsetX, offsetY]) =>
        !tileBlocked(baseX + offsetX, baseY + offsetY),
    );
    return found
      ? {
          x: (baseX + found[0]) * WORLD.tile,
          y: (baseY + found[1]) * WORLD.tile,
        }
      : { ...player };
  }

  function setPlayerSprite() {
    const frameIndex = player.moving ? [1, 2][walkFrame % 2] : 0;
    const frameName =
      frameIndex === 0 ? "idle" : frameIndex === 1 ? "step-a" : "step-b";
    const nextSource = `assets/ana/ana-${player.facing}-${frameName}.svg`;
    if (elements.playerSprite.getAttribute("src") !== nextSource) {
      elements.playerSprite.setAttribute("src", nextSource);
    }
    elements.playerSprite.classList.toggle("is-walking", player.moving);
  }

  function setChildPlayerSprite() {
    const nextSource =
      `assets/characters/ana-child-${player.facing}-idle.svg`;
    if (elements.classroomAnaSprite.getAttribute("src") !== nextSource) {
      elements.classroomAnaSprite.setAttribute("src", nextSource);
    }
  }

  function setAdultWorldPlayerSprite() {
    const frameIndex = player.moving ? [1, 2][walkFrame % 2] : 0;
    const frameName =
      frameIndex === 0 ? "idle" : frameIndex === 1 ? "step-a" : "step-b";
    const nextSource = `assets/ana/ana-${player.facing}-${frameName}.svg`;
    if (elements.adultWorldAnaSprite.getAttribute("src") !== nextSource) {
      elements.adultWorldAnaSprite.setAttribute("src", nextSource);
    }
    elements.adultWorldAnaSprite.classList.toggle(
      "is-walking",
      player.moving,
    );
  }

  function renderPlayer() {
    const inCemetery = state.scene === "cemetery";
    const inChildScene =
      state.chapterOneActive &&
      !state.adultAnaAwakened &&
      ["classroom", "exterior", "tower"].includes(state.scene);
    const inAdultPastScene =
      state.adultAnaAwakened &&
      ["classroom", "exterior", "tower"].includes(state.scene);

    elements.playerSprite.hidden = !inCemetery;
    elements.classroomAnaSprite.hidden = !inChildScene;
    elements.adultWorldAnaSprite.hidden = !inAdultPastScene;

    if (inCemetery) {
      elements.playerSprite.style.left = `${(player.x / WORLD.width) * 100}%`;
      elements.playerSprite.style.top = `${(player.y / WORLD.height) * 100}%`;
    }

    if (inChildScene) {
      setChildPlayerSprite();
      elements.classroomAnaSprite.style.left = `${(player.x / WORLD.width) * 100}%`;
      elements.classroomAnaSprite.style.top = `${(player.y / WORLD.height) * 100}%`;
      elements.classroomAnaSprite.classList.toggle("is-walking", player.moving);
    }

    if (inAdultPastScene) {
      setAdultWorldPlayerSprite();
      elements.adultWorldAnaSprite.style.left =
        `${(player.x / WORLD.width) * 100}%`;
      elements.adultWorldAnaSprite.style.top =
        `${(player.y / WORLD.height) * 100}%`;
    }

    setPlayerSprite();
  }

  function cancelMotion() {
    movementPath = [];
    pendingInteraction = null;
    classroomTarget = null;
    player.moving = false;
    renderPlayer();
  }

  function isCrackViewerVisible() {
    return (
      state.crackViewOpen &&
      state.scene === "tower" &&
      !state.endingStarted &&
      !state.gameCompleted
    );
  }

  function isSnowTreeViewVisible() {
    return (
      isCrackViewerVisible() &&
      state.crackWorldState === "snowTree"
    );
  }

  function canControlPlayer() {
    return (
      started &&
      !interactionLocked &&
      !isCrackViewerVisible() &&
      (
        state.scene === "cemetery" ||
        (state.scene === "classroom" && state.chapterOneActive) ||
        (["exterior", "tower"].includes(state.scene) && state.chapterTwoActive)
      ) &&
      state.dialogueStep === null &&
      state.activeChapterDialogue === null &&
      elements.settingsPanel.hidden &&
      elements.chapterCard.hidden &&
      elements.notebookViewer.hidden &&
      elements.crackViewer.hidden
    );
  }

  function movePlayerTo(point, onArrival = null) {
    const destination = nearestWalkablePoint(point);
    const startTile = { x: toTileX(player.x), y: toTileY(player.y) };
    const endTile = { x: toTileX(destination.x), y: toTileY(destination.y) };
    const path = findPath(startTile, endTile, tileBlocked, {
      columns: WORLD.width / WORLD.tile,
      rows: WORLD.height / WORLD.tile,
    });

    pendingInteraction = onArrival;
    if (path.length === 0) {
      if (onArrival) onArrival();
      pendingInteraction = null;
      return;
    }

    movementPath = path.map((tile) => ({
      x: tile.x * WORLD.tile,
      y: tile.y * WORLD.tile,
    }));
    player.moving = true;
    setPlayerSprite();
  }

  function showWalkMarker(worldPoint) {
    elements.walkMarker.style.left = `${(worldPoint.x / WORLD.width) * 100}%`;
    elements.walkMarker.style.top = `${(worldPoint.y / WORLD.height) * 100}%`;
    elements.walkMarker.classList.remove("is-visible");
    void elements.walkMarker.offsetWidth;
    elements.walkMarker.classList.add("is-visible");
  }

  function worldPointFromPointer(event) {
    const layer =
      state.scene === "classroom"
        ? elements.classroomLayer
        : state.scene === "exterior"
          ? elements.exteriorLayer
          : state.scene === "tower"
            ? elements.towerLayer
        : elements.cemeteryLayer;
    const rect = layer.getBoundingClientRect();
    if (state.scene !== "cemetery") {
      const bounds =
        state.scene === "exterior"
          ? EXTERIOR_BOUNDS
          : state.scene === "tower"
            ? TOWER_BOUNDS
            : CLASSROOM_BOUNDS;
      return {
        x: Math.max(
          bounds.minX,
          Math.min(
            bounds.maxX,
            ((event.clientX - rect.left) / rect.width) * WORLD.width,
          ),
        ),
        y: Math.max(
          bounds.minY,
          Math.min(
            bounds.maxY,
            ((event.clientY - rect.top) / rect.height) * WORLD.height,
          ),
        ),
      };
    }
    return {
      x: Math.max(16, Math.min(WORLD.width - 16, ((event.clientX - rect.left) / rect.width) * WORLD.width)),
      y: Math.max(164, Math.min(WORLD.height - 8, ((event.clientY - rect.top) / rect.height) * WORLD.height)),
    };
  }

  function walkNearGrave(onArrival) {
    movePlayerTo({ x: 254, y: 207 }, onArrival);
  }

  function walkNearLeaf(onArrival) {
    movePlayerTo({ x: 254, y: 201 }, onArrival);
  }

  function showToast(message, duration = 1900) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove("is-visible");
    }, duration);
  }

  function renderInventory() {
    const slots = [...elements.inventoryList.querySelectorAll(".item-slot")];
    const groupedInventory = [];
    for (const itemId of state.inventory) {
      const item = ITEM_DEFINITIONS[itemId];
      const stackKey = item?.stackKey || itemId;
      const existing = groupedInventory.find(
        (entry) => entry.stackKey === stackKey,
      );
      if (existing) {
        existing.count += 1;
      } else {
        groupedInventory.push({
          count: 1,
          itemId: stackKey,
          stackKey,
        });
      }
    }

    slots.forEach((slot, index) => {
      const entry = groupedInventory[index];
      const itemId = entry?.itemId;
      const item = ITEM_DEFINITIONS[itemId];
      const hasItem = Boolean(item);
      slot.classList.toggle("is-filled", hasItem);
      slot.classList.toggle("has-stack", Boolean(entry && entry.count > 1));
      slot.dataset.item = itemId || "";
      slot.dataset.count = entry && entry.count > 1 ? String(entry.count) : "";
      slot.replaceChildren();

      if (hasItem) {
        const image = document.createElement("img");
        image.src = item.icon;
        image.alt = "";
        slot.append(image);
        const countLabel = entry.count > 1 ? ` ×${entry.count}` : "";
        slot.setAttribute("aria-label", `${item.label}${countLabel}`);
        slot.title = `${item.label}${countLabel}`;
        if (entry.count > 1) {
          const count = document.createElement("span");
          count.className = "item-count";
          count.textContent = `×${entry.count}`;
          count.setAttribute("aria-hidden", "true");
          slot.append(count);
        }
      } else {
        const number = document.createElement("span");
        number.className = "slot-number";
        number.textContent = String(index + 1).padStart(2, "0");
        slot.append(number);
        slot.setAttribute("aria-label", "空物品栏");
        slot.removeAttribute("title");
      }
    });
  }

  function renderDialogue() {
    const chapterLine = currentChapterLine(state);
    const openingVisible = state.dialogueStep !== null;
    const visible =
      !isCrackViewerVisible() && (openingVisible || chapterLine !== null);
    elements.dialogueBox.hidden = !visible;
    elements.dialogueBox.setAttribute("aria-hidden", String(!visible));
    if (visible) {
      if (openingVisible) {
        elements.dialogueSpeaker.textContent = "ANA";
        elements.dialogueContext.textContent = "回忆";
        elements.dialogueText.textContent =
          OPENING_DIALOGUE[state.dialogueStep];
      } else {
        elements.dialogueSpeaker.textContent =
          chapterLine.speaker.toUpperCase();
        elements.dialogueContext.textContent =
          chapterLine.variant === "whisper"
            ? "压低声音"
            : isSnowTreeViewVisible()
              ? "荒原"
              : "教室";
        elements.dialogueText.textContent = chapterLine.text;
      }
    }
  }

  function renderScene() {
    const inClassroom = state.scene === "classroom";
    const inExterior = state.scene === "exterior";
    const inTower = state.scene === "tower";
    const crackViewOpen = isCrackViewerVisible();
    const snowWorldOpen = isSnowTreeViewVisible();
    const inCemetery = state.scene === "cemetery";
    if (inCemetery) {
      PixelScenes.drawCemetery(elements.cemeteryCanvas.getContext("2d"), {
        showLeaflessTree: !state.cemeteryGoldenTreeVisible,
      });
    }
    elements.scene.classList.toggle("is-classroom", inClassroom);
    elements.scene.classList.toggle("is-exterior", inExterior);
    elements.scene.classList.toggle("is-tower", inTower);
    elements.classroomLayer.hidden = !inClassroom;
    elements.exteriorLayer.hidden = !inExterior;
    elements.towerLayer.hidden = !inTower;
    elements.cemeteryLayer.hidden =
      inClassroom || inExterior || inTower;
    elements.locationName.textContent = crackViewOpen
      ? snowWorldOpen
        ? "雪落荒原"
        : "裂缝外"
      : inClassroom
      ? "Leocadia 的学校"
      : inExterior
        ? "学校外院"
        : inTower
          ? "红砖小塔"
          : "村庄墓园";
    elements.locationTime.textContent = crackViewOpen
      ? snowWorldOpen
        ? "第三章 · 记忆中的荒原"
        : "第二章 · 荒原"
      : inClassroom
      ? "多年前 · 秋天"
      : inExterior
        ? "第二章 · 雨后的学校"
        : inTower
          ? "第二章 · 小塔内部"
          : "多年以后 · 黄昏";
    elements.bareTreeArt.hidden = !snowWorldOpen || !state.bareTreeVisible;
    elements.bareTreeArt.classList.toggle(
      "is-growing",
      state.bareTreeVisible,
    );
    elements.goldCanopyLeft.hidden =
      !snowWorldOpen || !state.goldenTreeLeftLeavesPlaced;
    elements.goldCanopyRight.hidden =
      !snowWorldOpen || !state.goldenTreeRightLeavesPlaced;
    elements.treeFlowerOverlay.hidden =
      !snowWorldOpen || !state.arzaduFlowerPlaced;
    elements.crackSnowWorld.classList.toggle(
      "is-tree-restored",
      state.goldenTreePuzzleCompleted,
    );
    elements.cemeteryGoldenTree.hidden =
      !inCemetery || !state.cemeteryGoldenTreeVisible;
    elements.endingBird.hidden =
      !inCemetery ||
      !state.birdPlaced ||
      state.birdFlightCompleted;
    renderPlayer();
  }

  function renderNote() {
    elements.interactionNote.textContent = "";
    elements.interactionNote.classList.add("is-hidden");
  }

  function renderClassroomActors() {
    const active = state.scene === "classroom" && state.chapterOneActive;
    const mateoActive = active && state.mateoPresent;
    const inExterior = state.scene === "exterior";
    const inTower = state.scene === "tower";
    const inCemetery = state.scene === "cemetery";
    elements.mateoSprite.hidden = !mateoActive;
    elements.mateoKeyIndicator.hidden =
      !mateoActive || !state.mateoHasTowerKey;
    elements.lecternBook.hidden =
      !active || !state.lecternBookVisible;
    elements.leocadiaSprite.hidden = !active;
    elements.ivoSprite.hidden = !active || !state.ivoPresent;
    elements.mateoHotspot.hidden = !mateoActive;
    elements.leocadiaHotspot.hidden = !active;
    elements.ivoHotspot.hidden = !active || !state.ivoPresent;
    elements.rightDoorHotspot.hidden = !active;
    elements.anaDeskHotspot.hidden =
      !active || state.chapterTwoPhase !== "piggy-available";
    elements.groundCoinsHotspot.hidden =
      !active ||
      state.chapterTwoPhase !== "coins-available" ||
      state.groundCoinCount <= 0;
    elements.notebookHotspot.hidden = !canCollectNotebook(state);
    elements.doorbellHotspot.hidden = !active || state.doorbellRung;
    elements.classroomLeafHotspot.hidden =
      !active ||
      !state.chapterGoldLeafAvailable ||
      state.chapterGoldLeafCollected;

    elements.mateoHotspot.disabled =
      !active || state.activeChapterDialogue !== null;
    elements.ivoHotspot.disabled =
      !active || state.activeChapterDialogue !== null;
    elements.leocadiaHotspot.disabled =
      !active || state.activeChapterDialogue !== null;
    elements.rightDoorHotspot.disabled =
      !active || state.activeChapterDialogue !== null;
    elements.anaDeskHotspot.disabled =
      !active || state.activeChapterDialogue !== null;
    elements.groundCoinsHotspot.disabled =
      !active || state.activeChapterDialogue !== null;
    elements.exteriorSchoolDoorHotspot.hidden = !inExterior;
    elements.exteriorTowerDoorHotspot.hidden = !inExterior;
    elements.towerExitHotspot.hidden = !inTower;
    elements.towerCabinetHotspot.hidden =
      !inTower || state.towerCabinetMoved;
    elements.towerCrackHotspot.hidden =
      !inTower || !state.towerCabinetMoved;
    elements.exteriorSchoolDoorHotspot.disabled = !inExterior;
    elements.exteriorTowerDoorHotspot.disabled = !inExterior;
    elements.arzaduFlowerHotspot.hidden =
      !inExterior ||
      state.arzaduFlowerCollected;
    const treePuzzleActive =
      isSnowTreeViewVisible() &&
      state.chapterThreeExploreUnlocked &&
      state.bareTreeVisible;
    elements.treeLeafLeftHotspot.hidden =
      !treePuzzleActive || state.goldenTreeLeftLeavesPlaced;
    elements.treeLeafRightHotspot.hidden =
      !treePuzzleActive || state.goldenTreeRightLeavesPlaced;
    elements.treeFlowerHotspot.hidden =
      !treePuzzleActive ||
      !state.goldenTreeLeftLeavesPlaced ||
      !state.goldenTreeRightLeavesPlaced ||
      state.arzaduFlowerPlaced;
    elements.cemeteryGoldenTreeHotspot.hidden =
      !inCemetery ||
      !state.cemeteryGoldenTreeVisible ||
      state.birdPlaced;
    elements.arzaduFlowerHotspot.disabled = !inExterior;
    elements.treeLeafLeftHotspot.disabled = !treePuzzleActive;
    elements.treeLeafRightHotspot.disabled = !treePuzzleActive;
    elements.treeFlowerHotspot.disabled = !treePuzzleActive;
    elements.cemeteryGoldenTreeHotspot.disabled =
      !inCemetery || !state.cemeteryGoldenTreeVisible;
    elements.towerExitHotspot.disabled = !inTower;
    elements.towerCabinetHotspot.disabled = !inTower;
    elements.towerCrackHotspot.disabled =
      !inTower || !state.towerCabinetMoved;
    elements.towerCabinetArt.classList.toggle(
      "is-moved",
      state.towerCabinetMoved,
    );

    elements.ivoSprite.classList.toggle("is-walking", state.ivoExitPending);
    elements.ivoSprite.classList.toggle("is-entering", state.ivoReturning);
    renderPlayer();
  }

  function renderNotebook() {
    const visible = state.notebookOpen && state.notebookCollected;
    elements.notebookViewer.hidden = !visible;
    elements.notebookViewer.setAttribute("aria-hidden", String(!visible));
    elements.birdHotspot.hidden = state.birdCollected;
  }

  function renderCrackView() {
    const open = isCrackViewerVisible();
    elements.crackViewer.hidden = !open;
    elements.crackViewer.setAttribute(
      "aria-hidden",
      String(!open),
    );
    elements.crackBarrenImage.hidden =
      !open || state.crackWorldState !== "barren";
    elements.crackSnowWorld.hidden =
      !open || state.crackWorldState !== "snowTree";
    const line = open ? currentChapterLine(state) : null;
    elements.crackDialogue.hidden = !line;
    if (line) {
      elements.crackDialogueSpeaker.textContent =
        line.speaker.toUpperCase();
      elements.crackDialogueText.textContent = line.text;
    }
    elements.crackCloseButton.hidden =
      !open ||
      !state.chapterThreeExploreUnlocked ||
      state.goldenTreePuzzleCompleted ||
      state.activeChapterDialogue !== null;
  }

  function renderChapterCard() {
    const chapter = state.pendingChapterIntro;
    const intro = CHAPTER_INTROS[chapter] || null;
    const visible = Boolean(intro) && !interactionLocked;
    elements.chapterCard.hidden = !visible;
    if (!visible) {
      return;
    }
    elements.chapterNumber.textContent = intro.number;
    elements.chapterLabel.textContent = intro.label;
    elements.chapterTitle.textContent = intro.title;
    elements.chapterDescription.textContent = intro.description;
    elements.continueButton.textContent = intro.button;
    elements.reviewOpeningButton.hidden = chapter !== 1;
  }

  function render() {
    renderScene();
    renderDialogue();
    renderInventory();
    renderNote();
    renderClassroomActors();
    renderNotebook();
    renderCrackView();
    renderChapterCard();

    elements.leafHotspot.hidden = !canCollectLeaf(state);
    elements.graveHotspot.disabled = state.scene !== "cemetery" || state.leafCollected;
    elements.graveHotspot.setAttribute(
      "aria-label",
      state.graveRead ? "再次查看 Ivo 的墓碑" : "查看 Ivo 的墓碑",
    );
    elements.eyeButton.setAttribute("aria-pressed", String(state.hintMode));
    elements.scene.classList.toggle("hint-mode", state.hintMode);
    elements.eyeButton.setAttribute(
      "aria-label",
      state.hintMode ? "隐藏可交互区域" : "显示可交互区域",
    );

    if (
      state.ivoExitPending &&
      !interactionLocked &&
      !ivoExitStarted &&
      elements.dialogueBox.hidden
    ) {
      // Wait for the final dialogue frame to be dismissed before moving Ivo.
      window.setTimeout(() => {
        if (elements.dialogueBox.hidden) {
          runIvoExitAnimation();
        }
      }, 120);
    }
  }

  function advanceDialogue() {
    if (interactionLocked) {
      return;
    }

    if (state.dialogueStep !== null) {
      state = dispatch(state, { type: "advance-dialogue" });
      saveGameState();
      soundscape.click();
      render();

      if (state.dialogueStep === null) {
        window.setTimeout(() => {
          if (canCollectLeaf(state) && !interactionLocked) {
            showToast("有一片金色树叶落在墓碑上", 2400);
          }
        }, 260);
      }
      return;
    }

    if (state.activeChapterDialogue) {
      const dialogueId = state.activeChapterDialogue.id;
      const currentStep = state.activeChapterDialogue.step;
      const isLastLine =
        currentStep >= (CHAPTER_DIALOGUE[dialogueId]?.length || 0) - 1;
      state = dispatch(state, { type: "advance-chapter-dialogue" });
      saveGameState();
      soundscape.click();
      render();

      if (isLastLine && dialogueId === "gold-tree") {
        window.setTimeout(runIvoExitAnimation, 260);
      }
      if (isLastLine && dialogueId === "golden-flowers") {
        window.setTimeout(startChapterTwoTransition, 260);
      }
      if (isLastLine && dialogueId === "leocadia-key-handover") {
        window.setTimeout(runMateoErrandAnimation, 260);
      }
      if (isLastLine && dialogueId === "mateo-gold-tree") {
        window.setTimeout(startDaysLaterTransition, 260);
      }
      if (isLastLine && dialogueId === "chapter-three-realization") {
        window.setTimeout(runCrackWorldTransformation, 260);
      }
      if (isLastLine && dialogueId === "arzadu-flower-placed") {
        window.setTimeout(startEndingTransition, 1500);
      }
      if (isLastLine && dialogueId === "final-ending") {
        window.setTimeout(showFinalScreen, 700);
      }
    }
  }

  function runIvoExitAnimation() {
    if (
      interactionLocked ||
      ivoExitStarted ||
      !state.ivoExitPending
    ) {
      return;
    }

    ivoExitStarted = true;
    interactionLocked = true;
    cancelMotion();
    elements.ivoSprite.hidden = false;
    elements.ivoSprite.classList.remove("is-entering");
    elements.ivoSprite.classList.add("is-leaving");
    elements.interactionNote.classList.add("is-hidden");

    window.setTimeout(() => {
      state = dispatch(state, { type: "finish-ivo-exit" });
      saveGameState();
      elements.ivoSprite.classList.remove("is-leaving");
      ivoExitStarted = false;
      interactionLocked = false;
      render();
      showToast("Ivo 往小塔去了，教室里的门重新安静下来", 2400);

      window.setTimeout(() => {
        elements.classroomLeafHotspot.focus({ preventScroll: true });
      }, 250);
    }, 1180);
  }

  function startIvoReturnSequence() {
    if (
      ivoReturnSequenceStarted ||
      !state.ivoReturnPending ||
      state.scene !== "classroom"
    ) {
      return;
    }

    ivoReturnSequenceStarted = true;
    interactionLocked = true;
    cancelMotion();
    elements.ivoSprite.hidden = true;
    elements.blackoutOverlay.hidden = false;
    elements.blackoutCaption.textContent = "";
    elements.blackoutCaption.classList.remove("is-visible");
    elements.blackoutOverlay.classList.remove("is-black");
    void elements.blackoutOverlay.offsetWidth;
    elements.blackoutOverlay.classList.add("is-black");

    window.setTimeout(() => {
      state = dispatch(state, { type: "return-ivo" });
      saveGameState();
      render();
      soundscape.memoryShift();

      window.setTimeout(() => {
        elements.blackoutOverlay.classList.remove("is-black");
      }, 180);

      window.setTimeout(() => {
        state = dispatch(state, { type: "finish-ivo-return" });
        saveGameState();
        interactionLocked = false;
        ivoReturnSequenceStarted = false;
        render();
        showToast("Ivo 从右门回来了", 2400);

        window.setTimeout(() => {
          elements.blackoutOverlay.hidden = true;
          elements.blackoutOverlay.classList.remove("is-black");
        }, 800);
      }, 1150);
    }, 900);
  }

  function startChapterTwoTransition() {
    if (
      state.chapterTwoActive ||
      state.pendingChapterIntro === 2 ||
      interactionLocked
    ) {
      return;
    }

    interactionLocked = true;
    cancelMotion();
    elements.blackoutOverlay.hidden = false;
    elements.blackoutCaption.textContent = "";
    elements.blackoutCaption.classList.remove("is-visible");
    elements.blackoutOverlay.classList.remove("is-black");
    void elements.blackoutOverlay.offsetWidth;
    elements.blackoutOverlay.classList.add("is-black");

    window.setTimeout(() => {
      state = dispatch(state, {
        type: "queue-chapter-intro",
        chapter: 2,
      });
      saveGameState();
      render();
      soundscape.memoryShift();

      window.setTimeout(() => {
        elements.blackoutOverlay.classList.remove("is-black");
      }, 160);

      window.setTimeout(() => {
        interactionLocked = false;
        render();
        elements.blackoutOverlay.hidden = true;
        elements.blackoutOverlay.classList.remove("is-black");
      }, 1150);
    }, 900);
  }

  function runMateoErrandAnimation() {
    if (
      interactionLocked ||
      state.chapterTwoPhase !== "mateo-errand-pending"
    ) {
      return;
    }

    interactionLocked = true;
    cancelMotion();
    elements.mateoSprite.hidden = false;
    elements.mateoKeyIndicator.hidden = false;
    elements.mateoSprite.classList.remove("is-entering");
    elements.mateoSprite.classList.add("is-leaving");
    elements.mateoKeyIndicator.classList.remove("is-entering");
    elements.mateoKeyIndicator.classList.add("is-leaving");
    elements.interactionNote.classList.add("is-hidden");

    window.setTimeout(() => {
      elements.mateoSprite.hidden = true;
      elements.mateoKeyIndicator.hidden = true;
      showToast("Mateo 拿着钥匙前往小塔取书", 1700);

      window.setTimeout(() => {
        elements.mateoSprite.hidden = false;
        elements.mateoKeyIndicator.hidden = false;
        elements.mateoSprite.classList.remove("is-leaving");
        elements.mateoKeyIndicator.classList.remove("is-leaving");
        elements.mateoSprite.classList.add("is-entering");
        elements.mateoKeyIndicator.classList.add("is-entering");

        window.setTimeout(() => {
          elements.mateoSprite.classList.remove("is-entering");
          elements.mateoKeyIndicator.classList.remove("is-entering");
          elements.mateoSprite.classList.add("is-walking");
          elements.lecternBook.hidden = false;

          window.setTimeout(() => {
            elements.mateoSprite.classList.remove("is-walking");
            state = dispatch(state, { type: "finish-mateo-errand" });
            saveGameState();
            interactionLocked = false;
            render();
            showToast("Mateo 把书放在讲台上，回到了自己的课桌", 2200);
          }, 420);
        }, 1100);
      }, 650);
    }, 1180);
  }

  function startDaysLaterTransition() {
    if (
      interactionLocked ||
      state.chapterTwoPhase !== "days-later-pending"
    ) {
      return;
    }

    interactionLocked = true;
    cancelMotion();
    elements.blackoutCaption.textContent = "几天后……";
    elements.blackoutCaption.classList.remove("is-visible");
    elements.blackoutOverlay.hidden = false;
    elements.blackoutOverlay.classList.remove("is-black");
    void elements.blackoutOverlay.offsetWidth;
    elements.blackoutOverlay.classList.add("is-black");

    window.setTimeout(() => {
      elements.blackoutCaption.classList.add("is-visible");
    }, 650);

    window.setTimeout(() => {
      state = dispatch(state, { type: "start-days-later" });
      saveGameState();
      elements.blackoutCaption.classList.remove("is-visible");
      elements.blackoutOverlay.classList.remove("is-black");
      interactionLocked = false;
      render();
      window.setTimeout(() => {
        elements.blackoutOverlay.hidden = true;
        elements.blackoutCaption.textContent = "";
      }, 800);
    }, 1900);
  }

  function runCrackWorldTransformation() {
    if (
      interactionLocked ||
      !state.crackViewOpen ||
      !state.crackOpeningDialogueCompleted ||
      state.crackTransformationCompleted
    ) {
      return;
    }

    interactionLocked = true;
    elements.crackInnerBlackout.classList.remove("is-black");
    void elements.crackInnerBlackout.offsetWidth;
    elements.crackInnerBlackout.classList.add("is-black");

    window.setTimeout(() => {
      state = dispatch(state, { type: "transform-crack-world" });
      saveGameState();
      render();
      elements.bareTreeArt.hidden = false;
      elements.bareTreeArt.classList.remove("is-growing");
      void elements.bareTreeArt.offsetWidth;
      elements.bareTreeArt.classList.add("is-growing");
      soundscape.memoryShift();

      window.setTimeout(() => {
        elements.crackInnerBlackout.classList.remove("is-black");
      }, 500);

      window.setTimeout(() => {
        interactionLocked = false;
        render();
      }, 1850);
    }, 650);
  }

  function startEndingTransition() {
    if (
      interactionLocked ||
      state.endingStarted ||
      !state.goldenTreePuzzleCompleted
    ) {
      return;
    }

    interactionLocked = true;
    cancelMotion();
    elements.blackoutOverlay.hidden = false;
    elements.blackoutCaption.textContent = "";
    elements.blackoutCaption.classList.remove("is-visible");
    elements.blackoutOverlay.classList.remove("is-black");
    void elements.blackoutOverlay.offsetWidth;
    elements.blackoutOverlay.classList.add("is-black");

    window.setTimeout(() => {
      state = dispatch(state, { type: "start-ending" });
      saveGameState();
      render();
      soundscape.memoryShift();

      window.setTimeout(() => {
        elements.blackoutOverlay.classList.remove("is-black");
      }, 180);

      window.setTimeout(() => {
        interactionLocked = false;
        render();
        elements.blackoutOverlay.hidden = true;
      }, 1650);
    }, 900);
  }

  function startBirdFlightAnimation() {
    if (
      interactionLocked ||
      !state.birdPlaced ||
      state.birdFlightCompleted
    ) {
      return;
    }

    interactionLocked = true;
    elements.endingBird.hidden = false;
    elements.endingBird.classList.remove("is-gilded", "is-flying");
    void elements.endingBird.offsetWidth;
    elements.endingBird.classList.add("is-gilded");
    soundscape.chime();

    window.setTimeout(() => {
      elements.endingBird.classList.add("is-flying");
      soundscape.chime();
    }, 2400);

    window.setTimeout(() => {
      elements.endingBird.classList.remove("is-flying");
      state = dispatch(state, { type: "complete-bird-flight" });
      saveGameState();
      interactionLocked = false;
      render();
    }, 10200);
  }

  function showFinalScreen() {
    interactionLocked = true;
    pendingInteraction = null;
    movementPath = [];
    player.moving = false;
    elements.finalScreen.hidden = false;
    elements.finalRestartButton.focus();
  }

  function restartFromFinalScreen() {
    clearGameState();
    try {
      window.localStorage.removeItem(MANUAL_SAVE_KEY);
    } catch {
      // Ignore storage restrictions.
    }
    window.location.reload();
  }

  function returnToTitleFromFinalScreen() {
    clearGameState();
    window.location.reload();
  }

  function triggerGraveDialogue() {
    if (state.dialogueStep !== null) {
      advanceDialogue();
      return;
    }

    state = dispatch(state, {
      type: "click-hotspot",
      target: "ivo-grave",
    });
    saveGameState();
    soundscape.graveTap();
    render();
  }

  function handleGraveClick(event) {
    event?.preventDefault();
    event?.stopPropagation();
    if (state.scene !== "cemetery" || interactionLocked) {
      return;
    }

    if (state.dialogueStep !== null) {
      advanceDialogue();
      return;
    }

    if (state.chapterStarted && state.leafCollected) {
      state = dispatch(state, {
        type: "click-hotspot",
        target: "ivo-grave",
      });
      saveGameState();
      player.x = CLASSROOM_SPAWN.x;
      player.y = CLASSROOM_SPAWN.y;
      classroomTarget = null;
      render();
      return;
    }

    if (state.graveRead) {
      showToast("墓碑上的名字，仍然清晰可辨", 1500);
      return;
    }

    movementPath = [];
    walkNearGrave(triggerGraveDialogue);
  }

  function flyElementToInventory(sourceElement, sourceUrl, onComplete) {
    const leafRect = sourceElement.getBoundingClientRect();
    const targetRect = elements.inventoryList
      .querySelector(".item-slot")
      .getBoundingClientRect();
    const leaf = document.createElement("img");
    leaf.src = sourceUrl;
    leaf.alt = "";
    leaf.className = "jump-leaf";
    leaf.style.left = `${leafRect.left}px`;
    leaf.style.top = `${leafRect.top}px`;
    leaf.style.width = `${leafRect.width}px`;
    leaf.style.height = `${leafRect.height}px`;
    document.body.append(leaf);

    const deltaX =
      targetRect.left + targetRect.width / 2 - (leafRect.left + leafRect.width / 2);
    const deltaY =
      targetRect.top + targetRect.height / 2 - (leafRect.top + leafRect.height / 2);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        leaf.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(.38) rotate(290deg)`;
        leaf.style.opacity = "0.22";
      });
    });

    window.setTimeout(() => {
      leaf.remove();
      onComplete();
    }, 780);
  }

  function flyLeafToInventory(onComplete) {
    flyElementToInventory(elements.leafHotspot, "assets/leaf.svg", onComplete);
  }

  function performLeafPickup() {
    if (interactionLocked || !canCollectLeaf(state)) {
      return;
    }

    cancelMotion();
    interactionLocked = true;
    elements.leafHotspot.hidden = true;
    elements.interactionNote.classList.add("is-hidden");
    soundscape.leafRustle();

    flyLeafToInventory(() => {
      state = dispatch(state, {
        type: "click-hotspot",
        target: "golden-leaf",
      });
      saveGameState();
      render();
      soundscape.chime();
      showToast("获得物品：金色树叶", 1700);

      window.setTimeout(() => {
        elements.transitionWash.classList.remove("is-active");
        void elements.transitionWash.offsetWidth;
        elements.transitionWash.classList.add("is-active");
        soundscape.memoryShift();
      }, 420);

      window.setTimeout(() => {
        state = dispatch(state, { type: "enter-classroom" });
        saveGameState();
        render();
      }, 1250);

      window.setTimeout(() => {
        elements.chapterCard.hidden = false;
        interactionLocked = false;
        elements.dialogueBox.hidden = true;
        renderChapterCard();
        elements.chapterCard.focus?.();
      }, 2650);

      window.setTimeout(() => {
        elements.transitionWash.classList.remove("is-active");
      }, 3100);
    });
  }

  function handleLeafClick(event) {
    event?.preventDefault();
    event?.stopPropagation();
    if (
      interactionLocked ||
      !canCollectLeaf(state) ||
      !canControlPlayer()
    ) {
      return;
    }

    movementPath = [];
    walkNearLeaf(performLeafPickup);
  }

  function handleNotebookClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!canCollectNotebook(state) || interactionLocked) {
      return;
    }
    state = dispatch(state, {
      type: "click-hotspot",
      target: "ivo-notebook",
    });
    saveGameState();
    soundscape.leafRustle();
    render();
    showToast("获得物品：Ivo 的笔记本", 1900);
  }

  function handleDoorbellClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!state.chapterOneActive || state.doorbellRung || interactionLocked) {
      return;
    }

    state = dispatch(state, {
      type: "click-hotspot",
      target: "doorbell",
    });
    saveGameState();
    soundscape.graveTap();
    render();
    elements.ivoSprite.hidden = false;
    elements.ivoSprite.classList.remove("is-leaving");
    elements.ivoSprite.classList.add("is-entering");
    showToast("门铃响了。Ivo 抱着书走进教室", 1800);
    window.setTimeout(() => {
      elements.ivoSprite.classList.remove("is-entering");
      elements.ivoSprite.classList.add("is-walking");
      window.setTimeout(() => {
        elements.ivoSprite.classList.remove("is-walking");
      }, 420);
    }, 1000);
  }

  function handleMateoClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (interactionLocked || state.activeChapterDialogue) {
      return;
    }
    const hadDialogue = Boolean(state.activeChapterDialogue);
    state = dispatch(state, {
      type: "click-hotspot",
      target: "mateo",
    });
    const hasDialogue = Boolean(state.activeChapterDialogue);
    if (!hadDialogue && !hasDialogue) {
      showToast(
        state.mateoEventCompleted
          ? "Mateo 抿紧嘴唇，不再说话"
          : "Mateo 正低头看着课本，似乎还没有开口",
        1700,
      );
      return;
    }
    saveGameState();
    soundscape.click();
    cancelMotion();
    render();
  }

  function handleCemeteryGoldenTreeClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (
      interactionLocked ||
      state.scene !== "cemetery" ||
      !state.cemeteryGoldenTreeVisible
    ) {
      return;
    }
    state = dispatch(state, {
      type: "click-hotspot",
      target: "cemetery-golden-tree",
    });
    if (!state.activeChapterDialogue) {
      return;
    }
    saveGameState();
    soundscape.click();
    render();
  }

  function handleAnaDeskClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (
      interactionLocked ||
      state.chapterTwoPhase !== "piggy-available"
    ) {
      return;
    }
    state = dispatch(state, {
      type: "click-hotspot",
      target: "ana-desk",
    });
    saveGameState();
    soundscape.click();
    render();
      showToast("获得物品：存钱罐", 2400);
  }

  function handleGroundCoinsClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (
      interactionLocked ||
      state.chapterTwoPhase !== "coins-available"
    ) {
      return;
    }
    state = dispatch(state, { type: "collect-coins" });
    saveGameState();
    soundscape.chime();
    render();
    showToast("收起了五枚钱币", 1900);
  }

  function handleIvoClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (interactionLocked || state.activeChapterDialogue) {
      return;
    }
    state = dispatch(state, {
      type: "click-hotspot",
      target: "ivo",
    });
    if (!state.activeChapterDialogue) {
      showToast(
        state.flowerTalkCompleted
          ? "Ivo 望着地板，似乎还在想着那些金色的花"
          : state.ivoReturned
            ? "Ivo 刚从右门回来，正等着 Ana 开口"
            : state.ivoTalkCompleted
              ? "Ivo 已经往小塔去了"
          : "Ivo 站在 Leocadia 身旁，暂时没有回应",
        1700,
      );
      return;
    }
    saveGameState();
    soundscape.click();
    cancelMotion();
    render();
  }

  function handleLeocadiaClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (interactionLocked || state.activeChapterDialogue) {
      return;
    }
    showToast(
      state.ivoPresent
        ? "Leocadia 抬起眼睛，提醒 Ana 保持安静"
        : "Leocadia 正在检查课桌上的书本",
      1800,
    );
  }

  function handleRightDoorClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (interactionLocked || state.activeChapterDialogue) {
      return;
    }

    if (state.chapterTwoActive) {
      if (!state.inventory.includes("tower-key")) {
        showToast("门没有打开", 1800);
        return;
      }
      state = dispatch(state, { type: "enter-exterior" });
      if (state.scene === "exterior") {
        saveGameState();
        player.x = 184;
        player.y = 226;
        player.facing = "right";
        classroomTarget = null;
        render();
        soundscape.click();
      }
      return;
    }

    showToast(
      state.ivoTalkCompleted
        ? "通往小塔的路暂时不对 Ana 开放"
        : "门后是通往小塔的走廊，现在还不能离开教室",
      2200,
    );
  }

  function handleExteriorSchoolDoorClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (interactionLocked) {
      return;
    }
    state = dispatch(state, { type: "return-to-classroom" });
    saveGameState();
    player.x = 326;
    player.y = CLASSROOM_SPAWN.y;
    player.facing = "left";
    classroomTarget = null;
    render();
    soundscape.click();
  }

  function handleExteriorTowerDoorClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (interactionLocked) {
      return;
    }
    if (!state.towerUnlocked) {
      showToast("门没有打开", 1800);
      return;
    }
    state = dispatch(state, { type: "enter-tower" });
    if (state.scene !== "tower") {
      return;
    }
    saveGameState();
    player.x = 192;
    player.y = 220;
    player.facing = "up";
    classroomTarget = null;
    render();
    soundscape.graveTap();
  }

  function handleArzaduFlowerClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (
      interactionLocked ||
      state.arzaduFlowerCollected
    ) {
      return;
    }
    state = dispatch(state, {
      type: "click-hotspot",
      target: "arzadu-flower",
    });
    if (!state.arzaduFlowerCollected) {
      return;
    }
    saveGameState();
    render();
    soundscape.chime();
    showToast("获得物品：阿尔萨杜花", 1900);
  }

  function handleTowerExitClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (interactionLocked) {
      return;
    }
    const hadCompletedChapter = state.chapterTwoComplete;
    state = dispatch(state, { type: "leave-tower" });
    saveGameState();
    player.x = 316;
    player.y = 226;
    player.facing = "down";
    classroomTarget = null;
    render();
    soundscape.click();
    if (!hadCompletedChapter && state.chapterTwoComplete) {
      playChapterTwoEnding();
    }
  }

  function handleTowerCabinetClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (interactionLocked || state.towerCabinetMoved) {
      return;
    }

    interactionLocked = true;
    cancelMotion();
    elements.towerCabinetArt.classList.add("is-moved");
    elements.towerCabinetHotspot.hidden = true;
    soundscape.graveTap();

    window.setTimeout(() => {
      state = dispatch(state, { type: "move-tower-cabinet" });
      saveGameState();
      interactionLocked = false;
      render();
      showToast("柜子被推开，墙上的裂缝露了出来", 2300);
    }, 720);
  }

  function handleTowerCrackClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (interactionLocked || !state.towerCabinetMoved) {
      return;
    }
    state = dispatch(state, { type: "open-crack-view" });
    saveGameState();
    render();
    soundscape.click();
    const focusTarget =
      state.pendingChapterIntro === 3
        ? elements.continueButton
        : state.activeChapterDialogue !== null
          ? elements.crackDialogueNext
          : elements.crackCloseButton;
    window.setTimeout(() => focusTarget.focus(), 30);
  }

  function handleCrackClose() {
    if (!state.crackViewOpen || interactionLocked) {
      return;
    }

    state = dispatch(state, { type: "close-crack-view" });
    saveGameState();
    render();
    soundscape.click();
    window.setTimeout(() => elements.towerCrackHotspot.focus(), 30);
  }

  function playChapterTwoEnding() {
    interactionLocked = true;
    elements.blackoutCaption.textContent = "第二章 · 完";
    elements.blackoutCaption.classList.remove("is-visible");
    elements.blackoutOverlay.hidden = false;
    elements.blackoutOverlay.classList.remove("is-black");
    void elements.blackoutOverlay.offsetWidth;
    elements.blackoutOverlay.classList.add("is-black");

    window.setTimeout(() => {
      elements.blackoutCaption.classList.add("is-visible");
    }, 600);

    window.setTimeout(() => {
      elements.blackoutCaption.classList.remove("is-visible");
      elements.blackoutOverlay.classList.remove("is-black");
      interactionLocked = false;
      render();
      showToast("墙后的荒原显露出来", 2200);
      window.setTimeout(() => {
        elements.blackoutOverlay.hidden = true;
        elements.blackoutCaption.textContent = "";
      }, 800);
    }, 2300);
  }

  function handleClassroomLeafClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (
      interactionLocked ||
      !state.chapterGoldLeafAvailable ||
      state.chapterGoldLeafCollected
    ) {
      return;
    }

    cancelMotion();
    interactionLocked = true;
    elements.classroomLeafHotspot.hidden = true;
    soundscape.leafRustle();

    flyElementToInventory(
      elements.classroomLeafHotspot,
      "assets/leaf.svg",
      () => {
        state = dispatch(state, {
          type: "click-hotspot",
          target: "chapter-golden-leaf",
        });
        saveGameState();
        render();
        soundscape.chime();
        showToast("获得物品：Ivo 掉落的金叶", 2100);
        interactionLocked = false;
        window.setTimeout(startIvoReturnSequence, 450);
      },
    );
  }

  function handleBirdClick(event) {
    event.preventDefault();
    if (!state.notebookOpen || state.birdCollected || interactionLocked) {
      return;
    }
    state = dispatch(state, { type: "collect-bird" });
    saveGameState();
    soundscape.chime();
    render();
    showToast("小鸟飞出了纸页，停在物品栏里", 1900);
  }

  function closeNotebook() {
    if (!state.notebookOpen) {
      return;
    }
    state = dispatch(state, { type: "close-notebook" });
    saveGameState();
    render();
  }

  function toggleHintMode() {
    if (interactionLocked) {
      return;
    }
    state = dispatch(state, { type: "toggle-hints" });
    soundscape.click();
    render();
    if (state.hintMode) {
      showToast("可交互区域已显示", 1200);
    }
  }

  function openSettings() {
    if (interactionLocked && !state.gameCompleted) {
      return;
    }
    lastFocusedElement = document.activeElement;
    refreshManualSaveControls();
    elements.settingsPanel.hidden = false;
    window.setTimeout(() => elements.resumeButton.focus(), 20);
  }

  function closeSettings() {
    elements.settingsPanel.hidden = true;
    if (lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus();
    }
  }

  function resetPlayer() {
    player.x = PLAYER_SPAWN.x;
    player.y = PLAYER_SPAWN.y;
    player.facing = "down";
    player.moving = false;
    movementPath = [];
    pendingInteraction = null;
    pressedKeys.clear();
    walkFrame = 0;
    elements.walkMarker.classList.remove("is-visible");
    renderPlayer();
  }

  function resetGame() {
    window.clearTimeout(toastTimer);
    clearGameState();
    state = createGameState();
    interactionLocked = false;
    ivoReturnSequenceStarted = false;
    elements.dialogueBox.hidden = true;
    elements.chapterCard.hidden = true;
    elements.finalScreen.hidden = true;
    elements.blackoutOverlay.hidden = true;
    elements.blackoutCaption.textContent = "";
    elements.blackoutCaption.classList.remove("is-visible");
    elements.blackoutOverlay.classList.remove("is-black");
    elements.transitionWash.classList.remove("is-active");
    inventoryDrag?.ghost.remove();
    suppressInventoryClick = false;
    resetPlayer();
    render();
    showToast("故事已回到墓园", 1500);
  }

  function moveInventoryGhost(event) {
    if (!inventoryDrag) {
      return;
    }
    inventoryDrag.ghost.style.left = `${event.clientX}px`;
    inventoryDrag.ghost.style.top = `${event.clientY}px`;
  }

  function finishInventoryDrag(event) {
    if (!inventoryDrag) {
      return;
    }

    const { itemId, ghost } = inventoryDrag;
    const dropTarget = document.elementFromPoint(event.clientX, event.clientY);
    const droppedOnFloor =
      state.scene === "classroom" &&
      dropTarget &&
      elements.classroomLayer.contains(dropTarget);
    const droppedOnMateo =
      state.scene === "classroom" &&
      dropTarget &&
      (dropTarget === elements.mateoHotspot ||
        elements.mateoHotspot.contains(dropTarget));
    const droppedOnTowerDoor =
      state.scene === "exterior" &&
      dropTarget &&
      (dropTarget === elements.exteriorTowerDoorHotspot ||
        elements.exteriorTowerDoorHotspot.contains(dropTarget));
    const droppedOnTreeLeft =
      isSnowTreeViewVisible() &&
      dropTarget &&
      (dropTarget === elements.treeLeafLeftHotspot ||
        elements.treeLeafLeftHotspot.contains(dropTarget));
    const droppedOnTreeRight =
      isSnowTreeViewVisible() &&
      dropTarget &&
      (dropTarget === elements.treeLeafRightHotspot ||
        elements.treeLeafRightHotspot.contains(dropTarget));
    const droppedOnTreeFlower =
      isSnowTreeViewVisible() &&
      dropTarget &&
      (dropTarget === elements.treeFlowerHotspot ||
        elements.treeFlowerHotspot.contains(dropTarget));
    const droppedOnCemeteryTree =
      state.scene === "cemetery" &&
      dropTarget &&
      (dropTarget === elements.cemeteryGoldenTreeHotspot ||
        elements.cemeteryGoldenTreeHotspot.contains(dropTarget));
    ghost.remove();
    inventoryDrag = null;
    window.setTimeout(() => {
      suppressInventoryClick = false;
    }, 250);

    if (
      itemId === "piggy-bank" &&
      droppedOnFloor &&
      state.chapterTwoPhase === "piggy-collected"
    ) {
      const rect = elements.classroomLayer.getBoundingClientRect();
      const left = ((event.clientX - rect.left) / rect.width) * 100;
      const top = ((event.clientY - rect.top) / rect.height) * 100;
      elements.groundCoinsHotspot.style.left = `${left}%`;
      elements.groundCoinsHotspot.style.top = `${top}%`;
      createPiggyShatter(event.clientX, event.clientY);
      state = dispatch(state, { type: "break-piggy-bank" });
      saveGameState();
      render();
      soundscape.graveTap();
      showToast("存钱罐摔碎了，五枚钱币滚落到地上", 2200);
    } else if (
      itemId === "coin" &&
      droppedOnMateo &&
      state.chapterTwoPhase === "coins-collected"
    ) {
      state = dispatch(state, { type: "exchange-coins-with-mateo" });
      saveGameState();
      render();
      soundscape.chime();
      showToast("Mateo 收下钱币，把钥匙交给了 Ana", 2400);
    } else if (
      itemId === "tower-key" &&
      droppedOnTowerDoor &&
      !state.towerUnlocked
    ) {
      state = dispatch(state, { type: "unlock-tower-with-key" });
      saveGameState();
      render();
      soundscape.graveTap();
      showToast("钥匙转动了两圈，小塔的门锁打开了", 2200);
    } else if (
      itemId === "golden-leaf" &&
      (droppedOnTreeLeft || droppedOnTreeRight)
    ) {
      state = dispatch(state, {
        type: "place-golden-leaf",
        side: droppedOnTreeLeft ? "left" : "right",
      });
      saveGameState();
      render();
      soundscape.chime();
    } else if (
      itemId === "arzadu-flower" &&
      droppedOnTreeFlower
    ) {
      state = dispatch(state, { type: "place-arzadu-flower" });
      saveGameState();
      render();
      soundscape.chime();
    } else if (
      itemId === "bird" &&
      droppedOnCemeteryTree
    ) {
      state = dispatch(state, { type: "place-bird-on-tree" });
      if (state.birdPlaced) {
        saveGameState();
        render();
        startBirdFlightAnimation();
      }
    }
  }

  function createPiggyShatter(clientX, clientY) {
    const rect = elements.classroomLayer.getBoundingClientRect();
    const startX = clientX - rect.left;
    const startY = clientY - rect.top;
    for (let index = 0; index < 7; index += 1) {
      const fragment = document.createElement("span");
      fragment.className = "piggy-fragment";
      fragment.style.left = `${startX + (index % 3) * 5}px`;
      fragment.style.top = `${startY - 8 - Math.floor(index / 3) * 5}px`;
      fragment.style.setProperty(
        "--fragment-x",
        `${-34 + index * 12}px`,
      );
      fragment.style.setProperty(
        "--fragment-y",
        `${-25 - (index % 4) * 9}px`,
      );
      fragment.style.setProperty(
        "--fragment-r",
        `${90 + index * 47}deg`,
      );
      elements.classroomLayer.append(fragment);
      window.setTimeout(() => fragment.remove(), 700);
    }
  }

  function handleInventoryPointerDown(event) {
    const slot = event.target.closest(".item-slot.is-filled");
    if (!slot) {
      return;
    }
    const itemId = slot.dataset.item;
    const canDragPiggy =
      itemId === "piggy-bank" &&
      state.chapterTwoPhase === "piggy-collected";
    const canDragCoins =
      itemId === "coin" &&
      state.chapterTwoPhase === "coins-collected";
    const canDragKey =
      itemId === "tower-key" &&
      state.scene === "exterior" &&
      !state.towerUnlocked;
    const canDragLeaves =
      itemId === "golden-leaf" &&
      isSnowTreeViewVisible() &&
      state.chapterThreeExploreUnlocked &&
      state.activeChapterDialogue === null &&
      (!state.goldenTreeLeftLeavesPlaced ||
        !state.goldenTreeRightLeavesPlaced);
    const canDragArzadu =
      itemId === "arzadu-flower" &&
      isSnowTreeViewVisible() &&
      state.chapterThreeExploreUnlocked &&
      state.activeChapterDialogue === null &&
      !state.arzaduFlowerPlaced;
    const canDragBird =
      itemId === "bird" &&
      state.scene === "cemetery" &&
      state.cemeteryGoldenTreeVisible &&
      state.activeChapterDialogue === null &&
      !state.birdPlaced;
    if (
      !canDragPiggy &&
      !canDragCoins &&
      !canDragKey &&
      !canDragLeaves &&
      !canDragArzadu &&
      !canDragBird
    ) {
      return;
    }

    const item = ITEM_DEFINITIONS[itemId];
    const ghost = document.createElement("img");
    ghost.className = "drag-ghost";
    ghost.src = item.icon;
    ghost.alt = "";
    ghost.style.left = `${event.clientX}px`;
    ghost.style.top = `${event.clientY}px`;
    document.body.append(ghost);
    if (
      typeof slot.setPointerCapture === "function" &&
      Number.isInteger(event.pointerId)
    ) {
      try {
        slot.setPointerCapture(event.pointerId);
      } catch {
        // Synthetic pointer events do not own a native pointer to capture.
      }
    }
    inventoryDrag = { ghost, itemId };
    suppressInventoryClick = true;
    event.preventDefault();
  }

  function handleItemClick(event) {
    if (suppressInventoryClick) {
      suppressInventoryClick = false;
      return;
    }
    const slot = event.target.closest(".item-slot");
    if (!slot || !slot.classList.contains("is-filled")) {
      return;
    }
    const itemId = slot.dataset.item;
    soundscape.click();

    if (itemId === "ivo-notebook") {
      state = dispatch(state, { type: "open-notebook" });
      saveGameState();
      render();
      window.setTimeout(() => elements.birdHotspot.focus(), 30);
      return;
    }

    if (itemId === "bird") {
      showToast("小鸟", 1600);
      return;
    }

    if (itemId === "piggy-bank") {
      showToast("存钱罐", 1600);
      return;
    }

    if (itemId === "coin") {
      const count = Number(slot.dataset.count || 1);
      showToast(`钱币${count > 1 ? ` ×${count}` : ""}`, 1800);
      return;
    }

    if (itemId === "arzadu-flower") {
      showToast("阿尔萨杜花", 1600);
      return;
    }

    if (itemId === "golden-leaf") {
      const count = Number(slot.dataset.count || 1);
      showToast(
        `金色树叶${count > 1 ? ` ×${count}` : ""}`,
        1600,
      );
      return;
    }

    showToast(
      ITEM_DEFINITIONS[itemId]?.label || "物品",
      1600,
    );
  }

  function handleStart() {
    soundscape.start();
    started = true;
    elements.startButton.disabled = true;
    elements.startScreen.classList.add("is-dismissed");
    window.setTimeout(() => {
      elements.startScreen.hidden = true;
      elements.graveHotspot.focus({ preventScroll: true });
      if (state.ivoReturnPending) {
        window.setTimeout(startIvoReturnSequence, 500);
      }
      if (
        state.flowerTalkCompleted &&
        !state.chapterTwoActive &&
        state.pendingChapterIntro === null
      ) {
        window.setTimeout(startChapterTwoTransition, 500);
      }
      if (state.chapterTwoPhase === "mateo-errand-pending") {
        window.setTimeout(runMateoErrandAnimation, 500);
      }
      if (state.chapterTwoPhase === "days-later-pending") {
        window.setTimeout(startDaysLaterTransition, 500);
      }
      if (
        isCrackViewerVisible() &&
        state.crackOpeningDialogueCompleted &&
        !state.crackTransformationCompleted
      ) {
        window.setTimeout(runCrackWorldTransformation, 500);
      }
      if (
        state.goldenTreePuzzleCompleted &&
        !state.endingStarted &&
        state.activeChapterDialogue === null
      ) {
        window.setTimeout(startEndingTransition, 500);
      }
      if (state.birdPlaced && !state.birdFlightCompleted) {
        window.setTimeout(startBirdFlightAnimation, 500);
      }
      if (state.gameCompleted) {
        window.setTimeout(showFinalScreen, 500);
      }
    }, 850);
  }

  function continueFromChapterCard() {
    const chapter = state.pendingChapterIntro;
    if (chapter === 1) {
      state = dispatch(state, { type: "start-chapter-one" });
      player.x = CLASSROOM_SPAWN.x;
      player.y = CLASSROOM_SPAWN.y;
      player.facing = "right";
      classroomTarget = null;
    } else if (chapter === 2) {
      state = dispatch(state, { type: "start-chapter-two" });
    } else if (chapter === 3) {
      state = dispatch(state, { type: "start-chapter-three" });
    } else {
      return;
    }
    saveGameState();
    render();
    soundscape.click();
    const focusTarget =
      chapter === 3
        ? elements.crackDialogueNext
        : chapter === 1
          ? elements.notebookHotspot
          : elements.mateoHotspot;
    window.setTimeout(() => focusTarget.focus({ preventScroll: true }), 30);
  }

  function reviewOpening() {
    elements.chapterCard.hidden = true;
    state = createGameState();
    clearGameState();
    resetPlayer();
    render();
    soundscape.click();
  }

  function handleGroundClick(event) {
    if (
      event.target.closest("button") ||
      event.target.closest(".dialogue-box") ||
      !canControlPlayer()
    ) {
      return;
    }
    const point = worldPointFromPointer(event);
    showWalkMarker(point);
    pendingInteraction = null;

    if (state.scene !== "cemetery") {
      movementPath = [];
      classroomTarget = point;
      player.facing = directionFromVector(
        point.x - player.x,
        point.y - player.y,
      );
      player.moving = Math.hypot(
        point.x - player.x,
        point.y - player.y,
      ) > 2;
      renderPlayer();
      return;
    }

    movePlayerTo(point);
  }

  function movementVectorFromKeys() {
    let x = 0;
    let y = 0;
    if (pressedKeys.has("arrowleft") || pressedKeys.has("a")) x -= 1;
    if (pressedKeys.has("arrowright") || pressedKeys.has("d")) x += 1;
    if (pressedKeys.has("arrowup") || pressedKeys.has("w")) y -= 1;
    if (pressedKeys.has("arrowdown") || pressedKeys.has("s")) y += 1;
    return { x, y };
  }

  function finishPendingInteraction() {
    player.moving = false;
    movementPath = [];
    setPlayerSprite();
    const callback = pendingInteraction;
    pendingInteraction = null;
    if (callback) {
      callback();
    }
  }

  function updatePlayerMovement(deltaMs) {
    if (state.scene !== "cemetery") {
      updateClassroomMovement(deltaMs);
      return;
    }

    if (!canControlPlayer()) {
      player.moving = false;
      setPlayerSprite();
      return;
    }

    const input = movementVectorFromKeys();
    const speed = 72;
    if (input.x !== 0 || input.y !== 0) {
      movementPath = [];
      pendingInteraction = null;
      const magnitude = Math.hypot(input.x, input.y) || 1;
      const dx = (input.x / magnitude) * speed * (deltaMs / 1000);
      const dy = (input.y / magnitude) * speed * (deltaMs / 1000);
      const previous = { x: player.x, y: player.y };
      const moved = tryMove(player, dx, dy, isBlockedWorld);
      player.x = moved.x;
      player.y = moved.y;
      player.facing = directionFromVector(input.x, input.y);
      player.moving = player.x !== previous.x || player.y !== previous.y;
      if (player.moving) {
        stepClock += deltaMs;
        walkFrame = Math.floor(stepClock / 150);
        renderPlayer();
      }
      return;
    }

    if (movementPath.length === 0) {
      player.moving = false;
      setPlayerSprite();
      return;
    }

    const target = movementPath[0];
    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const distance = Math.hypot(dx, dy);
    if (distance <= 1.5) {
      player.x = target.x;
      player.y = target.y;
      movementPath.shift();
      renderPlayer();
      if (movementPath.length === 0) {
        finishPendingInteraction();
      }
      return;
    }

    const step = speed * (deltaMs / 1000);
    const moveX = (dx / distance) * Math.min(step, distance);
    const moveY = (dy / distance) * Math.min(step, distance);
    const previous = { x: player.x, y: player.y };
    const moved = tryMove(player, moveX, moveY, isBlockedWorld);
    player.x = moved.x;
    player.y = moved.y;
    player.facing = directionFromVector(dx, dy);
    player.moving = player.x !== previous.x || player.y !== previous.y;
    if (player.moving) {
      stepClock += deltaMs;
      walkFrame = Math.floor(stepClock / 150);
      renderPlayer();
    } else {
      movementPath = [];
      pendingInteraction = null;
      player.moving = false;
      setPlayerSprite();
    }
  }

  function updateClassroomMovement(deltaMs) {
    if (!canControlPlayer()) {
      player.moving = false;
      classroomTarget = null;
      renderPlayer();
      return;
    }

    const input = movementVectorFromKeys();
    const speed = 62;
    const bounds =
      state.scene === "exterior"
        ? EXTERIOR_BOUNDS
        : state.scene === "tower"
          ? TOWER_BOUNDS
          : CLASSROOM_BOUNDS;
    let dx = 0;
    let dy = 0;

    if (input.x !== 0 || input.y !== 0) {
      classroomTarget = null;
      const magnitude = Math.hypot(input.x, input.y) || 1;
      const step = speed * (deltaMs / 1000);
      dx = (input.x / magnitude) * step;
      dy = (input.y / magnitude) * step;
      player.facing = directionFromVector(input.x, input.y);
    } else if (classroomTarget !== null) {
      const stepped = stepToward(
        player,
        classroomTarget,
        speed * (deltaMs / 1000),
        bounds,
      );
      player.x = stepped.x;
      player.y = stepped.y;
      player.facing = stepped.facing;
      player.moving = stepped.moving;
      if (stepped.reached) {
        classroomTarget = null;
      }
      stepClock += deltaMs;
      walkFrame = Math.floor(stepClock / 150);
      renderPlayer();
      return;
    } else {
      if (player.moving) {
        player.moving = false;
        renderPlayer();
      }
      return;
    }

    const previous = { x: player.x, y: player.y };
    player.x = Math.max(
      bounds.minX,
      Math.min(bounds.maxX, player.x + dx),
    );
    player.y = Math.max(
      bounds.minY,
      Math.min(bounds.maxY, player.y + dy),
    );
    player.moving = player.x !== previous.x || player.y !== previous.y;
    stepClock += deltaMs;
    walkFrame = Math.floor(stepClock / 150);
    renderPlayer();
  }

  function animatePlayer(timestamp) {
    if (!lastFrameTime) lastFrameTime = timestamp;
    const deltaMs = Math.min(timestamp - lastFrameTime, 40);
    lastFrameTime = timestamp;
    updatePlayerMovement(deltaMs);
    window.requestAnimationFrame(animatePlayer);
  }

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      showToast("当前浏览器不允许进入全屏", 1800);
    }
  }

  function toggleSound() {
    const enabled = soundscape.toggle();
    elements.soundButtonState.textContent = enabled ? "开启" : "关闭";
    elements.soundButton.setAttribute("aria-pressed", String(enabled));
  }

  elements.graveHotspot.addEventListener("click", handleGraveClick);
  elements.cemeteryGoldenTreeHotspot.addEventListener(
    "click",
    handleCemeteryGoldenTreeClick,
  );
  elements.leafHotspot.addEventListener("click", handleLeafClick);
  elements.notebookHotspot.addEventListener("click", handleNotebookClick);
  elements.doorbellHotspot.addEventListener("click", handleDoorbellClick);
  elements.mateoHotspot.addEventListener("click", handleMateoClick);
  elements.anaDeskHotspot.addEventListener("click", handleAnaDeskClick);
  elements.groundCoinsHotspot.addEventListener(
    "click",
    handleGroundCoinsClick,
  );
  elements.leocadiaHotspot.addEventListener("click", handleLeocadiaClick);
  elements.ivoHotspot.addEventListener("click", handleIvoClick);
  elements.rightDoorHotspot.addEventListener("click", handleRightDoorClick);
  elements.exteriorSchoolDoorHotspot.addEventListener(
    "click",
    handleExteriorSchoolDoorClick,
  );
  elements.exteriorTowerDoorHotspot.addEventListener(
    "click",
    handleExteriorTowerDoorClick,
  );
  elements.arzaduFlowerHotspot.addEventListener(
    "click",
    handleArzaduFlowerClick,
  );
  elements.towerExitHotspot.addEventListener("click", handleTowerExitClick);
  elements.towerCabinetHotspot.addEventListener(
    "click",
    handleTowerCabinetClick,
  );
  elements.towerCrackHotspot.addEventListener("click", handleTowerCrackClick);
  elements.classroomLeafHotspot.addEventListener(
    "click",
    handleClassroomLeafClick,
  );
  elements.birdHotspot.addEventListener("click", handleBirdClick);
  elements.crackCloseButton.addEventListener("click", handleCrackClose);
  elements.notebookClose.addEventListener("click", closeNotebook);
  elements.notebookViewer.addEventListener("click", (event) => {
    if (event.target === elements.notebookViewer) {
      closeNotebook();
    }
  });
  elements.cemeteryLayer.addEventListener("click", handleGroundClick);
  elements.classroomLayer.addEventListener("click", handleGroundClick);
  elements.exteriorLayer.addEventListener("click", handleGroundClick);
  elements.towerLayer.addEventListener("click", handleGroundClick);
  elements.dialogueNext.addEventListener("click", advanceDialogue);
  elements.crackDialogueNext.addEventListener("click", advanceDialogue);
  elements.dialogueBox.addEventListener("click", (event) => {
    if (!event.target.closest("button")) {
      advanceDialogue();
    }
  });
  elements.eyeButton.addEventListener("click", toggleHintMode);
  elements.settingsButton.addEventListener("click", openSettings);
  elements.finalSettingsButton.addEventListener("click", openSettings);
  elements.closeSettingsButton.addEventListener("click", closeSettings);
  elements.resumeButton.addEventListener("click", closeSettings);
  elements.restartButton.addEventListener("click", () => {
    closeSettings();
    resetGame();
  });
  elements.fullscreenButton.addEventListener("click", toggleFullscreen);
  elements.soundButton.addEventListener("click", toggleSound);
  elements.manualSaveButton.addEventListener("click", saveManualGame);
  elements.manualLoadButton.addEventListener("click", loadManualGame);
  elements.finalRestartButton.addEventListener(
    "click",
    restartFromFinalScreen,
  );
  elements.finalTitleButton.addEventListener(
    "click",
    returnToTitleFromFinalScreen,
  );
  elements.startButton.addEventListener("click", handleStart);
  elements.inventoryList.addEventListener(
    "pointerdown",
    handleInventoryPointerDown,
  );
  document.addEventListener("pointermove", moveInventoryGhost);
  document.addEventListener("pointerup", finishInventoryDrag);
  document.addEventListener("pointercancel", finishInventoryDrag);
  elements.inventoryList.addEventListener("click", handleItemClick);
  elements.continueButton.addEventListener("click", continueFromChapterCard);
  elements.reviewOpeningButton.addEventListener("click", reviewOpening);
  elements.settingsPanel.addEventListener("click", (event) => {
    if (event.target === elements.settingsPanel) {
      closeSettings();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!elements.startScreen.hidden && elements.startScreen.classList.contains("is-dismissed")) {
      return;
    }

    if (event.key === "Escape") {
      if (!elements.settingsPanel.hidden) {
        closeSettings();
      } else {
        openSettings();
      }
      return;
    }

    const movementKey = event.key.toLowerCase();
    if (
      ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(
        movementKey,
      ) &&
      canControlPlayer()
    ) {
      event.preventDefault();
      pressedKeys.add(movementKey);
      movementPath = [];
      pendingInteraction = null;
      classroomTarget = null;
      return;
    }

    if (
      (event.key === " " || event.key === "Enter") &&
      (state.dialogueStep !== null || state.activeChapterDialogue !== null) &&
      elements.settingsPanel.hidden
    ) {
      event.preventDefault();
      advanceDialogue();
    }
  });

  document.addEventListener("keyup", (event) => {
    pressedKeys.delete(event.key.toLowerCase());
  });

  window.addEventListener("blur", () => {
    pressedKeys.clear();
  });

  function createSoundscape() {
    let audioContext = null;
    let master = null;
    let ambientGain = null;
    let enabled = true;
    let started = false;

    function ensureContext() {
      if (audioContext) {
        return true;
      }

      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) {
        return false;
      }

      audioContext = new Context();
      master = audioContext.createGain();
      master.gain.value = enabled ? 0.32 : 0;
      master.connect(audioContext.destination);
      return true;
    }

    function createNoiseBuffer() {
      const seconds = 2;
      const buffer = audioContext.createBuffer(
        1,
        audioContext.sampleRate * seconds,
        audioContext.sampleRate,
      );
      const channel = buffer.getChannelData(0);
      let last = 0;
      for (let index = 0; index < channel.length; index += 1) {
        const white = Math.random() * 2 - 1;
        last = last * 0.82 + white * 0.18;
        channel[index] = last;
      }
      return buffer;
    }

    function start() {
      if (started || !ensureContext()) {
        return;
      }
      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      started = true;
      const noise = audioContext.createBufferSource();
      const filter = audioContext.createBiquadFilter();
      ambientGain = audioContext.createGain();
      noise.buffer = createNoiseBuffer();
      noise.loop = true;
      filter.type = "lowpass";
      filter.frequency.value = 880;
      filter.Q.value = 0.5;
      ambientGain.gain.value = 0.058;
      noise.connect(filter);
      filter.connect(ambientGain);
      ambientGain.connect(master);
      noise.start();

      [44, 66].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = index === 0 ? "sine" : "triangle";
        oscillator.frequency.value = frequency;
        gain.gain.value = index === 0 ? 0.018 : 0.009;
        oscillator.connect(gain);
        gain.connect(master);
        oscillator.start();
      });
    }

    function tone(frequency, duration, options = {}) {
      if (!ensureContext() || !enabled) {
        return;
      }
      if (audioContext.state === "suspended") {
        audioContext.resume();
      }
      const now = audioContext.currentTime;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = options.type || "sine";
      oscillator.frequency.setValueAtTime(frequency, now);
      if (options.endFrequency) {
        oscillator.frequency.exponentialRampToValueAtTime(
          options.endFrequency,
          now + duration,
        );
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(options.volume || 0.035, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start(now);
      oscillator.stop(now + duration + 0.03);
    }

    function click() {
      tone(150, 0.07, { type: "triangle", volume: 0.018, endFrequency: 92 });
    }

    function graveTap() {
      tone(72, 0.28, { type: "sine", volume: 0.024, endFrequency: 45 });
      window.setTimeout(() => tone(128, 0.18, { volume: 0.012 }), 45);
    }

    function leafRustle() {
      tone(440, 0.3, { type: "triangle", volume: 0.018, endFrequency: 210 });
    }

    function chime() {
      [659.25, 987.77, 1318.51].forEach((frequency, index) => {
        window.setTimeout(() => {
          tone(frequency, 1.8, { type: "sine", volume: 0.024 / (index + 1) });
        }, index * 100);
      });
    }

    function memoryShift() {
      tone(96, 2.2, { type: "triangle", volume: 0.032, endFrequency: 38 });
      if (ambientGain) {
        const now = audioContext.currentTime;
        ambientGain.gain.cancelScheduledValues(now);
        ambientGain.gain.setValueAtTime(ambientGain.gain.value, now);
        ambientGain.gain.exponentialRampToValueAtTime(0.018, now + 1.8);
      }
    }

    function toggle() {
      enabled = !enabled;
      if (master) {
        master.gain.setTargetAtTime(enabled ? 0.32 : 0, audioContext.currentTime, 0.08);
      }
      return enabled;
    }

    return {
      start,
      click,
      graveTap,
      leafRustle,
      chime,
      memoryShift,
      toggle,
    };
  }

  drawPixelScenes();
  createRain();
  createSnowfall();
  refreshManualSaveControls();
  resetPlayer();
  render();
  window.requestAnimationFrame(animatePlayer);
})();
