const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createGameState,
  dispatch,
} = require("../game-engine.js");

function keyedExteriorState() {
  return {
    ...createGameState(),
    scene: "exterior",
    chapterStarted: true,
    chapterOneActive: true,
    chapterTwoActive: true,
    chapterTwoPhase: "key-acquired",
    inventory: ["golden-leaf", "tower-key"],
    unlockedMaps: ["cemetery", "classroom", "exterior"],
  };
}

test("dragging the key onto the tower door consumes it and unlocks the door", () => {
  let state = dispatch(keyedExteriorState(), {
    type: "unlock-tower-with-key",
  });

  assert.equal(state.inventory.includes("tower-key"), false);
  assert.equal(state.towerUnlocked, true);
  assert.equal(state.chapterTwoPhase, "tower-unlocked");

  state = {
    ...state,
    inventory: [...state.inventory, "tower-key"],
    towerUnlocked: false,
    chapterTwoPhase: "key-acquired",
  };
  state = dispatch(state, { type: "unlock-tower-with-key" });
  state = dispatch(state, { type: "enter-tower" });
  assert.equal(state.scene, "tower");
});

test("clicking the tower door cannot open it without using the key", () => {
  let state = dispatch(keyedExteriorState(), { type: "enter-tower" });

  assert.equal(state.scene, "exterior");
  assert.equal(state.inventory.includes("tower-key"), true);
});
