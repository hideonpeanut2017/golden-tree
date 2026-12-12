const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createGameState,
  dispatch,
} = require("../game-engine.js");

test("starts in the cemetery with an empty inventory", () => {
  const state = createGameState();

  assert.equal(state.scene, "cemetery");
  assert.deepEqual(state.inventory, []);
  assert.equal(state.dialogueStep, null);
  assert.equal(state.graveRead, false);
});

test("the Ivo grave starts the opening monologue", () => {
  const next = dispatch(createGameState(), {
    type: "click-hotspot",
    target: "ivo-grave",
  });

  assert.equal(next.graveRead, true);
  assert.equal(next.dialogueStep, 0);
});

test("the monologue advances in two steps and then closes", () => {
  let state = dispatch(createGameState(), {
    type: "click-hotspot",
    target: "ivo-grave",
  });

  state = dispatch(state, { type: "advance-dialogue" });
  assert.equal(state.dialogueStep, 1);

  state = dispatch(state, { type: "advance-dialogue" });
  assert.equal(state.dialogueStep, null);
});

test("the golden leaf cannot be collected before the monologue ends", () => {
  let state = dispatch(createGameState(), {
    type: "click-hotspot",
    target: "ivo-grave",
  });

  state = dispatch(state, {
    type: "click-hotspot",
    target: "golden-leaf",
  });

  assert.deepEqual(state.inventory, []);
  assert.equal(state.leafCollected, false);
});

test("the golden leaf is added to the inventory after the monologue", () => {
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

  assert.deepEqual(state.inventory, ["golden-leaf"]);
  assert.equal(state.leafCollected, true);
});

test("the classroom transition requires the golden leaf", () => {
  const locked = dispatch(createGameState(), { type: "enter-classroom" });
  assert.equal(locked.scene, "cemetery");

  let unlocked = dispatch(createGameState(), {
    type: "click-hotspot",
    target: "ivo-grave",
  });
  unlocked = dispatch(unlocked, { type: "advance-dialogue" });
  unlocked = dispatch(unlocked, { type: "advance-dialogue" });
  unlocked = dispatch(unlocked, {
    type: "click-hotspot",
    target: "golden-leaf",
  });
  unlocked = dispatch(unlocked, { type: "enter-classroom" });

  assert.equal(unlocked.scene, "classroom");
  assert.equal(unlocked.chapterStarted, true);
  assert.deepEqual(unlocked.inventory, ["golden-leaf"]);
});

test("hint mode toggles without changing story progress", () => {
  const state = dispatch(createGameState(), { type: "toggle-hints" });

  assert.equal(state.hintMode, true);
  assert.equal(state.graveRead, false);
});

test("reset returns the game to its opening state", () => {
  let state = dispatch(createGameState(), {
    type: "click-hotspot",
    target: "ivo-grave",
  });
  state = dispatch(state, { type: "reset" });

  assert.deepEqual(state, createGameState());
});
