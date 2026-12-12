const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createGameState,
  dispatch,
} = require("../game-engine.js");

function crackReadyState() {
  return {
    ...createGameState(),
    scene: "tower",
    chapterStarted: true,
    chapterOneActive: true,
    chapterTwoActive: true,
    chapterTwoPhase: "crack-visible",
    towerEntered: true,
    towerCabinetMoved: true,
    inventory: ["golden-leaf", "tower-key"],
    unlockedMaps: ["cemetery", "classroom", "exterior", "tower"],
  };
}

test("the revealed crack opens the barren view and queues chapter three", () => {
  let state = dispatch(crackReadyState(), { type: "open-crack-view" });

  assert.equal(state.crackViewOpen, true);
  assert.equal(state.chapterTwoPhase, "crack-observation");
  assert.equal(state.crackWorldState, "barren");
  assert.equal(state.pendingChapterIntro, 3);
  assert.equal(state.activeChapterDialogue, null);

  state = dispatch(state, { type: "start-chapter-three" });
  assert.equal(state.activeChapterDialogue.id, "chapter-three-realization");
});

test("the realization cannot be dismissed by closing the crack window", () => {
  let state = dispatch(crackReadyState(), { type: "open-crack-view" });
  state = dispatch(state, { type: "start-chapter-three" });
  state = dispatch(state, { type: "close-crack-view" });

  assert.equal(state.crackViewOpen, true);
  assert.equal(state.crackOpeningDialogueCompleted, false);
  assert.equal(state.chapterTwoComplete, false);
  assert.equal(state.inventory.includes("memory-fragment"), false);
  assert.equal(state.scene, "tower");
  assert.equal(state.activeChapterDialogue.id, "chapter-three-realization");
});

test("transforming the crack world completes chapter two without adding a memory fragment", () => {
  let state = dispatch(crackReadyState(), { type: "open-crack-view" });
  state = dispatch(state, { type: "start-chapter-three" });
  state = dispatch(state, { type: "advance-chapter-dialogue" });
  state = dispatch(state, { type: "transform-crack-world" });

  assert.equal(state.chapterTwoComplete, true);
  assert.equal(state.inventory.includes("memory-fragment"), false);
  assert.equal(state.scene, "tower");
  assert.equal(state.crackWorldState, "snowTree");
});
