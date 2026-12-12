const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createGameState,
  dispatch,
} = require("../game-engine.js");

function finishCurrentDialogue(state) {
  while (state.activeChapterDialogue) {
    state = dispatch(state, { type: "advance-chapter-dialogue" });
  }
  return state;
}

function reachChapterTwoReady() {
  let state = dispatch(createGameState(), {
    type: "click-hotspot",
    target: "ivo-grave",
  });
  state = dispatch(state, { type: "advance-dialogue" });
  state = dispatch(state, { type: "advance-dialogue" });
  state = dispatch(state, {
    type: "click-hotspot",
    target: "golden-leaf",
  });
  state = dispatch(state, { type: "enter-classroom" });
  state = dispatch(state, { type: "start-chapter-one" });
  state = dispatch(state, { type: "click-hotspot", target: "doorbell" });
  state = dispatch(state, { type: "click-hotspot", target: "mateo" });
  state = finishCurrentDialogue(state);
  state = dispatch(state, { type: "click-hotspot", target: "ivo" });
  state = finishCurrentDialogue(state);
  state = dispatch(state, { type: "finish-ivo-exit" });
  state = dispatch(state, {
    type: "click-hotspot",
    target: "chapter-golden-leaf",
  });
  state = dispatch(state, { type: "return-ivo" });
  state = dispatch(state, { type: "finish-ivo-return" });
  state = dispatch(state, { type: "click-hotspot", target: "ivo" });
  return finishCurrentDialogue(state);
}

test("chapter two unlocks the classroom door to the school exterior", () => {
  let state = reachChapterTwoReady();

  assert.equal(state.flowerTalkCompleted, true);
  state = dispatch(state, { type: "start-chapter-two" });
  assert.equal(state.chapterTwoActive, true);
  state = finishCurrentDialogue(state);
  state = {
    ...state,
    inventory: [...state.inventory, "tower-key"],
  };

  state = dispatch(state, { type: "enter-exterior" });
  assert.equal(state.scene, "exterior");
});

test("the tower stays locked without its key", () => {
  let state = reachChapterTwoReady();
  state = {
    ...state,
    scene: "exterior",
    chapterTwoActive: true,
  };
  state = dispatch(state, { type: "enter-tower" });

  assert.equal(state.scene, "exterior");
  assert.equal(state.towerEntered, false);
});

test("the tower key opens the tower interior route", () => {
  let state = reachChapterTwoReady();
  state = dispatch(state, { type: "start-chapter-two" });
  state = finishCurrentDialogue(state);
  state = {
    ...state,
    inventory: [...state.inventory, "tower-key"],
  };
  state = dispatch(state, { type: "enter-exterior" });
  state = dispatch(state, { type: "unlock-tower-with-key" });
  state = dispatch(state, { type: "enter-tower" });

  assert.equal(state.scene, "tower");
  assert.equal(state.towerEntered, true);

  state = dispatch(state, { type: "leave-tower" });
  assert.equal(state.scene, "exterior");
});

test("the school door returns from the exterior to the classroom", () => {
  let state = reachChapterTwoReady();
  state = dispatch(state, { type: "start-chapter-two" });
  state = finishCurrentDialogue(state);
  state = {
    ...state,
    inventory: [...state.inventory, "tower-key"],
  };
  state = dispatch(state, { type: "enter-exterior" });
  state = dispatch(state, { type: "return-to-classroom" });

  assert.equal(state.scene, "classroom");
});
