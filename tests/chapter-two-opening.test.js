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

function reachChapterTwoReady() {
  return dispatch(
    {
      ...createGameState(),
      scene: "classroom",
      leafCollected: true,
      chapterStarted: true,
      chapterOneActive: true,
      doorbellRung: true,
      ivoPresent: true,
      mateoEventCompleted: true,
      ivoTalkCompleted: true,
      ivoReturned: true,
      flowerTalkCompleted: true,
      inventory: ["golden-leaf"],
    },
    { type: "start-chapter-two" },
  );
}

test("chapter two opens with Leocadia's automatic key handover", () => {
  const state = reachChapterTwoReady();

  assert.equal(state.chapterTwoActive, true);
  assert.equal(state.chapterTwoPhase, "announcement");
  assert.equal(state.mateoHasTowerKey, true);
  assert.equal(state.activeChapterDialogue.id, "leocadia-key-handover");
  assert.deepEqual(CHAPTER_DIALOGUE["leocadia-key-handover"], [
    {
      speaker: "Leocadia",
      text: "孩子们，Ivo 病倒了。小塔楼的钥匙需要一个新的保管者，从今天起，这项工作暂时交给 Mateo 负责。",
    },
  ]);
});

test("Mateo leaves, returns with books, and resumes his seat", () => {
  let state = finishDialogue(reachChapterTwoReady());
  assert.equal(state.chapterTwoPhase, "mateo-errand-pending");
  assert.equal(state.ivoPresent, false);

  state = dispatch(state, { type: "finish-mateo-errand" });
  assert.equal(state.chapterTwoPhase, "mateo-returned");
  assert.equal(state.lecternBookVisible, true);
  assert.equal(state.mateoHasTowerKey, true);
});

test("clicking Mateo after the errand asks about the golden tree once", () => {
  let state = finishDialogue(reachChapterTwoReady());
  state = dispatch(state, { type: "finish-mateo-errand" });

  state = dispatch(state, { type: "click-hotspot", target: "mateo" });
  assert.equal(state.activeChapterDialogue.id, "mateo-gold-tree");
  assert.deepEqual(
    CHAPTER_DIALOGUE["mateo-gold-tree"].map(({ speaker, text }) => ({
      speaker,
      text,
    })),
    [
      { speaker: "Ana", text: "你看见金树了吗？" },
      { speaker: "Mateo", text: "你在胡说八道些什么？" },
    ],
  );

  state = finishDialogue(state);
  assert.equal(state.mateoTreeQuestionCompleted, true);
  assert.equal(state.chapterTwoPhase, "days-later-pending");

  state = dispatch(state, { type: "click-hotspot", target: "mateo" });
  assert.equal(state.activeChapterDialogue, null);
});
