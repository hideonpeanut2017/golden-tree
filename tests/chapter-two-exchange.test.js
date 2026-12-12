const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createGameState,
  dispatch,
} = require("../game-engine.js");

function coinsReadyState() {
  return {
    ...createGameState(),
    scene: "classroom",
    chapterStarted: true,
    chapterOneActive: true,
    chapterTwoActive: true,
    chapterTwoPhase: "coins-collected",
    mateoEventCompleted: true,
    mateoPresent: true,
    mateoHasTowerKey: true,
    mateoTreeQuestionCompleted: true,
    mateoExchangeOfferCompleted: true,
    piggyBankBroken: true,
    ivoTalkCompleted: true,
    flowerTalkCompleted: true,
    inventory: ["golden-leaf", ...Array(5).fill("coin")],
  };
}

test("giving the coins to Mateo exchanges them for the tower key", () => {
  let state = dispatch(coinsReadyState(), {
    type: "exchange-coins-with-mateo",
  });

  assert.equal(state.inventory.filter((item) => item === "coin").length, 0);
  assert.equal(state.inventory.includes("tower-key"), true);
  assert.equal(state.mateoHasTowerKey, false);
  assert.equal(state.chapterTwoPhase, "key-acquired");
  assert.equal(state.unlockedMaps.includes("exterior"), true);

  state = dispatch(state, { type: "enter-exterior" });
  assert.equal(state.scene, "exterior");
});

test("the exchange is rejected without collected coins", () => {
  let state = {
    ...coinsReadyState(),
    inventory: ["golden-leaf"],
  };
  state = dispatch(state, { type: "exchange-coins-with-mateo" });

  assert.equal(state.inventory.includes("tower-key"), false);
  assert.equal(state.mateoHasTowerKey, true);
  assert.equal(state.scene, "classroom");
});
