const test = require("node:test");
const assert = require("node:assert/strict");
const {
  CHAPTER_DIALOGUE,
  createGameState,
  dispatch,
} = require("../game-engine.js");

function finishDialogue(state) {
  while (state.activeChapterDialogue) {
    state = dispatch(state, { type: "advance-chapter-dialogue" });
  }
  return state;
}

function reachDaysLaterPending() {
  return {
    ...createGameState(),
    scene: "classroom",
    chapterStarted: true,
    chapterOneActive: true,
    chapterTwoActive: true,
    chapterTwoPhase: "days-later-pending",
    mateoEventCompleted: true,
    mateoPresent: true,
    mateoHasTowerKey: true,
    mateoTreeQuestionCompleted: true,
    ivoTalkCompleted: true,
    flowerTalkCompleted: true,
    inventory: ["golden-leaf"],
  };
}

test("a few days later shifts the chapter into Mateo's exchange offer", () => {
  let state = dispatch(reachDaysLaterPending(), { type: "start-days-later" });

  assert.equal(state.chapterTwoPhase, "exchange-offer");
  assert.equal(state.activeChapterDialogue, null);

  state = dispatch(state, { type: "click-hotspot", target: "mateo" });
  assert.equal(state.activeChapterDialogue.id, "mateo-exchange-offer");
  assert.deepEqual(CHAPTER_DIALOGUE["mateo-exchange-offer"], [
    {
      speaker: "Mateo",
      text: "如果你能拿东西来交换，我就把钥匙借给你一会儿。你可以趁课间休息的时候进去看看……不会有人发现你的。",
    },
  ]);
});

test("the exchange offer unlocks the piggy bank interaction", () => {
  let state = dispatch(reachDaysLaterPending(), { type: "start-days-later" });
  state = dispatch(state, { type: "click-hotspot", target: "mateo" });
  state = finishDialogue(state);

  assert.equal(state.mateoExchangeOfferCompleted, true);
  assert.equal(state.chapterTwoPhase, "piggy-available");
  assert.equal(state.piggyBankAvailable, true);
});
