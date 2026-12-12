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

function towerCrackState() {
  return {
    ...createGameState(),
    scene: "tower",
    chapterStarted: true,
    chapterOneActive: true,
    chapterTwoActive: true,
    chapterTwoPhase: "crack-visible",
    towerEntered: true,
    towerCabinetMoved: true,
    crackViewOpen: false,
    inventory: ["golden-leaf", "tower-key"],
    unlockedMaps: ["cemetery", "classroom", "exterior", "tower"],
  };
}

test("opening the crack view queues chapter three before Ana's realization", () => {
  let state = dispatch(towerCrackState(), { type: "open-crack-view" });

  assert.equal(state.crackViewOpen, true);
  assert.equal(state.crackWorldState, "barren");
  assert.equal(state.crackOpeningSeen, true);
  assert.equal(state.crackOpeningDialogueCompleted, false);
  assert.equal(state.chapterThreePhase, "intro");
  assert.equal(state.pendingChapterIntro, 3);
  assert.equal(state.activeChapterDialogue, null);
  assert.equal(state.adultAnaAwakened, false);
  assert.equal(state.chapterThreeExploreUnlocked, false);

  state = dispatch(state, { type: "start-chapter-three" });
  assert.equal(state.pendingChapterIntro, null);
  assert.equal(state.chapterThreePhase, "awakening");
  assert.equal(state.activeChapterDialogue.id, "chapter-three-realization");
  assert.deepEqual(CHAPTER_DIALOGUE["chapter-three-realization"], [
    { speaker: "Ana", text: "明明什么都没有嘛……" },
  ]);
});

test("the crack cannot be closed before all opening monologues finish", () => {
  let state = dispatch(towerCrackState(), { type: "open-crack-view" });
  state = dispatch(state, { type: "close-crack-view" });

  assert.equal(state.crackViewOpen, true);
  assert.equal(state.chapterThreeExploreUnlocked, false);
});

test("the crack world transforms to snow in the same open window", () => {
  let state = dispatch(towerCrackState(), { type: "open-crack-view" });
  state = dispatch(state, { type: "start-chapter-three" });
  state = finishDialogue(state);
  assert.equal(state.crackOpeningDialogueCompleted, true);
  assert.equal(state.crackViewOpen, true);
  assert.equal(state.adultAnaAwakened, false);
  assert.equal(state.chapterThreeExploreUnlocked, false);
  state = dispatch(state, { type: "transform-crack-world" });

  assert.equal(state.chapterThreeStarted, true);
  assert.equal(state.scene, "tower");
  assert.equal(state.crackViewOpen, true);
  assert.equal(state.crackWorldState, "snowTree");
  assert.equal(state.crackTransformationCompleted, true);
  assert.equal(state.chapterThreePhase, "snow-monologue");
  assert.equal(state.activeChapterDialogue.id, "chapter-three-snow");
  assert.deepEqual(
    CHAPTER_DIALOGUE["chapter-three-snow"].map(({ speaker, text }) => ({
      speaker,
      text,
    })),
    [
      {
        speaker: "Ana",
        text: "下雪了，我应该已经回城里了才对，怎么还在这个破败的乡村学校里呢？",
      },
      {
        speaker: "Ana",
        text: "啊，我是多年后的 Ana 啊，只是陷入了多年前的回忆之中，对于 Ivo 的回忆……",
      },
    ],
  );
});

test("the snow and bare-tree monologues finish before adult Ana unlocks exploration", () => {
  let state = dispatch(towerCrackState(), { type: "open-crack-view" });
  state = dispatch(state, { type: "start-chapter-three" });
  state = finishDialogue(state);
  state = dispatch(state, { type: "transform-crack-world" });

  assert.equal(state.bareTreeVisible, true);
  assert.equal(state.adultAnaAwakened, false);
  assert.equal(state.chapterThreeExploreUnlocked, false);

  state = dispatch(state, { type: "advance-chapter-dialogue" });
  assert.equal(state.activeChapterDialogue.id, "chapter-three-snow");
  assert.equal(state.activeChapterDialogue.step, 1);
  assert.equal(state.adultAnaAwakened, false);
  assert.equal(state.chapterThreeExploreUnlocked, false);

  state = dispatch(state, { type: "advance-chapter-dialogue" });
  assert.equal(state.activeChapterDialogue.id, "chapter-three-bare-tree");
  assert.equal(state.adultAnaAwakened, false);
  assert.equal(state.chapterThreeExploreUnlocked, false);

  state = dispatch(state, { type: "advance-chapter-dialogue" });
  assert.equal(state.activeChapterDialogue, null);
  assert.equal(state.crackViewOpen, true);
  assert.equal(state.adultAnaAwakened, true);
  assert.equal(state.chapterThreeExploreUnlocked, true);
  assert.equal(state.chapterThreePhase, "free-explore");
});
