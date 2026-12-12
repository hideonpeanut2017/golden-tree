(function attachPixelScenes(globalScope) {
  const WIDTH = 384;
  const HEIGHT = 256;

  const palette = {
    ink: "#181210",
    inkSoft: "#2a201d",
    skyTop: "#30242a",
    skyMid: "#5b3834",
    skyLow: "#9c5238",
    sun: "#bd5938",
    sunPale: "#d68c60",
    landFar: "#4a352c",
    land: "#5c4030",
    landDark: "#38291f",
    path: "#775843",
    stone: "#463e37",
    stoneLight: "#76685a",
    iron: "#211f1d",
    ironLight: "#665748",
    tree: "#1c1715",
    window: "#5f6b62",
    rain: "#b6c0b3",
    wall: "#887354",
    wallLight: "#b1986d",
    wallPattern: "#66533e",
    wood: "#3c2a20",
    woodLight: "#76543a",
    green: "#263a32",
    chalk: "#75867a",
    childCoat: "#625948",
    ivóShirt: "#a9a18c",
    scarf: "#d3c5a4",
    hair: "#4a2d25",
    skin: "#c99c7d",
    lamp: "#e1b66b",
    gold: "#dcae42",
    goldLight: "#ffe489",
  };

  function seededRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (value * 1664525 + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function px(ctx, x, y, width = 1, height = 1, color = palette.ink) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  }

  function line(ctx, x0, y0, x1, y1, color, thickness = 1) {
    let x = Math.round(x0);
    let y = Math.round(y0);
    const targetX = Math.round(x1);
    const targetY = Math.round(y1);
    const dx = Math.abs(targetX - x);
    const dy = Math.abs(targetY - y);
    const sx = x < targetX ? 1 : -1;
    const sy = y < targetY ? 1 : -1;
    let error = dx - dy;

    while (true) {
      px(ctx, x, y, thickness, thickness, color);
      if (x === targetX && y === targetY) break;
      const doubleError = error * 2;
      if (doubleError > -dy) {
        error -= dy;
        x += sx;
      }
      if (doubleError < dx) {
        error += dx;
        y += sy;
      }
    }
  }

  function polygon(ctx, points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length; index += 1) {
      ctx.lineTo(points[index][0], points[index][1]);
    }
    ctx.closePath();
    ctx.fill();
  }

  function addDither(ctx, x, y, width, height, color, step = 3) {
    for (let py = y; py < y + height; py += step) {
      for (let pxx = x + ((py / step) % 2) * 2; pxx < x + width; pxx += step * 2) {
        px(ctx, pxx, py, 1, 1, color);
      }
    }
  }

  function drawRainGlass(ctx, x, y, width, height, seed) {
    const random = seededRandom(seed);
    for (let index = 0; index < 42; index += 1) {
      const rx = x + 3 + Math.floor(random() * (width - 4));
      const ry = y + 4 + Math.floor(random() * (height - 12));
      const length = 3 + Math.floor(random() * 9);
      line(ctx, rx, ry, rx - 1, ry + length, palette.rain);
    }
  }

  function drawCemetery(ctx, { showLeaflessTree = true } = {}) {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    const random = seededRandom(48151);

    px(ctx, 0, 0, WIDTH, 32, palette.skyTop);
    px(ctx, 0, 32, WIDTH, 30, "#3c2c30");
    px(ctx, 0, 62, WIDTH, 33, palette.skyMid);
    px(ctx, 0, 95, WIDTH, 27, "#7d4436");
    px(ctx, 0, 122, WIDTH, 24, palette.skyLow);
    px(ctx, 0, 146, WIDTH, 110, palette.landFar);
    addDither(ctx, 0, 58, WIDTH, 36, "#9a5947", 4);
    addDither(ctx, 0, 112, WIDTH, 40, "#d08a5e", 5);

    const sunX = 68;
    const sunY = 105;
    for (let y = -16; y <= 16; y += 2) {
      const halfWidth = Math.floor(Math.sqrt(256 - y * y));
      px(ctx, sunX - halfWidth, sunY + y, halfWidth * 2, 2, palette.sun);
    }
    px(ctx, 45, 101, 45, 2, palette.sunPale);

    for (let index = 0; index < 20; index += 1) {
      const x = Math.floor(random() * WIDTH);
      const y = 35 + Math.floor(random() * 76);
      px(ctx, x, y, 1 + Math.floor(random() * 2), 1, "#d7a17a");
    }

    polygon(ctx, [[0, 145], [40, 132], [89, 142], [141, 126], [208, 139], [282, 127], [340, 141], [384, 131], [384, 180], [0, 180]], "#50372d");
    polygon(ctx, [[0, 165], [55, 151], [110, 159], [177, 147], [240, 161], [311, 149], [384, 160], [384, 213], [0, 211]], "#62432f");
    polygon(ctx, [[0, 194], [72, 183], [149, 192], [226, 181], [317, 195], [384, 184], [384, 256], [0, 256]], palette.land);
    polygon(ctx, [[0, 220], [73, 208], [149, 220], [231, 207], [307, 220], [384, 210], [384, 256], [0, 256]], palette.landDark);
    polygon(ctx, [[77, 256], [146, 221], [233, 198], [327, 179], [384, 177], [384, 256]], palette.path);
    addDither(ctx, 0, 207, WIDTH, 49, "#8b6246", 4);
    addDither(ctx, 173, 200, 211, 56, "#4e382a", 5);

    for (const [x, base, height, lean] of [
      [21, 197, 78, 3],
      [48, 192, 65, -2],
      [327, 194, 73, 2],
      [351, 201, 64, -4],
    ]) {
      for (let index = 0; index < height; index += 4) {
        const width = Math.max(4, Math.round(15 * (1 - index / height)));
        px(ctx, x + lean + Math.floor(index / 18), base - height + index, width, 5, palette.tree);
      }
    }

    const graves = [
      [31, 187, 21, 32], [83, 182, 15, 26], [120, 194, 22, 30],
      [183, 187, 20, 24], [216, 198, 28, 19], [319, 188, 24, 31],
      [356, 200, 17, 22], [248, 215, 21, 17], [152, 216, 18, 17],
    ];
    for (const [x, y, width, height] of graves) {
      px(ctx, x + 2, y + 4, width, height - 4, "#332a24");
      px(ctx, x, y, width, height - 4, palette.stone);
      px(ctx, x + 2, y + 2, width - 5, 3, palette.stoneLight);
      line(ctx, x + 7, y + 9, x + width - 5, y + height - 11, "#171311");
      line(ctx, x + width - 8, y + 10, x + 7, y + height - 12, "#171311");
    }

    if (showLeaflessTree) {
      // Crooked, leafless tree behind the central grave.
      line(ctx, 240, 213, 233, 151, palette.tree, 10);
      line(ctx, 234, 174, 194, 137, palette.tree, 7);
      line(ctx, 231, 151, 201, 112, palette.tree, 5);
      line(ctx, 240, 186, 274, 163, palette.tree, 5);
      line(ctx, 205, 121, 174, 118, palette.tree, 3);
      line(ctx, 205, 121, 210, 101, palette.tree, 3);
      line(ctx, 267, 169, 295, 149, palette.tree, 3);
      line(ctx, 282, 159, 296, 177, palette.tree, 2);
    }

    // Central iron cross.
    px(ctx, 282, 174, 5, 6, "#120e0c");
    px(ctx, 269, 177, 34, 32, "#3a322b");
    px(ctx, 274, 180, 23, 24, palette.stone);
    px(ctx, 296, 120, 11, 77, palette.iron);
    px(ctx, 273, 145, 59, 11, palette.iron);
    px(ctx, 299, 123, 3, 68, palette.ironLight);
    px(ctx, 277, 148, 50, 2, palette.ironLight);
    px(ctx, 278, 182, 15, 2, "#8a7764");
    px(ctx, 278, 187, 20, 1, "#64564a");
    px(ctx, 278, 192, 12, 1, "#64564a");

    // Ground stones and clumps.
    for (let index = 0; index < 90; index += 1) {
      const x = 10 + Math.floor(random() * 364);
      const y = 196 + Math.floor(random() * 55);
      const color = random() > 0.48 ? "#3a2921" : "#8b674d";
      px(ctx, x, y, 1 + Math.floor(random() * 3), 1, color);
    }
    for (let index = 0; index < 24; index += 1) {
      const x = 24 + Math.floor(random() * 335);
      const y = 199 + Math.floor(random() * 46);
      px(ctx, x, y, 2, 1, index % 3 === 0 ? "#6f5a43" : "#9b7856");
    }
  }

  function drawClassroom(ctx) {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    const random = seededRandom(99173);

    px(ctx, 0, 0, WIDTH, 188, palette.wall);
    px(ctx, 0, 0, WIDTH, 26, "#665741");
    px(ctx, 0, 158, WIDTH, 30, "#4e4a37");
    px(ctx, 0, 188, WIDTH, 68, "#392c21");
    addDither(ctx, 0, 0, WIDTH, 158, palette.wallPattern, 7);

    function wallpaperMotif(x, y) {
      px(ctx, x + 3, y, 3, 1, "#5f513d");
      px(ctx, x + 1, y + 2, 7, 1, "#5f513d");
      px(ctx, x + 3, y + 4, 3, 1, "#5f513d");
    }
    for (let y = 34; y < 150; y += 21) {
      for (let x = 18 + ((y / 21) % 2) * 17; x < WIDTH; x += 38) {
        wallpaperMotif(x, y);
      }
    }

    function windowFrame(x, y, width, height, seed) {
      px(ctx, x - 5, y - 5, width + 10, height + 10, palette.inkSoft);
      px(ctx, x, y, width, height, palette.window);
      px(ctx, x + 2, y + 2, width - 4, height - 4, "#758079");
      drawRainGlass(ctx, x, y, width, height, seed);
      px(ctx, x + Math.floor(width / 2) - 2, y, 4, height, palette.inkSoft);
      px(ctx, x, y + Math.floor(height / 2) - 2, width, 4, palette.inkSoft);
      px(ctx, x - 8, y + height, width + 16, 5, "#34271f");
    }

    windowFrame(19, 43, 71, 103, 34);
    windowFrame(101, 43, 54, 103, 81);
    windowFrame(307, 43, 60, 103, 52);

    px(ctx, 169, 44, 100, 70, "#211b17");
    px(ctx, 173, 48, 92, 62, palette.green);
    px(ctx, 177, 52, 84, 54, "#2e453c");
    px(ctx, 193, 78, 51, 1, palette.chalk);
    px(ctx, 207, 72, 22, 1, palette.chalk);
    px(ctx, 186, 87, 68, 1, "#56675c");
    px(ctx, 169, 115, 100, 4, "#4e3726");
    px(ctx, 175, 119, 7, 3, "#b0996f");
    px(ctx, 256, 119, 7, 3, "#b0996f");

    // Hanging lamp.
    line(ctx, 218, 21, 218, 41, "#28201a", 2);
    px(ctx, 208, 42, 21, 4, "#32271e");
    px(ctx, 203, 46, 31, 9, "#574533");
    px(ctx, 210, 45, 17, 2, "#b48b52");
    px(ctx, 216, 36, 5, 8, palette.lamp);
    addDither(ctx, 181, 49, 78, 42, "#d49f58", 9);

    // Long classroom table.
    px(ctx, 154, 151, 123, 8, palette.wood);
    px(ctx, 158, 159, 113, 44, "#674a32");
    px(ctx, 163, 164, 103, 31, "#806040");
    px(ctx, 159, 194, 8, 31, palette.wood);
    px(ctx, 261, 194, 8, 31, palette.wood);
    px(ctx, 166, 183, 97, 3, "#a0815b");
    px(ctx, 175, 169, 35, 2, "#493323");
    px(ctx, 228, 172, 25, 2, "#493323");

    // Teacher at the blackboard.
    px(ctx, 291, 42, 30, 14, palette.inkSoft);
    px(ctx, 297, 43, 20, 12, "#b38167");
    px(ctx, 294, 37, 25, 9, palette.hair);
    px(ctx, 301, 54, 7, 15, palette.skin);
    px(ctx, 286, 66, 39, 73, "#42362e");
    px(ctx, 276, 80, 12, 50, "#42362e");
    px(ctx, 324, 80, 12, 50, "#42362e");
    px(ctx, 294, 73, 24, 57, "#5a4c3d");
    px(ctx, 301, 82, 3, 42, "#8b795c");
    px(ctx, 310, 82, 3, 42, "#8b795c");
    px(ctx, 289, 137, 10, 4, palette.ink);
    px(ctx, 314, 137, 10, 4, palette.ink);

    // Ivo by the table.
    px(ctx, 203, 89, 22, 14, palette.skin);
    px(ctx, 200, 82, 26, 10, palette.hair);
    px(ctx, 204, 80, 19, 4, "#271d19");
    px(ctx, 208, 96, 2, 2, "#20394a");
    px(ctx, 217, 96, 2, 2, "#20394a");
    px(ctx, 210, 104, 8, 1, "#7d4d40");
    px(ctx, 197, 106, 34, 36, palette.ivóShirt);
    px(ctx, 194, 113, 9, 30, palette.ivóShirt);
    px(ctx, 229, 113, 9, 30, palette.ivóShirt);
    px(ctx, 201, 107, 27, 6, palette.scarf);
    px(ctx, 203, 136, 9, 27, "#5b5648");
    px(ctx, 217, 136, 9, 27, "#5b5648");
    px(ctx, 199, 161, 13, 6, palette.ink);
    px(ctx, 216, 161, 13, 6, palette.ink);

    // Child Ana near the left window, keeping the adult version's palette.
    px(ctx, 75, 94, 20, 14, palette.skin);
    px(ctx, 72, 86, 25, 11, palette.hair);
    px(ctx, 79, 84, 17, 4, "#694235");
    px(ctx, 77, 101, 2, 2, "#213a49");
    px(ctx, 86, 101, 2, 2, "#213a49");
    px(ctx, 81, 109, 7, 1, "#8b5749");
    px(ctx, 67, 111, 36, 42, "#51473a");
    px(ctx, 63, 118, 9, 35, "#51473a");
    px(ctx, 101, 118, 9, 35, "#51473a");
    px(ctx, 71, 111, 29, 6, palette.scarf);
    px(ctx, 73, 145, 10, 18, "#302722");
    px(ctx, 89, 145, 10, 18, "#302722");
    px(ctx, 69, 160, 15, 7, palette.ink);
    px(ctx, 90, 160, 15, 7, palette.ink);

    // Damp light and paper grime.
    for (let index = 0; index < 80; index += 1) {
      const x = Math.floor(random() * WIDTH);
      const y = Math.floor(random() * HEIGHT);
      px(ctx, x, y, 1, 1, random() > 0.5 ? "#2c211c" : "#d3c6a8");
    }
  }

  function drawClassroomSideView(ctx) {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    const random = seededRandom(58291);

    // Lime-washed side wall and damp wooden floor.
    px(ctx, 0, 0, WIDTH, 174, palette.wall);
    px(ctx, 0, 0, WIDTH, 22, "#665741");
    px(ctx, 0, 174, WIDTH, 82, "#3b2d22");
    px(ctx, 0, 152, WIDTH, 22, "#514b37");
    addDither(ctx, 0, 22, WIDTH, 130, palette.wallPattern, 7);

    for (let y = 31; y < 145; y += 23) {
      for (let x = 12 + ((y / 23) % 2) * 18; x < WIDTH; x += 41) {
        px(ctx, x + 3, y, 4, 1, "#5f513d");
        px(ctx, x + 1, y + 2, 8, 1, "#5f513d");
        px(ctx, x + 3, y + 4, 4, 1, "#5f513d");
        px(ctx, x + 7, y + 7, 2, 1, "#6e5e47");
      }
    }

    function sideWindow(x, y, width, height, seed) {
      px(ctx, x - 5, y - 5, width + 10, height + 10, palette.inkSoft);
      px(ctx, x, y, width, height, palette.window);
      px(ctx, x + 2, y + 2, width - 4, height - 4, "#77847b");
      px(ctx, x + 4, y + 5, width - 8, 3, "rgba(195,206,190,.16)");
      drawRainGlass(ctx, x, y, width, height, seed);
      px(ctx, x + Math.floor(width / 2) - 2, y, 4, height, palette.inkSoft);
      px(ctx, x, y + Math.floor(height / 2) - 2, width, 4, palette.inkSoft);
      px(ctx, x - 8, y + height, width + 16, 5, "#34271f");
    }

    sideWindow(20, 42, 65, 94, 41);
    sideWindow(99, 42, 53, 94, 17);

    // Blackboard and narrow lectern.
    px(ctx, 180, 34, 111, 78, "#211b17");
    px(ctx, 185, 39, 101, 68, palette.green);
    px(ctx, 189, 43, 93, 59, "#2e453c");
    px(ctx, 205, 66, 48, 1, palette.chalk);
    px(ctx, 219, 59, 22, 1, palette.chalk);
    px(ctx, 196, 79, 75, 1, "#56675c");
    px(ctx, 210, 71, 3, 1, "#819083");
    px(ctx, 248, 64, 2, 1, "#64756a");
    px(ctx, 180, 108, 111, 4, "#4e3726");
    px(ctx, 187, 112, 8, 4, "#b0996f");
    px(ctx, 278, 112, 8, 4, "#b0996f");

    px(ctx, 239, 124, 42, 6, palette.woodLight);
    px(ctx, 243, 130, 34, 40, "#674a32");
    px(ctx, 247, 134, 26, 30, "#806040");
    px(ctx, 245, 164, 5, 25, palette.wood);
    px(ctx, 270, 164, 5, 25, palette.wood);
    px(ctx, 248, 146, 26, 2, "#a0815b");

    function drawStudentDesk(centerX) {
      const topX = centerX - 28;
      px(ctx, topX, 157, 56, 7, palette.woodLight);
      px(ctx, topX + 4, 164, 48, 28, "#674a32");
      px(ctx, topX + 10, 168, 36, 18, "#806040");
      px(ctx, topX + 6, 191, 6, 23, palette.wood);
      px(ctx, topX + 44, 191, 6, 23, palette.wood);
      px(ctx, topX + 17, 177, 17, 2, "#a0815b");
      px(ctx, topX + 37, 174, 13, 2, "#493323");
      px(ctx, topX + 3, 158, 49, 2, "#9c7b55");
      px(ctx, topX + 8, 190, 40, 2, "#2d2119");
    }

    [82, 142, 202].forEach(drawStudentDesk);

    // Right-hand door to the tower path.
    px(ctx, 329, 66, 46, 112, "#201915");
    px(ctx, 334, 71, 37, 105, "#39463d");
    px(ctx, 338, 75, 29, 97, "#46554a");
    px(ctx, 339, 77, 4, 93, "#5d6a5c");
    px(ctx, 350, 125, 3, 3, palette.gold);
    px(ctx, 326, 65, 50, 4, "#2d241d");
    px(ctx, 333, 176, 38, 5, "#2c2119");
    px(ctx, 359, 101, 5, 5, "#171310");
    px(ctx, 360, 102, 3, 2, "#a78c55");

    // Hanging lamp, floor seams and rain grime.
    line(ctx, 164, 22, 164, 42, "#28201a", 2);
    px(ctx, 154, 42, 21, 4, "#32271e");
    px(ctx, 149, 46, 31, 9, "#574533");
    px(ctx, 156, 45, 17, 2, "#b48b52");
    addDither(ctx, 127, 49, 77, 39, "#d49f58", 9);

    for (let x = 10; x < WIDTH; x += 46) {
      px(ctx, x, 177, 1, 79, "#211812");
    }
    for (let y = 191; y < HEIGHT; y += 21) {
      px(ctx, 0, y, WIDTH, 1, "#211812");
    }
    for (let index = 0; index < 70; index += 1) {
      const x = Math.floor(random() * WIDTH);
      const y = Math.floor(random() * HEIGHT);
      px(ctx, x, y, 1, 1, random() > 0.5 ? "#2c211c" : "#d3c6a8");
    }
  }

  function drawTowerInterior(ctx) {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    const random = seededRandom(63917);

    px(ctx, 0, 0, WIDTH, 198, "#4a4038");
    px(ctx, 0, 0, WIDTH, 24, "#241d19");
    px(ctx, 0, 184, WIDTH, 72, "#30231b");
    px(ctx, 0, 184, WIDTH, 7, "#6b5844");

    for (let y = 29; y < 180; y += 18) {
      for (let x = (Math.floor(y / 18) % 2) * 18 - 18; x < WIDTH; x += 43) {
        px(ctx, x, y, 39, 14, "#51463d");
        px(ctx, x + 2, y + 2, 35, 10, "#5c5046");
        px(ctx, x + 8, y + 5, 8, 2, "#6c5f52");
      }
    }

    // Narrow slit window and a cold shaft of light.
    px(ctx, 164, 46, 56, 82, "#251d1a");
    px(ctx, 171, 52, 42, 69, "#273436");
    px(ctx, 176, 56, 31, 61, "#36484a");
    px(ctx, 189, 52, 5, 69, "#171412");
    px(ctx, 171, 83, 42, 5, "#171412");
    px(ctx, 189, 121, 94, 69, "rgba(218,181,102,.08)");

    // Old interior door back to the schoolyard.
    px(ctx, 153, 151, 78, 78, "#251a15");
    px(ctx, 160, 158, 64, 71, "#5a3c26");
    px(ctx, 165, 163, 54, 62, "#735031");
    for (let x = 174; x < 218; x += 10) {
      px(ctx, x, 163, 2, 62, "#412b1e");
    }
    px(ctx, 166, 174, 52, 3, "#8e6840");
    px(ctx, 166, 204, 52, 3, "#8e6840");
    px(ctx, 214, 192, 3, 3, "#c49b59");

    // Sparse dust and worn floorboards.
    for (let y = 193; y < HEIGHT; y += 16) {
      px(ctx, 0, y, WIDTH, 1, "#221811");
    }
    for (let x = 12; x < WIDTH; x += 48) {
      px(ctx, x, 190, 1, 66, "#211711");
    }
    for (let index = 0; index < 90; index += 1) {
      const x = Math.floor(random() * WIDTH);
      const y = 28 + Math.floor(random() * 187);
      px(
        ctx,
        x,
        y,
        1,
        1,
        random() > 0.5 ? "#7a6a59" : "#2d241e",
      );
    }
  }

  const api = {
    WIDTH,
    HEIGHT,
    palette,
    drawCemetery,
    drawClassroom: drawClassroomSideView,
    drawTowerInterior,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  globalScope.GoldenTreePixelScenes = api;
})(typeof window !== "undefined" ? window : globalThis);
