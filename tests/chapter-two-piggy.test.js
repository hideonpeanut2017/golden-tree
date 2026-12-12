const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createGameState,
  dispatch,
} = require("../game-engine.js");

function piggyReadyState() {
  return {
    ...createGameState(),
    scene: "classroom",
    chapterStarted: true,
    chapterOneActive: true,
    chapterTwoActive: true,
    chapterTwoPhase: "piggy-available",
    mateoEventCompleted: true,
    mateoHasTowerKey: true,
    mateoTreeQuestionCompleted: true,
    mateoExchangeOfferCompleted: true,
    piggyBankAvailable: true,
    ivoTalkCompleted: true,
    flowerTalkCompleted: true,
    inventory: ["golden-leaf"],
  };
}

test("clicking Ana's desk collects the piggy bank", () => {
  let state = dispatch(piggyReadyState(), {
    type: "click-hotspot",
    target: "ana-desk",
  });

  assert.equal(state.chapterTwoPhase, "piggy-collected");
  assert.equal(state.inventory.includes("piggy-bank"), true);
  assert.equal(state.piggyBankAvailable, false);
});

test("breaking the piggy bank creates a field of coins", () => {
  let state = dispatch(piggyReadyState(), {
    type: "click-hotspot",
    target: "ana-desk",
  });
  state = dispatch(state, { type: "break-piggy-bank" });

  assert.equal(state.chapterTwoPhase, "coins-available");
  assert.equal(state.inventory.includes("piggy-bank"), false);
  assert.equal(state.groundCoinCount, 5);
  assert.equal(state.piggyBankBroken, true);
});

test("collecting the ground coins adds all five coins to one stack", () => {
  let state = dispatch(piggyReadyState(), {
    type: "click-hotspot",
    target: "ana-desk",
  });
  state = dispatch(state, { type: "break-piggy-bank" });
  state = dispatch(state, { type: "collect-coins" });

  assert.equal(state.chapterTwoPhase, "coins-collected");
  assert.equal(state.groundCoinCount, 0);
  assert.equal(
    state.inventory.filter((item) => item === "coin").length,
    5,
  );
});
