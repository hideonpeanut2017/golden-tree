const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT_DIR = path.join(ROOT, "assets", "ana");

const C = {
  outline: "#211715",
  outlineSoft: "#35221d",
  hairDark: "#34201b",
  hair: "#4b2c23",
  hairLight: "#6d4432",
  skin: "#d2a584",
  skinLight: "#e0b89a",
  skinShadow: "#aa735c",
  coat: "#372722",
  coatLight: "#513a30",
  coatShadow: "#281e1b",
  scarf: "#ded1b2",
  scarfShadow: "#b39f7e",
  skirt: "#271f1d",
  shoe: "#141110",
  leather: "#65402d",
  leatherLight: "#956140",
  brass: "#b88445",
  eye: "#243641",
  blush: "#a15f55",
  paper: "#cfbf9a",
  paperLight: "#e5d8b9",
  ink: "#4d3627",
  gold: "#c49437",
};

const DIRECTIONS = ["down", "left", "right", "up"];
const FRAMES = ["idle", "step-a", "step-b"];

function rect(x, y, width, height, fill) {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`;
}

function pixelPath(points, fill) {
  return `<path d="${points}" fill="${fill}"/>`;
}

function outline(points) {
  return `<path d="${points}" fill="${C.outline}"/>`;
}

function drawSuitcase(x, y, phase = 0) {
  const swing = phase === 1 ? -1 : phase === 2 ? 1 : 0;
  return [
    outline(`M${x + 2} ${y + 2}h10v2h2v13h-2v2H${x + 2}v-2H${x}v-13h2z`),
    rect(x + 2, y + 4, 10, 11, C.leather),
    rect(x + 3, y + 5, 8, 3, C.leatherLight),
    rect(x + 4, y + 9, 6, 5, C.leather),
    rect(x + 5, y + 2, 4, 2, C.outlineSoft),
    rect(x + 7, y + 10, 1, 2, C.brass),
    rect(x + swing, y + 16, 2, 1, C.outline),
  ].join("");
}

function drawLegs(direction, phase) {
  const stride = phase === 1 ? 2 : phase === 2 ? -2 : 0;

  if (direction === "down" || direction === "up") {
    const leftX = 17 + (stride > 0 ? 1 : 0);
    const rightX = 27 + (stride < 0 ? -1 : 0);
    const leftHeight = stride === 0 ? 9 : stride > 0 ? 10 : 8;
    const rightHeight = stride === 0 ? 9 : stride < 0 ? 10 : 8;
    return [
      outline(`M${leftX - 1} 46h7v${leftHeight + 2}h-7z`),
      outline(`M${rightX - 1} 46h7v${rightHeight + 2}h-7z`),
      rect(leftX, 47, 5, leftHeight, C.skinShadow),
      rect(rightX, 47, 5, rightHeight, C.skinShadow),
      rect(leftX - 1, 55 + (stride > 0 ? 1 : 0), 7, 5, C.shoe),
      rect(rightX - 1, 55 + (stride < 0 ? 1 : 0), 7, 5, C.shoe),
      rect(leftX - 1, 56, 3, 1, "#302722"),
      rect(rightX + 3, 56, 3, 1, "#302722"),
    ].join("");
  }

  if (direction === "left") {
    const leftLegX = phase === 1 ? 16 : phase === 2 ? 21 : 19;
    const rightLegX = phase === 1 ? 27 : phase === 2 ? 24 : 26;
    const leftLegHeight = phase === 1 ? 10 : phase === 2 ? 7 : 8;
    const rightLegHeight = phase === 1 ? 7 : phase === 2 ? 10 : 8;
    const leftShoeY = phase === 1 ? 57 : phase === 2 ? 54 : 55;
    const rightShoeY = phase === 1 ? 54 : phase === 2 ? 57 : 55;
    return [
      rect(leftLegX - 1, 46, 7, leftLegHeight + 2, C.outline),
      rect(rightLegX - 1, 46, 7, rightLegHeight + 2, C.outline),
      rect(leftLegX, 47, 5, leftLegHeight, C.skinShadow),
      rect(rightLegX, 47, 5, rightLegHeight, C.skinShadow),
      rect(leftLegX - 2, leftShoeY, 9, 5, C.shoe),
      rect(rightLegX - 1, rightShoeY, 10, 5, C.shoe),
    ].join("");
  }

  return "";
}

function drawBody(direction, phase) {
  if (direction === "up") {
    return [
      outline("M14 25h20l4 6 4 16-5 5H11l-5-5 4-16z"),
      rect(15, 28, 18, 19, C.coat),
      rect(14, 31, 3, 15, C.coatShadow),
      rect(31, 31, 3, 15, C.coatShadow),
      rect(19, 28, 10, 18, C.coatLight),
      rect(23, 28, 2, 19, C.outlineSoft),
      rect(13, 47, 22, 3, C.outline),
      rect(15, 47, 8, 2, C.coatLight),
      rect(26, 47, 7, 2, C.coatLight),
    ].join("");
  }

  if (direction === "down") {
    return [
      outline("M14 25h20l4 6 4 16-5 5H11l-5-5 4-16z"),
      rect(15, 28, 18, 19, C.coat),
      rect(14, 31, 3, 15, C.coatShadow),
      rect(31, 31, 3, 15, C.coatShadow),
      rect(19, 29, 10, 17, C.coatLight),
      rect(22, 30, 4, 17, C.coat),
      rect(23, 31, 2, 15, C.outlineSoft),
      rect(16, 35, 2, 1, C.brass),
      rect(30, 38, 2, 1, C.brass),
      rect(13, 47, 22, 3, C.outline),
      rect(15, 47, 8, 2, C.coatLight),
      rect(26, 47, 7, 2, C.coatLight),
    ].join("");
  }

  const mirrored = direction === "right";
  return [
    outline("M15 26h19l4 7 3 16-5 4H12l-4-5 3-15z"),
    rect(15, 29, 19, 18, C.coat),
    rect(12, 32, 4, 14, C.coatShadow),
    rect(30, 32, 4, 14, C.coatLight),
    rect(21, 29, 4, 18, C.coatLight),
    rect(17, 37, 2, 1, C.brass),
    rect(13, 47, 22, 3, C.outline),
    rect(14, 47, 8, 2, C.coatLight),
    rect(26, 47, 7, 2, C.coatLight),
    mirrored ? "" : "",
  ].join("");
}

function drawArm(direction, phase, isFront = true) {
  if (direction === "up") {
    return [
      outline("M10 30l5 2-2 13-4 1z"),
      outline("M34 30l-5 2 2 13 4 1z"),
      rect(11, 32, 4, 11, C.coatLight),
      rect(33, 32, 3, 11, C.coatLight),
      rect(9, 43, 5, 4, C.skinShadow),
      rect(33, 43, 5, 4, C.skinShadow),
    ].join("");
  }

  if (direction === "down") {
    const leftSwing = phase === 1 ? 1 : phase === 2 ? -1 : 0;
    const rightSwing = phase === 1 ? -1 : phase === 2 ? 1 : 0;
    return [
      outline(`M10 ${30 - leftSwing}l5 2v13l-4 1z`),
      outline(`M34 ${30 - rightSwing}l-5 2v13l4 1z`),
      rect(11, 32 - leftSwing, 4, 11, C.coatLight),
      rect(33, 32 - rightSwing, 3, 11, C.coatLight),
      rect(9, 43 - leftSwing, 5, 4, C.skinShadow),
      rect(33, 43 - rightSwing, 5, 4, C.skinShadow),
    ].join("");
  }

  const pose = phase === 1 ? 1 : phase === 2 ? -1 : 0;
  return [
    outline(`M11 ${31 + pose}l5 2v11l-4 2z`),
    outline(`M32 ${31 - pose}l-5 2v11l4 2z`),
    rect(12, 33 + pose, 4, 10, C.coatLight),
    rect(31, 33 - pose, 4, 10, C.coatLight),
    rect(10, 43 + pose, 5, 4, C.skinShadow),
    rect(31, 43 - pose, 5, 4, C.skinShadow),
  ].join("");
}

function drawScarf(direction) {
  if (direction === "up") {
    return [
      outline("M14 22h20v7H14z"),
      rect(16, 23, 16, 5, C.scarf),
      rect(16, 27, 7, 9, C.scarfShadow),
      rect(18, 28, 5, 7, C.scarf),
      rect(18, 33, 5, 2, C.scarfShadow),
    ].join("");
  }

  return [
    outline("M14 22h20v7H14z"),
    rect(16, 23, 16, 5, C.scarf),
    rect(18, 27, 5, 12, C.scarf),
    rect(22, 27, 4, 9, C.scarfShadow),
    rect(18, 36, 5, 3, C.scarfShadow),
    rect(17, 25, 14, 1, "#f1e7cc"),
  ].join("");
}

function drawHead(direction, expression = "calm") {
  if (direction === "up") {
    return [
      outline("M14 8h20l4 5v12l-4 8H14l-4-8V13z"),
      rect(16, 9, 16, 18, C.hair),
      rect(18, 10, 12, 3, C.hairLight),
      rect(15, 13, 3, 12, C.hairDark),
      rect(31, 13, 3, 12, C.hairDark),
      rect(20, 24, 8, 4, C.skinShadow),
      rect(22, 18, 5, 2, C.hairDark),
    ].join("");
  }

  if (direction === "left" || direction === "right") {
    const side = direction === "left"
      ? [
          outline("M15 8h20l4 5v13l-7 7H16l-5-7V12z"),
          rect(17, 9, 17, 18, C.hair),
          rect(19, 10, 12, 3, C.hairLight),
          rect(15, 12, 4, 11, C.hairDark),
          rect(16, 18, 12, 9, C.skin),
          rect(14, 20, 5, 6, C.skinLight),
          rect(17, 18, 3, 3, C.skinShadow),
          rect(16, 23, 1, 2, C.skinShadow),
          rect(18, 17, 1, 4, C.hairDark),
          rect(21, 26, 6, 2, C.skinShadow),
          rect(20, 19, 2, 2, C.eye),
          rect(24, 18, 3, 1, C.hairDark),
        ].join("")
      : [
          outline("M13 8h20l4 5v13l-5 7H20l-7-7V12z"),
          rect(14, 9, 17, 18, C.hair),
          rect(17, 10, 12, 3, C.hairLight),
          rect(29, 12, 4, 11, C.hairDark),
          rect(20, 18, 12, 9, C.skin),
          rect(29, 20, 5, 6, C.skinLight),
          rect(28, 18, 3, 3, C.skinShadow),
          rect(31, 23, 1, 2, C.skinShadow),
          rect(29, 17, 1, 4, C.hairDark),
          rect(21, 26, 7, 2, C.skinShadow),
          rect(27, 19, 2, 2, C.eye),
          rect(21, 18, 3, 1, C.hairDark),
        ].join("");
    return side;
  }

  const mouth =
    expression === "sad"
      ? rect(23, 25, 4, 1, C.blush)
      : expression === "smile"
        ? rect(23, 24, 5, 1, C.blush)
        : rect(24, 24, 3, 1, C.blush);

  return [
    outline("M14 8h20l4 5v12l-4 8H14l-4-8V13z"),
    rect(16, 9, 16, 18, C.hair),
    rect(18, 10, 12, 3, C.hairLight),
    rect(15, 12, 3, 12, C.hairDark),
    rect(31, 12, 3, 12, C.hairDark),
    rect(17, 14, 14, 12, C.skin),
    rect(17, 17, 3, 7, C.skinShadow),
    rect(19, 14, 10, 3, C.hairDark),
    rect(18, 15, 3, 4, C.hair),
    rect(28, 14, 3, 5, C.hair),
    rect(20, 19, 2, 2, C.eye),
    rect(27, 19, 2, 2, C.eye),
    rect(20, 20, 1, 1, "#d8e0d6"),
    rect(27, 20, 1, 1, "#d8e0d6"),
    rect(21, 23, 1, 1, C.skinShadow),
    rect(24, 23, 1, 1, C.skinShadow),
    mouth,
    rect(20, 21, 2, 1, C.skinLight),
    rect(27, 21, 2, 1, C.skinLight),
  ].join("");
}

function drawCharacter(direction, frameIndex) {
  if (direction === "right") {
    return `<g transform="translate(48 0) scale(-1 1)">${drawCharacter("left", frameIndex)}</g>`;
  }

  const phase = frameIndex;
  let group;
  if (direction === "down" || direction === "up") {
    group = [
      drawSuitcase(37, 40, phase),
      drawLegs(direction, phase),
      drawBody(direction, phase),
      drawArm(direction, phase, true),
      drawScarf(direction),
      drawHead(direction),
    ].join("");
  } else {
    group = [
      drawSuitcase(direction === "left" ? 1 : 36, 40, phase),
      drawLegs(direction, phase),
      drawBody(direction, phase),
      drawArm(direction, phase, true),
      drawScarf(direction),
      drawHead(direction),
    ].join("");
  }

  return group;
}

function spriteSVG(direction, frameIndex) {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 64" width="48" height="64" shape-rendering="crispEdges">',
    drawCharacter(direction, frameIndex),
    "</svg>",
  ].join("\n");
}

function turnaroundSVG() {
  const scale = 2.5;
  const cellW = 48 * scale;
  const cellH = 64 * scale;
  const left = 170;
  const top = 184;
  const colGap = 22;
  const rowGap = 20;
  const width = 1120;
  const height = 940;
  const directionLabels = {
    down: ["FRONT", "向下"],
    left: ["LEFT", "向左"],
    right: ["RIGHT", "向右"],
    up: ["BACK", "向上"],
  };
  const frameLabels = ["待机", "行走 A", "行走 B"];

  const cells = [];
  DIRECTIONS.forEach((direction, row) => {
    const y = top + row * (cellH + rowGap);
    cells.push(`<text x="72" y="${y + cellH / 2 - 2}" class="direction">${directionLabels[direction][0]}<tspan x="72" dy="20" class="direction-cn">${directionLabels[direction][1]}</tspan></text>`);
    FRAMES.forEach((frame, column) => {
      const x = left + column * (cellW + colGap);
      cells.push(`<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="4" fill="${C.paperLight}" stroke="${C.ink}" stroke-opacity=".36"/>`);
      cells.push(`<g transform="translate(${x} ${y}) scale(${scale})">${drawCharacter(direction, column)}</g>`);
      if (row === 0) {
        cells.push(`<text x="${x + cellW / 2}" y="${top - 26}" text-anchor="middle" class="caption">${frameLabels[column]}</text>`);
      }
    });
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" shape-rendering="crispEdges">
  <defs>
    <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse">
      <path d="M16 0H0v16" fill="none" stroke="${C.ink}" stroke-opacity=".065"/>
    </pattern>
    <filter id="paper">
      <feTurbulence type="fractalNoise" baseFrequency=".64" numOctaves="3" seed="19" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0" result="mono"/>
      <feBlend in="SourceGraphic" in2="mono" mode="soft-light"/>
    </filter>
  </defs>
  <style>
    .title { font: 600 38px Georgia, serif; fill: ${C.ink}; letter-spacing: 4px; }
    .kicker { font: 600 10px Georgia, serif; fill: ${C.ink}; opacity: .62; letter-spacing: 4px; }
    .direction { font: 600 15px Georgia, serif; fill: ${C.ink}; letter-spacing: 2px; }
    .direction-cn { font: 500 12px "Songti SC", serif; letter-spacing: 3px; }
    .caption { font: 600 10px Georgia, serif; fill: ${C.ink}; opacity: .62; letter-spacing: 2px; }
    .note { font: 12px Georgia, serif; fill: ${C.ink}; opacity: .7; }
  </style>
  <rect width="${width}" height="${height}" fill="${C.paper}" filter="url(#paper)"/>
  <rect width="${width}" height="${height}" fill="url(#grid)"/>
  <rect x="24" y="24" width="${width - 48}" height="${height - 48}" fill="none" stroke="${C.ink}" stroke-opacity=".32"/>
  <text x="55" y="67" class="kicker">CHARACTER 01 · ADULT ANA</text>
  <text x="52" y="110" class="title">成人 Ana · 像素四视图</text>
  <text x="55" y="136" class="note">48 × 64 px  ·  每方向待机 + 两组行走帧  ·  深栗发 / 深棕大衣 / 米白围巾 / 旧皮箱</text>
  ${cells.join("\n  ")}
  <g transform="translate(694 188)">
    <text class="caption">DESIGN NOTES</text>
    <text x="0" y="36" class="note">成年 Ana · 二十多岁</text>
    <text x="0" y="61" class="note">深栗色头发 / 安静、善于观察</text>
    <text x="0" y="86" class="note">长款深棕羊毛大衣 / 米白围巾</text>
    <text x="0" y="111" class="note">深色裙子 / 朴素皮鞋 / 旧皮箱</text>
    <path d="M0 139h330" stroke="${C.ink}" stroke-opacity=".28"/>
    <text x="0" y="169" class="caption">FRAME LOGIC</text>
    <text x="0" y="195" class="note">IDLE → STEP A → IDLE → STEP B</text>
    <text x="0" y="220" class="note">移动时按方向与步态计时循环</text>
    <path d="M0 248h330" stroke="${C.ink}" stroke-opacity=".28"/>
    <text x="0" y="278" class="caption">IDENTITY ANCHORS</text>
    <text x="0" y="304" class="note">眼形略窄，神情克制；头发向后收束</text>
    <text x="0" y="329" class="note">围巾遮住颈部，皮箱保持低垂</text>
    <text x="0" y="354" class="note">四视图不改变体型与服装剪影</text>
  </g>
  <g transform="translate(62 900)">
    <text class="caption">PALETTE</text>
    ${[C.hair, C.hairLight, C.skin, C.coat, C.coatLight, C.scarf, C.leather, C.brass, C.eye].map((color, index) => `<rect x="${78 + index * 48}" y="-10" width="28" height="18" fill="${color}" stroke="${C.ink}" stroke-opacity=".45"/>`).join("")}
    <text x="${78 + 9 * 48 + 8}" y="4" class="note">原始限定色板</text>
  </g>
</svg>`;
}

function portrait(expression) {
  const eyeMap = {
    calm: [rect(19, 35, 3, 2, C.eye), rect(42, 35, 3, 2, C.eye)],
    sad: [rect(18, 36, 4, 1, C.eye), rect(42, 36, 4, 1, C.eye), rect(20, 40, 2, 1, C.skinShadow)],
    smile: [
      rect(18, 36, 4, 1, C.eye),
      rect(42, 36, 4, 1, C.eye),
      rect(19, 37, 2, 1, C.skinShadow),
      rect(43, 37, 2, 1, C.skinShadow),
    ],
    determined: [rect(18, 34, 5, 2, C.eye), rect(41, 34, 5, 2, C.eye), rect(18, 32, 6, 1, C.hairDark), rect(40, 32, 6, 1, C.hairDark)],
  };
  const mouthMap = {
    calm: rect(30, 49, 5, 1, C.blush),
    sad: pixelPath("M29 51h2v-1h5v1h1v1h-2v-1h-4v1h-2z", C.blush),
    smile: pixelPath("M28 49h2v2h6v-2h2v3h-2v1h-6v-1h-2z", C.blush),
    determined: rect(29, 49, 7, 1, C.blush),
  };
  const labels = { calm: "平静", sad: "忧伤", smile: "微笑", determined: "坚定" };
  return {
    label: labels[expression],
    svg: `<g>
      ${outline("M10 17h44l5 9v24l-7 14H16L8 50V26z")}
      ${rect(12, 18, 40, 39, C.hair)}
      ${rect(16, 20, 32, 9, C.hairLight)}
      ${rect(14, 29, 39, 27, C.skin)}
      ${rect(14, 35, 8, 14, C.skinShadow)}
      ${rect(33, 31, 18, 23, C.skinLight)}
      ${rect(18, 16, 9, 16, C.hair)}
      ${rect(39, 15, 9, 17, C.hair)}
      ${rect(22, 28, 4, 4, C.hairDark)}
      ${rect(40, 27, 4, 5, C.hairDark)}
      ${eyeMap[expression].join("")}
      ${rect(31, 43, 2, 2, C.skinShadow)}
      ${mouthMap[expression]}
      ${rect(11, 57, 42, 5, C.scarf)}
      ${rect(18, 58, 16, 3, "#eee1c2")}
    </g>`,
  };
}

function portraitsSVG() {
  const expressions = ["calm", "sad", "smile", "determined"];
  const width = 900;
  const height = 330;
  const portraitCells = expressions.map((expression, index) => {
    const item = portrait(expression);
    const x = 70 + index * 208;
    return `<g transform="translate(${x} 94) scale(1.9)">
      <rect x="-12" y="-12" width="88" height="88" rx="4" fill="${C.paperLight}" stroke="${C.ink}" stroke-opacity=".35"/>
      ${item.svg}
    </g>
    <text x="${x + 61}" y="294" text-anchor="middle" class="label">${item.label}</text>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" shape-rendering="crispEdges">
  <style>
    .title { font: 600 26px Georgia, serif; fill: ${C.ink}; letter-spacing: 3px; }
    .label { font: 600 15px Georgia, serif; fill: ${C.ink}; letter-spacing: 3px; }
  </style>
  <rect width="${width}" height="${height}" fill="${C.paper}"/>
  <rect x="24" y="24" width="${width - 48}" height="${height - 48}" fill="none" stroke="${C.ink}" stroke-opacity=".32"/>
  <text x="52" y="58" class="title">ANA · 四种表情</text>
  ${portraitCells.join("\n  ")}
</svg>`;
}

function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  DIRECTIONS.forEach((direction) => {
    FRAMES.forEach((frame, index) => {
      const file = path.join(OUTPUT_DIR, `ana-${direction}-${frame}.svg`);
      fs.writeFileSync(file, spriteSVG(direction, index), "utf8");
    });
  });

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "ana-turnaround.svg"),
    turnaroundSVG(),
    "utf8",
  );
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "ana-portraits.svg"),
    portraitsSVG(),
    "utf8",
  );

  const manifest = {
    logicalSize: { width: 48, height: 64 },
    directions: DIRECTIONS,
    frames: FRAMES,
    palette: C,
    files: DIRECTIONS.flatMap((direction) =>
      FRAMES.map((frame) => `ana-${direction}-${frame}.svg`),
    ),
  };
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "manifest.json"),
    JSON.stringify(manifest, null, 2),
    "utf8",
  );

  console.log(`Generated ${manifest.files.length + 2} Ana sprite assets.`);
}

main();
