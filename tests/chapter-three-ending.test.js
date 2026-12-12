const test = require("node:test");
const assert = require("node:assert/strict");
const {
  CHAPTER_DIALOGUE,
  createGameState,
  dispatch,
} = require("../game-engine.js");

function restoredTreeState() {
  return {
    ...createGameState(),
    scene: "tower",
    chapterStarted: true,
    chapterOneActive: true,
    chapterTwoActive: true,
    chapterTwoComplete: true,
    chapterThreeStarted: true,
    chapterThreePhase: "tree-restored",
    chapterThreeExploreUnlocked: true,
    adultAnaAwakened: true,
    bareTreeVisible: true,
    goldenTreeLeftLeavesPlaced: true,
    goldenTreeRightLeavesPlaced: true,
    arzaduFlowerPlaced: true,
    goldenTreePuzzleCompleted: true,
    crackViewOpen: true,
    crackWorldState: "snowTree",
    crackOpeningSeen: true,
    crackOpeningDialogueCompleted: true,
    crackTransformationCompleted: true,
    inventory: ["bird"],
  };
}

function finishDialogue(state) {
  while (state.activeChapterDialogue) {
    state = dispatch(state, { type: "advance-chapter-dialogue" });
  }
  return state;
}

test("the restored memory tree opens the final cemetery scene", () => {
  let state = dispatch(restoredTreeState(), { type: "start-ending" });

  assert.equal(state.scene, "cemetery");
  assert.equal(state.endingStarted, true);
  assert.equal(state.crackViewOpen, false);
  assert.equal(state.cemeteryGoldenTreeVisible, true);
  assert.equal(state.activeChapterDialogue.id, "golden-tree-cemetery");
  assert.deepEqual(
    CHAPTER_DIALOGUE["golden-tree-cemetery"].map(({ text }) => text),
    [
      "这就是那棵树。高大、美丽，宽阔的金色叶片在枝头舒展开来。整棵树都像燃烧起来了一样，金光灿烂，令人目眩。",
      "Ivo……原来你一直都看得见。",
    ],
  );
});

test("the cemetery transition cannot start before the tree is restored", () => {
  const state = dispatch(
    {
      ...restoredTreeState(),
      goldenTreePuzzleCompleted: false,
    },
    { type: "start-ending" },
  );

  assert.equal(state.scene, "tower");
  assert.equal(state.endingStarted, false);
  assert.equal(state.crackViewOpen, true);
});

test("clicking the cemetery tree recalls Ivo's words about the bird", () => {
  let state = finishDialogue(
    dispatch(restoredTreeState(), { type: "start-ending" }),
  );
  state = dispatch(state, {
    type: "click-hotspot",
    target: "cemetery-golden-tree",
  });

  assert.equal(state.activeChapterDialogue.id, "remember-bird");
  assert.equal(
    CHAPTER_DIALOGUE["remember-bird"][0].text,
    "我想起来了。Ivo 还说过，鸟儿停在那棵树上，也会变成金色。那时候，我从来没有相信过他……",
  );
});

test("placing the bird consumes it and completes the final ending", () => {
  let state = finishDialogue(
    dispatch(restoredTreeState(), { type: "start-ending" }),
  );
  state = dispatch(state, { type: "place-bird-on-tree" });

  assert.equal(state.inventory.includes("bird"), false);
  assert.equal(state.birdPlaced, true);

  state = dispatch(state, { type: "complete-bird-flight" });
  assert.equal(state.birdFlightCompleted, true);
  assert.equal(state.activeChapterDialogue.id, "final-ending");

  state = finishDialogue(state);
  assert.equal(state.gameCompleted, true);
});
