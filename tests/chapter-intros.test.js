const assert = require("node:assert/strict");
const test = require("node:test");
const {
  createGameState,
  dispatch,
} = require("../game-engine.js");

function introReady(chapter) {
  return {
    ...createGameState(),
    chapterStarted: true,
    chapterOneActive: true,
    flowerTalkCompleted: true,
    pendingChapterIntro: chapter,
  };
}

test("chapter intros start unseen and reset with a fresh game", () => {
  const state = createGameState();

  assert.deepEqual(state.chapterIntroSeen, []);
  assert.equal(state.pendingChapterIntro, null);
});

test("entering the classroom queues chapter one without activating it", () => {
  let state = {
    ...createGameState(),
    leafCollected: true,
  };
  state = dispatch(state, { type: "enter-classroom" });

  assert.equal(state.scene, "classroom");
  assert.equal(state.pendingChapterIntro, 1);
  assert.equal(state.chapterOneActive, false);

  state = dispatch(state, { type: "start-chapter-one" });
  assert.equal(state.pendingChapterIntro, null);
  assert.deepEqual(state.chapterIntroSeen, [1]);
  assert.equal(state.chapterOneActive, true);
});

test("chapter two waits for its card before Leocadia speaks", () => {
  let state = dispatch(introReady(null), {
    type: "queue-chapter-intro",
    chapter: 2,
  });

  assert.equal(state.pendingChapterIntro, 2);
  assert.equal(state.chapterTwoActive, false);
  assert.equal(state.activeChapterDialogue, null);

  state = dispatch(state, { type: "start-chapter-two" });
  assert.equal(state.pendingChapterIntro, null);
  assert.deepEqual(state.chapterIntroSeen, [2]);
  assert.equal(state.chapterTwoActive, true);
  assert.equal(state.activeChapterDialogue.id, "leocadia-key-handover");
});

test("chapter three shows its card before the barren-world monologue", () => {
  let state = {
    ...createGameState(),
    scene: "tower",
    chapterStarted: true,
    chapterOneActive: true,
    chapterTwoActive: true,
    towerCabinetMoved: true,
  };
  state = dispatch(state, { type: "open-crack-view" });

  assert.equal(state.crackViewOpen, true);
  assert.equal(state.crackWorldState, "barren");
  assert.equal(state.pendingChapterIntro, 3);
  assert.equal(state.activeChapterDialogue, null);

  state = dispatch(state, { type: "start-chapter-three" });
  assert.equal(state.pendingChapterIntro, null);
  assert.deepEqual(state.chapterIntroSeen, [3]);
  assert.equal(state.activeChapterDialogue.id, "chapter-three-realization");
});

test("confirmed chapter intros do not queue again", () => {
  let state = {
    ...introReady(null),
    chapterIntroSeen: [2],
  };
  state = dispatch(state, {
    type: "queue-chapter-intro",
    chapter: 2,
  });

  assert.equal(state.pendingChapterIntro, null);
});
