(function attachGoldenTree(globalScope) {
  const OPENING_DIALOGUE = [
    "多年以后，当我再次回到那个村庄，站在 Ivo 的墓碑前，我又想起了那个秋天。",
    "那时，连绵的秋雨打湿了村庄的小路。我因身体不适留在祖父身边，也因此走进了 Leocadia 的学校，遇见了那个总爱讲述金树的男孩。",
  ];

  const CHAPTER_DIALOGUE = {
    "mateo-key": [
      {
        speaker: "Mateo",
        text: "老师，一直都是 Ivo 去小塔楼取书，课后把书送回去。您总夸我是学校最勤奋、最用功的学生，这次也该把小塔楼的钥匙给我了。",
      },
      {
        speaker: "Leocadia",
        text: "好吧，那么 Ivo……",
      },
      {
        speaker: "Ivo",
        text: "老师……",
        variant: "whisper",
      },
      {
        speaker: "Leocadia",
        text: "还是维持原样吧。小塔楼仍然由 Ivo 负责。",
      },
    ],
    "gold-tree": [
      {
        speaker: "Ana",
        text: "你跟老师说了什么？",
      },
      {
        speaker: "Ivo",
        text: "我跟她说了金树的事。",
      },
      {
        speaker: "Ana",
        text: "什么树？",
      },
      {
        speaker: "Ivo",
        text: "只要你不告诉别人……",
      },
      {
        speaker: "Ana",
        text: "我发誓，绝不会告诉任何人。",
      },
      {
        speaker: "Ivo",
        text: "我能看见一棵金树。一棵完全由黄金构成的树：树枝、树干、树叶……你知道吗？它的叶子永远不会落下。无论夏天还是冬天，它们始终都在。那棵树非常耀眼，光芒太强了，我不得不闭上眼睛，否则眼睛会疼。",
      },
      {
        speaker: "Ana",
        text: "你真是个大骗子！",
      },
      {
        speaker: "Ivo",
        text: "你不信就算了。你信不信，对我来说根本无所谓……谁也别想进入那座小塔楼，我也绝不会让任何人看见我的金树！那是我的！Leocadia 小姐知道这件事，所以她不敢把钥匙交给 Mateo，也不敢交给任何人……只要我还活着，就没有人能进去看到我的金树！",
      },
    ],
    "golden-flowers": [
      {
        speaker: "Ana",
        text: "你看见了吗？",
      },
      {
        speaker: "Ivo",
        text: "看见了。树上开出了几朵奇怪的花。你看，有这么大，至少有我的手掌那么大，花瓣也特别细长。我觉得这种花跟阿尔萨杜花很像。",
      },
      {
        speaker: "Ana",
        text: "那是寒冷之花！可是阿尔萨杜花是红色的！",
      },
      {
        speaker: "Ivo",
        text: "很好。但在我的树上，它是纯金色的。",
      },
      {
        speaker: "Ana",
        text: "而且阿尔萨杜花长在路边……它也不是一棵树。",
      },
    ],
    "leocadia-key-handover": [
      {
        speaker: "Leocadia",
        text: "孩子们，Ivo 病倒了。小塔楼的钥匙需要一个新的保管者，从今天起，这项工作暂时交给 Mateo 负责。",
      },
    ],
    "mateo-gold-tree": [
      {
        speaker: "Ana",
        text: "你看见金树了吗？",
      },
      {
        speaker: "Mateo",
        text: "你在胡说八道些什么？",
      },
    ],
    "mateo-exchange-offer": [
      {
        speaker: "Mateo",
        text: "如果你能拿东西来交换，我就把钥匙借给你一会儿。你可以趁课间休息的时候进去看看……不会有人发现你的。",
      },
    ],
    "chapter-three-realization": [
      {
        speaker: "Ana",
        text: "明明什么都没有嘛……",
      },
    ],
    "chapter-three-snow": [
      {
        speaker: "Ana",
        text: "下雪了，我应该已经回城里了才对，怎么还在这个破败的乡村学校里呢？",
      },
      {
        speaker: "Ana",
        text: "啊，我是多年后的 Ana 啊，只是陷入了多年前的回忆之中，对于 Ivo 的回忆……",
      },
    ],
    "chapter-three-bare-tree": [
      {
        speaker: "Ana",
        text: "这就是 Ivo 所描述的黄金之树吗？树干和枝条都有了，可它看起来还是光秃秃的。我记得 Ivo 曾经说过，无论夏天还是冬天，它的叶子都不会凋落。可是现在，枝头却什么也没有。究竟还缺少了什么呢？",
      },
    ],
    "golden-leaf-one": [
      {
        speaker: "Ana",
        text: "这片叶子……我好像在哪里见过。枝头终于有了一些光泽。不过，这棵树看起来还是不太完整。",
      },
    ],
    "golden-leaf-two": [
      {
        speaker: "Ana",
        text: "现在，它终于有了 Ivo 描述中的模样。可是……为什么还是没有光芒呢？",
      },
    ],
    "arzadu-flower-placed": [
      {
        speaker: "Ana",
        text: "这朵花……我记得它本来是红色的，生长在路边，并不是什么稀奇的东西。可是，在 Ivo 的眼里，它却是金色的。……原来，他看到的世界，和我看到的并不一样。",
      },
    ],
    "golden-tree-cemetery": [
      {
        speaker: "Ana",
        text: "这就是那棵树。高大、美丽，宽阔的金色叶片在枝头舒展开来。整棵树都像燃烧起来了一样，金光灿烂，令人目眩。",
      },
      {
        speaker: "Ana",
        text: "Ivo……原来你一直都看得见。",
      },
    ],
    "remember-bird": [
      {
        speaker: "Ana",
        text: "我想起来了。Ivo 还说过，鸟儿停在那棵树上，也会变成金色。那时候，我从来没有相信过他……",
      },
    ],
    "final-ending": [
      {
        speaker: "Ana",
        text: "我没有感到悲伤。心中涌起的，是一种奇异而巨大的喜悦。",
      },
    ],
  };

  function createGameState() {
    return {
      scene: "cemetery",
      dialogueStep: null,
      graveRead: false,
      leafCollected: false,
      inventory: [],
      chapterStarted: false,
      chapterOneActive: false,
      chapterTwoActive: false,
      chapterTwoPhase: "inactive",
      chapterThreeStarted: false,
      chapterThreePhase: "inactive",
      chapterIntroSeen: [],
      pendingChapterIntro: null,
      activeChapterDialogue: null,
      notebookCollected: false,
      notebookOpen: false,
      birdCollected: false,
      doorbellRung: false,
      ivoPresent: false,
      ivoLocation: "outside",
      mateoEventCompleted: false,
      ivoTalkCompleted: false,
      ivoExitPending: false,
      ivoReturnPending: false,
      ivoReturning: false,
      ivoReturned: false,
      flowerTalkCompleted: false,
      mateoPresent: true,
      mateoHasTowerKey: false,
      mateoTreeQuestionCompleted: false,
      mateoExchangeOfferCompleted: false,
      piggyBankAvailable: false,
      piggyBankBroken: false,
      groundCoinCount: 0,
      lecternBookVisible: false,
      towerEntered: false,
      towerUnlocked: false,
      towerCabinetMoved: false,
      crackViewOpen: false,
      crackWorldState: "barren",
      crackOpeningSeen: false,
      crackOpeningDialogueCompleted: false,
      crackTransformationCompleted: false,
      crackViewSeen: false,
      chapterTwoComplete: false,
      adultAnaAwakened: false,
      bareTreeVisible: false,
      chapterThreeExploreUnlocked: false,
      arzaduFlowerCollected: false,
      goldenTreeLeftLeavesPlaced: false,
      goldenTreeRightLeavesPlaced: false,
      arzaduFlowerPlaced: false,
      goldenTreePuzzleCompleted: false,
      endingStarted: false,
      cemeteryGoldenTreeVisible: false,
      birdPlaced: false,
      birdFlightCompleted: false,
      gameCompleted: false,
      chapterGoldLeafAvailable: false,
      chapterGoldLeafCollected: false,
      classroomExit: "right",
      unlockedMaps: ["cemetery", "classroom"],
      completedEvents: [],
      hintMode: false,
    };
  }

  function cloneState(state) {
    return {
      ...state,
      inventory: [...state.inventory],
      chapterIntroSeen: [...(state.chapterIntroSeen || [])],
    };
  }

  function canCollectLeaf(state) {
    return state.graveRead && state.dialogueStep === null && !state.leafCollected;
  }

  function canCollectNotebook(state) {
    return (
      state.scene === "classroom" &&
      state.chapterOneActive &&
      !state.notebookCollected &&
      !state.ivoPresent
    );
  }

  function addInventoryItem(state, item) {
    if (!state.inventory.includes(item)) {
      state.inventory = [...state.inventory, item];
    }
  }

  function removeInventoryItem(state, item) {
    state.inventory = state.inventory.filter((entry) => entry !== item);
  }

  function addCompletedEvent(state, eventId) {
    if (!state.completedEvents.includes(eventId)) {
      state.completedEvents = [...state.completedEvents, eventId];
    }
  }

  function queueChapterIntro(state, chapter) {
    if (
      !state.chapterIntroSeen.includes(chapter) &&
      state.pendingChapterIntro === null
    ) {
      state.pendingChapterIntro = chapter;
    }
  }

  function confirmChapterIntro(state, chapter) {
    if (!state.chapterIntroSeen.includes(chapter)) {
      state.chapterIntroSeen = [...state.chapterIntroSeen, chapter];
    }
    if (state.pendingChapterIntro === chapter) {
      state.pendingChapterIntro = null;
    }
  }

  function currentChapterLine(state) {
    if (!state.activeChapterDialogue) {
      return null;
    }
    return (
      CHAPTER_DIALOGUE[state.activeChapterDialogue.id]?.[
        state.activeChapterDialogue.step
      ] || null
    );
  }

  function dispatch(currentState, action) {
    const state = cloneState(currentState);

    if (action.type === "reset") {
      return createGameState();
    }

    if (action.type === "toggle-hints") {
      state.hintMode = !state.hintMode;
      return state;
    }

    if (action.type === "queue-chapter-intro") {
      queueChapterIntro(state, action.chapter);
      return state;
    }

    if (action.type === "click-hotspot") {
      if (action.target === "ivo-grave" && state.scene === "cemetery") {
        if (state.chapterStarted && state.leafCollected) {
          state.scene = "classroom";
          state.chapterOneActive = true;
          return state;
        }
        state.graveRead = true;
        state.dialogueStep = state.dialogueStep === null ? 0 : state.dialogueStep;
        return state;
      }

      if (
        action.target === "golden-leaf" &&
        state.scene === "cemetery" &&
        canCollectLeaf(state)
      ) {
        state.leafCollected = true;
        addInventoryItem(state, "golden-leaf");
      }

      if (
        action.target === "ivo-notebook" &&
        canCollectNotebook(state)
      ) {
        state.notebookCollected = true;
        addInventoryItem(state, "ivo-notebook");
        addCompletedEvent(state, "chapter-one-notebook-collected");
      }

      if (action.target === "doorbell" && state.scene === "classroom") {
        if (state.chapterOneActive && !state.doorbellRung) {
          state.doorbellRung = true;
          state.ivoPresent = true;
          state.ivoLocation = "classroom";
          addCompletedEvent(state, "chapter-one-doorbell");
        }
        return state;
      }

      if (
        action.target === "mateo" &&
        state.scene === "classroom" &&
        state.ivoPresent &&
        !state.mateoEventCompleted &&
        state.activeChapterDialogue === null
      ) {
        state.activeChapterDialogue = {
          id: "mateo-key",
          step: 0,
          line: CHAPTER_DIALOGUE["mateo-key"][0],
        };
        return state;
      }

      if (
        action.target === "ana-desk" &&
        state.scene === "classroom" &&
        state.chapterTwoPhase === "piggy-available" &&
        state.piggyBankAvailable
      ) {
        state.piggyBankAvailable = false;
        state.chapterTwoPhase = "piggy-collected";
        addInventoryItem(state, "piggy-bank");
        addCompletedEvent(state, "chapter-two-piggy-collected");
        return state;
      }

      if (
        action.target === "arzadu-flower" &&
        state.scene === "exterior" &&
        !state.arzaduFlowerCollected
      ) {
        state.arzaduFlowerCollected = true;
        addInventoryItem(state, "arzadu-flower");
        addCompletedEvent(state, "chapter-three-arzadu-collected");
        return state;
      }

      if (
        action.target === "cemetery-golden-tree" &&
        state.scene === "cemetery" &&
        state.cemeteryGoldenTreeVisible &&
        !state.birdPlaced &&
        state.activeChapterDialogue === null
      ) {
        state.activeChapterDialogue = {
          id: "remember-bird",
          step: 0,
          line: CHAPTER_DIALOGUE["remember-bird"][0],
        };
        return state;
      }

      if (
        action.target === "mateo" &&
        state.scene === "classroom" &&
        state.chapterTwoPhase === "exchange-offer" &&
        !state.mateoExchangeOfferCompleted &&
        state.activeChapterDialogue === null
      ) {
        state.activeChapterDialogue = {
          id: "mateo-exchange-offer",
          step: 0,
          line: CHAPTER_DIALOGUE["mateo-exchange-offer"][0],
        };
        return state;
      }

      if (
        action.target === "mateo" &&
        state.scene === "classroom" &&
        state.chapterTwoActive &&
        state.chapterTwoPhase === "mateo-returned" &&
        !state.mateoTreeQuestionCompleted &&
        state.activeChapterDialogue === null
      ) {
        state.activeChapterDialogue = {
          id: "mateo-gold-tree",
          step: 0,
          line: CHAPTER_DIALOGUE["mateo-gold-tree"][0],
        };
        return state;
      }

      if (
        action.target === "ivo" &&
        state.scene === "classroom" &&
        state.ivoPresent &&
        state.mateoEventCompleted &&
        !state.ivoTalkCompleted &&
        state.activeChapterDialogue === null
      ) {
        state.activeChapterDialogue = {
          id: "gold-tree",
          step: 0,
          line: CHAPTER_DIALOGUE["gold-tree"][0],
        };
        return state;
      }

      if (
        action.target === "ivo" &&
        state.scene === "classroom" &&
        state.ivoPresent &&
        state.ivoReturned &&
        !state.flowerTalkCompleted &&
        state.activeChapterDialogue === null
      ) {
        state.activeChapterDialogue = {
          id: "golden-flowers",
          step: 0,
          line: CHAPTER_DIALOGUE["golden-flowers"][0],
        };
        return state;
      }

      if (
        action.target === "chapter-golden-leaf" &&
        state.scene === "classroom" &&
        state.chapterGoldLeafAvailable &&
        !state.chapterGoldLeafCollected
      ) {
        state.chapterGoldLeafCollected = true;
        state.ivoReturnPending = true;
        addInventoryItem(state, "golden-leaf-ivo");
        addCompletedEvent(state, "chapter-one-leaf-collected");
      }

      return state;
    }

    if (action.type === "advance-dialogue" && state.dialogueStep !== null) {
      const nextStep = state.dialogueStep + 1;
      state.dialogueStep = nextStep < OPENING_DIALOGUE.length ? nextStep : null;
      return state;
    }

    if (action.type === "enter-classroom" && state.leafCollected) {
      state.scene = "classroom";
      state.chapterStarted = true;
      queueChapterIntro(state, 1);
    }

    if (action.type === "start-chapter-one" && state.chapterStarted) {
      confirmChapterIntro(state, 1);
      state.scene = "classroom";
      state.chapterOneActive = true;
    }

    if (action.type === "start-chapter-two" && state.flowerTalkCompleted) {
      confirmChapterIntro(state, 2);
      state.chapterTwoActive = true;
      state.chapterTwoPhase = "announcement";
      state.mateoHasTowerKey = true;
      state.activeChapterDialogue = {
        id: "leocadia-key-handover",
        step: 0,
        line: CHAPTER_DIALOGUE["leocadia-key-handover"][0],
      };
    }

    if (
      action.type === "start-chapter-three" &&
      state.crackViewOpen &&
      state.crackWorldState === "barren"
    ) {
      confirmChapterIntro(state, 3);
      state.chapterThreeStarted = true;
      state.chapterThreePhase = "awakening";
      state.activeChapterDialogue = {
        id: "chapter-three-realization",
        step: 0,
        line: CHAPTER_DIALOGUE["chapter-three-realization"][0],
      };
    }

    if (
      action.type === "finish-mateo-errand" &&
      state.chapterTwoPhase === "mateo-errand-pending"
    ) {
      state.chapterTwoPhase = "mateo-returned";
      state.mateoPresent = true;
      state.mateoHasTowerKey = true;
      state.lecternBookVisible = true;
      addCompletedEvent(state, "chapter-two-mateo-errand");
    }

    if (
      action.type === "start-days-later" &&
      state.chapterTwoPhase === "days-later-pending"
    ) {
      state.chapterTwoPhase = "exchange-offer";
      addCompletedEvent(state, "chapter-two-days-later");
    }

    if (
      action.type === "break-piggy-bank" &&
      state.chapterTwoPhase === "piggy-collected" &&
      state.inventory.includes("piggy-bank")
    ) {
      removeInventoryItem(state, "piggy-bank");
      state.piggyBankBroken = true;
      state.groundCoinCount = 5;
      state.chapterTwoPhase = "coins-available";
      addCompletedEvent(state, "chapter-two-piggy-broken");
      return state;
    }

    if (
      action.type === "collect-coins" &&
      state.chapterTwoPhase === "coins-available" &&
      state.groundCoinCount > 0
    ) {
      state.inventory = [
        ...state.inventory,
        ...Array(state.groundCoinCount).fill("coin"),
      ];
      state.groundCoinCount = 0;
      state.chapterTwoPhase = "coins-collected";
      addCompletedEvent(state, "chapter-two-coins-collected");
      return state;
    }

    if (
      action.type === "exchange-coins-with-mateo" &&
      state.chapterTwoPhase === "coins-collected" &&
      state.mateoHasTowerKey &&
      state.inventory.filter((item) => item === "coin").length >= 5
    ) {
      state.inventory = state.inventory.filter((item) => item !== "coin");
      state.mateoHasTowerKey = false;
      state.chapterTwoPhase = "key-acquired";
      addInventoryItem(state, "tower-key");
      addCompletedEvent(state, "chapter-two-key-acquired");
      if (!state.unlockedMaps.includes("exterior")) {
        state.unlockedMaps = [...state.unlockedMaps, "exterior"];
      }
      return state;
    }

    if (
      action.type === "enter-exterior" &&
      state.chapterTwoActive &&
      (
        state.inventory.includes("tower-key") ||
        state.unlockedMaps.includes("exterior") ||
        state.chapterThreeStarted
      )
    ) {
      state.scene = "exterior";
      if (!state.unlockedMaps.includes("exterior")) {
        state.unlockedMaps = [...state.unlockedMaps, "exterior"];
      }
    }

    if (
      action.type === "return-to-classroom" &&
      state.scene === "exterior"
    ) {
      state.scene = "classroom";
    }

    if (
      action.type === "enter-tower" &&
      state.scene === "exterior" &&
      state.towerUnlocked
    ) {
      state.scene = "tower";
      state.towerEntered = true;
      if (!state.unlockedMaps.includes("tower")) {
        state.unlockedMaps = [...state.unlockedMaps, "tower"];
      }
    }

    if (
      action.type === "unlock-tower-with-key" &&
      state.scene === "exterior" &&
      !state.towerUnlocked &&
      state.inventory.includes("tower-key")
    ) {
      removeInventoryItem(state, "tower-key");
      state.towerUnlocked = true;
      state.chapterTwoPhase = "tower-unlocked";
      addCompletedEvent(state, "chapter-two-tower-unlocked");
      return state;
    }

    if (action.type === "leave-tower" && state.scene === "tower") {
      if (state.crackViewSeen && !state.chapterTwoComplete) {
        state.chapterTwoComplete = true;
        state.chapterTwoPhase = "chapter-complete";
        addCompletedEvent(state, "chapter-two-complete");
      }
      state.scene = "exterior";
    }

    if (
      action.type === "move-tower-cabinet" &&
      state.scene === "tower" &&
      !state.towerCabinetMoved
    ) {
      state.towerCabinetMoved = true;
      state.chapterTwoPhase = "crack-visible";
      addCompletedEvent(state, "chapter-two-cabinet-moved");
      return state;
    }

    if (
      action.type === "open-crack-view" &&
      state.scene === "tower" &&
      state.towerCabinetMoved
    ) {
      state.crackViewOpen = true;
      if (!state.crackOpeningSeen) {
        state.crackOpeningSeen = true;
        state.crackWorldState = "barren";
        state.chapterTwoPhase = "crack-observation";
        state.chapterThreePhase = "intro";
        queueChapterIntro(state, 3);
      }
      return state;
    }

    if (
      action.type === "close-crack-view" &&
      state.crackViewOpen &&
      state.chapterThreeExploreUnlocked &&
      !state.goldenTreePuzzleCompleted &&
      state.activeChapterDialogue === null
    ) {
      state.crackViewOpen = false;
      return state;
    }

    if (
      action.type === "transform-crack-world" &&
      state.crackViewOpen &&
      state.crackOpeningDialogueCompleted &&
      !state.crackTransformationCompleted
    ) {
      state.crackWorldState = "snowTree";
      state.crackTransformationCompleted = true;
      state.chapterThreeStarted = true;
      state.chapterTwoComplete = true;
      state.bareTreeVisible = true;
      state.chapterThreePhase = "snow-monologue";
      state.activeChapterDialogue = {
        id: "chapter-three-snow",
        step: 0,
        line: CHAPTER_DIALOGUE["chapter-three-snow"][0],
      };
      return state;
    }

    if (
      action.type === "place-golden-leaf" &&
      state.crackViewOpen &&
      state.crackWorldState === "snowTree" &&
      ["left", "right"].includes(action.side) &&
      !state[`goldenTree${action.side === "left" ? "Left" : "Right"}LeavesPlaced`]
    ) {
      const leafIndex = state.inventory.findIndex((item) =>
        item.startsWith("golden-leaf"),
      );
      if (leafIndex >= 0) {
        state.inventory = state.inventory.filter(
          (_item, index) => index !== leafIndex,
        );
        if (action.side === "left") {
          state.goldenTreeLeftLeavesPlaced = true;
        } else {
          state.goldenTreeRightLeavesPlaced = true;
        }
        const dialogueId =
          state.goldenTreeLeftLeavesPlaced &&
          state.goldenTreeRightLeavesPlaced
            ? "golden-leaf-two"
            : "golden-leaf-one";
        state.activeChapterDialogue = {
          id: dialogueId,
          step: 0,
          line: CHAPTER_DIALOGUE[dialogueId][0],
        };
        addCompletedEvent(
          state,
          action.side === "left"
            ? "chapter-three-left-leaves"
            : "chapter-three-right-leaves",
        );
        return state;
      }
    }

    if (
      action.type === "place-arzadu-flower" &&
      state.crackViewOpen &&
      state.crackWorldState === "snowTree" &&
      state.goldenTreeLeftLeavesPlaced &&
      state.goldenTreeRightLeavesPlaced &&
      !state.arzaduFlowerPlaced &&
      state.inventory.includes("arzadu-flower")
    ) {
      removeInventoryItem(state, "arzadu-flower");
      state.arzaduFlowerPlaced = true;
      state.goldenTreePuzzleCompleted = true;
      state.chapterThreePhase = "tree-restored";
      state.activeChapterDialogue = {
        id: "arzadu-flower-placed",
        step: 0,
        line: CHAPTER_DIALOGUE["arzadu-flower-placed"][0],
      };
      addCompletedEvent(state, "chapter-three-tree-restored");
      return state;
    }

    if (
      action.type === "start-ending" &&
      state.goldenTreePuzzleCompleted &&
      !state.endingStarted
    ) {
      state.endingStarted = true;
      state.crackViewOpen = false;
      state.scene = "cemetery";
      state.cemeteryGoldenTreeVisible = true;
      state.chapterThreePhase = "ending";
      state.activeChapterDialogue = {
        id: "golden-tree-cemetery",
        step: 0,
        line: CHAPTER_DIALOGUE["golden-tree-cemetery"][0],
      };
      addCompletedEvent(state, "chapter-three-ending-started");
      return state;
    }

    if (
      action.type === "place-bird-on-tree" &&
      state.scene === "cemetery" &&
      state.cemeteryGoldenTreeVisible &&
      state.inventory.includes("bird") &&
      !state.birdPlaced
    ) {
      removeInventoryItem(state, "bird");
      state.birdPlaced = true;
      addCompletedEvent(state, "ending-bird-placed");
      return state;
    }

    if (
      action.type === "complete-bird-flight" &&
      state.birdPlaced &&
      !state.birdFlightCompleted
    ) {
      state.birdFlightCompleted = true;
      state.chapterThreePhase = "final-monologue";
      state.activeChapterDialogue = {
        id: "final-ending",
        step: 0,
        line: CHAPTER_DIALOGUE["final-ending"][0],
      };
      addCompletedEvent(state, "ending-bird-flight");
      return state;
    }

    if (
      action.type === "open-notebook" &&
      state.inventory.includes("ivo-notebook")
    ) {
      state.notebookOpen = true;
    }

    if (
      action.type === "close-notebook" &&
      state.notebookOpen
    ) {
      state.notebookOpen = false;
    }

    if (
      action.type === "collect-bird" &&
      state.notebookOpen &&
      state.notebookCollected &&
      !state.birdCollected
    ) {
      state.birdCollected = true;
      state.notebookOpen = false;
      removeInventoryItem(state, "ivo-notebook");
      removeInventoryItem(state, "bird-drawing");
      addInventoryItem(state, "bird");
      addCompletedEvent(state, "chapter-one-bird-collected");
    }

    if (
      action.type === "advance-chapter-dialogue" &&
      state.activeChapterDialogue
    ) {
      const dialogueId = state.activeChapterDialogue.id;
      const nextStep = state.activeChapterDialogue.step + 1;
      const lines = CHAPTER_DIALOGUE[dialogueId] || [];

      if (nextStep < lines.length) {
        state.activeChapterDialogue = {
          ...state.activeChapterDialogue,
          step: nextStep,
          line: lines[nextStep],
        };
      } else {
        state.activeChapterDialogue = null;
        if (dialogueId === "mateo-key") {
          state.mateoEventCompleted = true;
          addCompletedEvent(state, "chapter-one-mateo-key-request");
        }
        if (dialogueId === "gold-tree") {
          state.ivoTalkCompleted = true;
          state.ivoExitPending = true;
          addCompletedEvent(state, "chapter-one-gold-tree-story");
        }
        if (dialogueId === "golden-flowers") {
          state.flowerTalkCompleted = true;
          addCompletedEvent(state, "chapter-one-golden-flowers");
        }
        if (dialogueId === "leocadia-key-handover") {
          state.ivoPresent = false;
          state.chapterTwoPhase = "mateo-errand-pending";
          addCompletedEvent(state, "chapter-two-key-handover");
        }
        if (dialogueId === "mateo-gold-tree") {
          state.mateoTreeQuestionCompleted = true;
          state.chapterTwoPhase = "days-later-pending";
          addCompletedEvent(state, "chapter-two-mateo-gold-tree");
        }
        if (dialogueId === "mateo-exchange-offer") {
          state.mateoExchangeOfferCompleted = true;
          state.piggyBankAvailable = true;
          state.chapterTwoPhase = "piggy-available";
          addCompletedEvent(state, "chapter-two-exchange-offer");
        }
        if (dialogueId === "chapter-three-realization") {
          state.crackOpeningDialogueCompleted = true;
          state.chapterThreePhase = "crack-transforming";
        }
        if (dialogueId === "chapter-three-snow") {
          state.chapterThreePhase = "bare-tree-reflection";
          state.activeChapterDialogue = {
            id: "chapter-three-bare-tree",
            step: 0,
            line: CHAPTER_DIALOGUE["chapter-three-bare-tree"][0],
          };
        }
        if (dialogueId === "chapter-three-bare-tree") {
          state.chapterThreeExploreUnlocked = true;
          state.adultAnaAwakened = true;
          state.chapterThreePhase = "free-explore";
        }
        if (dialogueId === "golden-leaf-two") {
          state.chapterThreePhase = "tree-leaves-complete";
        }
        if (dialogueId === "final-ending") {
          state.gameCompleted = true;
        }
      }
      return state;
    }

    if (
      action.type === "return-ivo" &&
      state.scene === "classroom" &&
      state.ivoReturnPending
    ) {
      state.ivoReturnPending = false;
      state.ivoReturning = true;
      state.ivoPresent = true;
      state.ivoLocation = "classroom";
      addCompletedEvent(state, "chapter-one-ivo-return");
      return state;
    }

    if (action.type === "finish-ivo-return" && state.ivoReturning) {
      state.ivoReturning = false;
      state.ivoReturned = true;
      addCompletedEvent(state, "chapter-one-ivo-returned");
      return state;
    }

    if (action.type === "finish-ivo-exit" && state.ivoExitPending) {
      state.ivoPresent = false;
      state.ivoLocation = "tower";
      state.ivoExitPending = false;
      state.chapterGoldLeafAvailable = true;
      addCompletedEvent(state, "chapter-one-ivo-exit");
      return state;
    }

    return state;
  }

  const api = {
    CHAPTER_DIALOGUE,
    OPENING_DIALOGUE,
    canCollectLeaf,
    canCollectNotebook,
    createGameState,
    currentChapterLine,
    dispatch,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  globalScope.GoldenTree = api;
})(typeof window !== "undefined" ? window : globalThis);
