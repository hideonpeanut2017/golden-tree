const test = require("node:test");
const assert = require("node:assert/strict");
const {
  CHAPTER_DIALOGUE,
  createGameState,
  dispatch,
} = require("../game-engine.js");

function treeState() {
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
    inventory: [
      "golden-leaf",
      "golden-leaf-ivo",
      "arzadu-flower",
      "bird",
    ],
    unlockedMaps: ["cemetery", "classroom", "exterior", "tower"],
  };
}

test("golden leaves fill the left and right tree crowns separately", () => {
  let state = dispatch(treeState(), {
    type: "place-golden-leaf",
    side: "left",
  });

  assert.equal(state.goldenTreeLeftLeavesPlaced, true);
  assert.equal(state.goldenTreeRightLeavesPlaced, false);
  assert.equal(
    state.inventory.filter((item) => item.startsWith("golden-leaf")).length,
    1,
  );
  assert.equal(state.activeChapterDialogue.id, "golden-leaf-one");
  assert.deepEqual(CHAPTER_DIALOGUE["golden-leaf-one"], [
    {
      speaker: "Ana",
      text: "这片叶子……我好像在哪里见过。枝头终于有了一些光泽。不过，这棵树看起来还是不太完整。",
    },
  ]);

  state.activeChapterDialogue = null;
  state = dispatch(state, {
    type: "place-golden-leaf",
    side: "right",
  });
  assert.equal(state.goldenTreeLeftLeavesPlaced, true);
  assert.equal(state.goldenTreeRightLeavesPlaced, true);
  assert.equal(
    state.inventory.filter((item) => item.startsWith("golden-leaf")).length,
    0,
  );
  assert.equal(state.activeChapterDialogue.id, "golden-leaf-two");
});

test("the Arzadu flower is retained until both tree sides are complete", () => {
  let state = dispatch(treeState(), {
    type: "place-arzadu-flower",
  });

  assert.equal(state.arzaduFlowerPlaced, false);
  assert.equal(state.inventory.includes("arzadu-flower"), true);

  state = dispatch(state, {
    type: "place-golden-leaf",
    side: "left",
  });
  state.activeChapterDialogue = null;
  state = dispatch(state, {
    type: "place-golden-leaf",
    side: "right",
  });
  state.activeChapterDialogue = null;
  state = dispatch(state, {
    type: "place-arzadu-flower",
  });

  assert.equal(state.arzaduFlowerPlaced, true);
  assert.equal(state.goldenTreePuzzleCompleted, true);
  assert.equal(state.inventory.includes("arzadu-flower"), false);
  assert.equal(state.activeChapterDialogue.id, "arzadu-flower-placed");
});

test("tree items cannot be consumed while the crack window is closed", () => {
  let state = {
    ...treeState(),
    crackViewOpen: false,
  };
  state = dispatch(state, {
    type: "place-golden-leaf",
    side: "left",
  });

  assert.equal(state.goldenTreeLeftLeavesPlaced, false);
  assert.equal(
    state.inventory.filter((item) => item.startsWith("golden-leaf")).length,
    2,
  );
});
