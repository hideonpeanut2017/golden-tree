const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createGameState,
  dispatch,
} = require("../game-engine.js");

function exploreState() {
  return {
    ...createGameState(),
    scene: "tower",
    chapterStarted: true,
    chapterOneActive: true,
    chapterTwoActive: true,
    chapterTwoComplete: true,
    chapterThreeStarted: true,
    chapterThreePhase: "free-explore",
    chapterThreeExploreUnlocked: true,
    adultAnaAwakened: true,
    bareTreeVisible: true,
    crackViewOpen: true,
    crackWorldState: "snowTree",
    crackOpeningSeen: true,
    crackOpeningDialogueCompleted: true,
    crackTransformationCompleted: true,
    towerCabinetMoved: true,
    inventory: ["golden-leaf", "bird"],
    unlockedMaps: ["cemetery", "classroom", "exterior", "tower"],
  };
}

test("the crack world window can be closed and reopened", () => {
  let state = dispatch(exploreState(), { type: "close-crack-view" });
  assert.equal(state.crackViewOpen, false);
  assert.equal(state.scene, "tower");

  state = dispatch(state, { type: "open-crack-view" });
  assert.equal(state.crackViewOpen, true);
  assert.equal(state.crackWorldState, "snowTree");
  assert.equal(state.activeChapterDialogue, null);
  assert.equal(state.adultAnaAwakened, true);
  assert.equal(state.chapterThreeExploreUnlocked, true);
});

test("closing and reopening preserves completed golden-tree puzzle steps", () => {
  let state = {
    ...exploreState(),
    goldenTreeLeftLeavesPlaced: true,
  };
  state = dispatch(state, { type: "close-crack-view" });
  state = dispatch(state, { type: "open-crack-view" });

  assert.equal(state.goldenTreeLeftLeavesPlaced, true);
  assert.equal(state.goldenTreeRightLeavesPlaced, false);
  assert.equal(state.arzaduFlowerPlaced, false);
});

test("the crack cannot be closed while a puzzle dialogue is active", () => {
  let state = {
    ...exploreState(),
    activeChapterDialogue: {
      id: "golden-leaf-one",
      step: 0,
      line: {
        speaker: "Ana",
        text: "这片叶子……",
      },
    },
  };
  state = dispatch(state, { type: "close-crack-view" });

  assert.equal(state.crackViewOpen, true);
  assert.equal(state.activeChapterDialogue.id, "golden-leaf-one");
});

test("Arzadu flower can be collected once during chapter three", () => {
  let state = {
    ...exploreState(),
    scene: "exterior",
    crackViewOpen: false,
    chapterThreeExploreUnlocked: false,
  };
  state = dispatch(state, {
    type: "click-hotspot",
    target: "arzadu-flower",
  });

  assert.equal(state.arzaduFlowerCollected, true);
  assert.equal(state.inventory.includes("arzadu-flower"), true);

  state = dispatch(state, {
    type: "click-hotspot",
    target: "arzadu-flower",
  });
  assert.equal(
    state.inventory.filter((item) => item === "arzadu-flower").length,
    1,
  );
});
