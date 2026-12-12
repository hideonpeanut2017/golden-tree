const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createGameState,
  dispatch,
} = require("../game-engine.js");

function towerState() {
  return {
    ...createGameState(),
    scene: "tower",
    chapterStarted: true,
    chapterOneActive: true,
    chapterTwoActive: true,
    chapterTwoPhase: "key-acquired",
    towerEntered: true,
    inventory: ["golden-leaf", "tower-key"],
    unlockedMaps: ["cemetery", "classroom", "exterior", "tower"],
  };
}

test("moving the tower cabinet reveals the wall crack", () => {
  let state = dispatch(towerState(), { type: "move-tower-cabinet" });

  assert.equal(state.towerCabinetMoved, true);
  assert.equal(state.chapterTwoPhase, "crack-visible");

  state = dispatch(state, { type: "move-tower-cabinet" });
  assert.equal(state.towerCabinetMoved, true);
});
