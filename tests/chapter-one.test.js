const test = require("node:test");
const assert = require("node:assert/strict");
const {
  CHAPTER_DIALOGUE,
  canCollectNotebook,
  createGameState,
  dispatch,
} = require("../game-engine.js");

function enterClassroom() {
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
  return dispatch(state, { type: "start-chapter-one" });
}

function finishCurrentDialogue(state) {
  while (state.activeChapterDialogue) {
    state = dispatch(state, { type: "advance-chapter-dialogue" });
  }
  return state;
}

function reachIvoExit(state) {
  state = dispatch(state, {
    type: "click-hotspot",
    target: "doorbell",
  });
  state = dispatch(state, {
    type: "click-hotspot",
    target: "mateo",
  });
  state = finishCurrentDialogue(state);
  state = dispatch(state, {
    type: "click-hotspot",
    target: "ivo",
  });
  state = finishCurrentDialogue(state);
  return state;
}

test("chapter one starts with Ivo absent and Ana able to explore", () => {
  const state = enterClassroom();

  assert.equal(state.scene, "classroom");
  assert.equal(state.chapterOneActive, true);
  assert.equal(state.ivoPresent, false);
  assert.equal(state.doorbellRung, false);
  assert.equal(canCollectNotebook(state), true);
});

test("Ivo's golden-tree conversation matches the approved chapter script", () => {
  assert.deepEqual(
    CHAPTER_DIALOGUE["gold-tree"].map(({ speaker, text }) => ({ speaker, text })),
    [
      { speaker: "Ana", text: "你跟老师说了什么？" },
      { speaker: "Ivo", text: "我跟她说了金树的事。" },
      { speaker: "Ana", text: "什么树？" },
      { speaker: "Ivo", text: "只要你不告诉别人……" },
      { speaker: "Ana", text: "我发誓，绝不会告诉任何人。" },
      {
        speaker: "Ivo",
        text: "我能看见一棵金树。一棵完全由黄金构成的树：树枝、树干、树叶……你知道吗？它的叶子永远不会落下。无论夏天还是冬天，它们始终都在。那棵树非常耀眼，光芒太强了，我不得不闭上眼睛，否则眼睛会疼。",
      },
      { speaker: "Ana", text: "你真是个大骗子！" },
      {
        speaker: "Ivo",
        text: "你不信就算了。你信不信，对我来说根本无所谓……谁也别想进入那座小塔楼，我也绝不会让任何人看见我的金树！那是我的！Leocadia 小姐知道这件事，所以她不敢把钥匙交给 Mateo，也不敢交给任何人……只要我还活着，就没有人能进去看到我的金树！",
      },
    ],
  );
});

test("collecting the bird replaces Ivo's notebook with the real bird", () => {
  let state = dispatch(enterClassroom(), {
    type: "click-hotspot",
    target: "ivo-notebook",
  });

  assert.equal(state.notebookCollected, true);
  assert.equal(state.inventory.includes("ivo-notebook"), true);
  assert.equal(canCollectNotebook(state), false);

  state = dispatch(state, { type: "open-notebook" });
  assert.equal(state.notebookOpen, true);

  state = dispatch(state, { type: "collect-bird" });
  assert.equal(state.birdCollected, true);
  assert.equal(state.inventory.includes("bird"), true);
  assert.equal(state.inventory.includes("bird-drawing"), false);
  assert.equal(state.inventory.includes("ivo-notebook"), false);

  state = dispatch(state, { type: "click-hotspot", target: "ivo-notebook" });
  assert.equal(state.inventory.includes("ivo-notebook"), false);
});

test("ringing the bell keeps an uncollected notebook recoverable after Ivo leaves", () => {
  let state = reachIvoExit(enterClassroom());

  assert.equal(state.mateoEventCompleted, true);
  assert.equal(state.ivoTalkCompleted, true);
  assert.equal(state.ivoExitPending, true);
  assert.equal(state.ivoPresent, true);

  state = dispatch(state, { type: "finish-ivo-exit" });

  assert.equal(state.ivoPresent, false);
  assert.equal(state.ivoLocation, "tower");
  assert.equal(state.notebookCollected, false);
  assert.equal(canCollectNotebook(state), true);
  assert.equal(state.chapterGoldLeafAvailable, true);
});

test("a collected notebook does not return after Ivo leaves", () => {
  let state = dispatch(enterClassroom(), {
    type: "click-hotspot",
    target: "ivo-notebook",
  });
  state = reachIvoExit(state);
  state = dispatch(state, { type: "finish-ivo-exit" });

  assert.equal(canCollectNotebook(state), false);
  assert.equal(state.inventory.filter((item) => item === "ivo-notebook").length, 1);
});

test("Mateo and Ivo dialogue events stay gated in story order", () => {
  let state = enterClassroom();

  state = dispatch(state, { type: "click-hotspot", target: "mateo" });
  assert.equal(state.activeChapterDialogue, null);

  state = dispatch(state, {
    type: "click-hotspot",
    target: "doorbell",
  });
  state = dispatch(state, { type: "click-hotspot", target: "ivo" });
  assert.equal(state.activeChapterDialogue, null);

  state = dispatch(state, { type: "click-hotspot", target: "mateo" });
  assert.equal(state.activeChapterDialogue.id, "mateo-key");
  assert.equal(
    state.activeChapterDialogue.line,
    CHAPTER_DIALOGUE["mateo-key"][0],
  );
});

test("Ivo leaves only after the golden-tree conversation finishes", () => {
  let state = reachIvoExit(enterClassroom());

  assert.equal(state.activeChapterDialogue, null);
  assert.equal(state.ivoExitPending, true);
  assert.equal(state.ivoPresent, true);
  assert.equal(state.chapterGoldLeafAvailable, false);

  state = dispatch(state, { type: "finish-ivo-exit" });
  assert.equal(state.ivoPresent, false);
  assert.equal(state.ivoLocation, "tower");
  assert.equal(state.chapterGoldLeafAvailable, true);
});

test("the chapter golden leaf can be collected only once", () => {
  let state = reachIvoExit(enterClassroom());
  state = dispatch(state, { type: "finish-ivo-exit" });
  state = dispatch(state, {
    type: "click-hotspot",
    target: "chapter-golden-leaf",
  });
  state = dispatch(state, {
    type: "click-hotspot",
    target: "chapter-golden-leaf",
  });

  assert.equal(state.chapterGoldLeafCollected, true);
  assert.equal(
    state.inventory.filter((item) => item === "golden-leaf-ivo").length,
    1,
  );
});

test("collecting the chapter leaf queues Ivo's animated return", () => {
  let state = reachIvoExit(enterClassroom());
  state = dispatch(state, { type: "finish-ivo-exit" });
  state = dispatch(state, {
    type: "click-hotspot",
    target: "chapter-golden-leaf",
  });

  assert.equal(state.ivoReturnPending, true);
  assert.equal(state.ivoPresent, false);

  state = dispatch(state, { type: "return-ivo" });
  assert.equal(state.ivoReturnPending, false);
  assert.equal(state.ivoReturning, true);
  assert.equal(state.ivoPresent, true);
  assert.equal(state.ivoLocation, "classroom");

  state = dispatch(state, { type: "finish-ivo-return" });
  assert.equal(state.ivoReturning, false);
  assert.equal(state.ivoReturned, true);
  assert.equal(state.ivoPresent, true);
});

test("Ivo's flower conversation matches the approved blackout script", () => {
  assert.deepEqual(
    CHAPTER_DIALOGUE["golden-flowers"].map(({ speaker, text }) => ({
      speaker,
      text,
    })),
    [
      { speaker: "Ana", text: "你看见了吗？" },
      {
        speaker: "Ivo",
        text: "看见了。树上开出了几朵奇怪的花。你看，有这么大，至少有我的手掌那么大，花瓣也特别细长。我觉得这种花跟阿尔萨杜花很像。",
      },
      { speaker: "Ana", text: "那是寒冷之花！可是阿尔萨杜花是红色的！" },
      { speaker: "Ivo", text: "很好。但在我的树上，它是纯金色的。" },
      {
        speaker: "Ana",
        text: "而且阿尔萨杜花长在路边……它也不是一棵树。",
      },
    ],
  );
});

test("clicking returned Ivo starts the flower conversation", () => {
  let state = reachIvoExit(enterClassroom());
  state = dispatch(state, { type: "finish-ivo-exit" });
  state = dispatch(state, {
    type: "click-hotspot",
    target: "chapter-golden-leaf",
  });
  state = dispatch(state, { type: "return-ivo" });
  state = dispatch(state, { type: "finish-ivo-return" });

  state = dispatch(state, { type: "click-hotspot", target: "ivo" });
  assert.equal(state.activeChapterDialogue.id, "golden-flowers");

  state = finishCurrentDialogue(state);
  assert.equal(state.flowerTalkCompleted, true);
  assert.equal(state.activeChapterDialogue, null);
  assert.equal(state.ivoPresent, true);
});

test("the classroom cannot leave left to the cemetery", () => {
  const state = dispatch(enterClassroom(), {
    type: "move",
    direction: "left",
  });

  assert.equal(state.scene, "classroom");
  assert.equal(state.classroomExit, "right");
});
