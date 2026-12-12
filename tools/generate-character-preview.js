const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT_DIR = path.join(ROOT, "design", "characters");

const C = {
  ink: "#211715",
  inkSoft: "#35221d",
  paper: "#cfbf9a",
  paperLight: "#e5d8b9",
  paperShadow: "#aa9975",
  hairDark: "#34201b",
  hair: "#4b2c23",
  hairLight: "#6d4432",
  skin: "#d2a584",
  skinLight: "#e0b89a",
  skinShadow: "#aa735c",
  eye: "#243641",
  blush: "#a15f55",
  scarf: "#ded1b2",

  anaBlue: "#48647a",
  anaBlueLight: "#71879b",
  anaBlueShadow: "#344b5c",
  ivory: "#e7ddc3",
  ivoryShadow: "#b9ab8c",

  ivóHair: "#513224",
  ivóShirt: "#8c7453",
  ivóShirtLight: "#aa916d",
  ivóShirtShadow: "#6c563d",
  ivóPants: "#4a4034",
  iron: "#302e2c",
  ironLight: "#6f675c",
  gold: "#c49437",

  mateoHair: "#382a24",
  mateoVest: "#3c3731",
  mateoVestLight: "#5a5249",
  mateoShirt: "#9ca6a4",
  mateoShirtLight: "#c0c6bd",
  mateoPants: "#35362f",
  satchel: "#704b32",
  paperInk: "#4d3627",

  leoHair: "#352824",
  leoHairLight: "#574038",
  leoDress: "#403a4b",
  leoDressLight: "#62566b",
  leoDressShadow: "#2b2832",
  leoBlouse: "#9e9279",
  leoBlouseLight: "#c1b89f",
  leoLeather: "#2b211d",
  leoLeatherLight: "#564238",
  bunion: "#9c6659",
};

function rect(x, y, width, height, fill) {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`;
}

function pathShape(d, fill) {
  return `<path d="${d}" fill="${fill}"/>`;
}

function group(transform, parts) {
  return `<g transform="${transform}">${Array.isArray(parts) ? parts.join("") : parts}</g>`;
}

function pixelText(x, y, text, size, options = {}) {
  const {
    fill = C.paperInk,
    anchor = "start",
    weight = 600,
    spacing = 0,
    family = "Georgia, serif",
  } = options;
  return `<text x="${x}" y="${y}" fill="${fill}" text-anchor="${anchor}" font-family='${family}' font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}">${text}</text>`;
}

function drawChildAna() {
  return [
    // Shoes and pale stockings.
    pathShape("M15 53h8v8h-8zM28 53h8v8h-8z", C.ink),
    rect(17, 53, 5, 6, C.ivory),
    rect(29, 53, 5, 6, C.ivory),
    rect(14, 58, 10, 5, C.inkSoft),
    rect(28, 58, 10, 5, C.inkSoft),
    rect(15, 59, 5, 2, "#171211"),
    rect(32, 59, 5, 2, "#171211"),

    // Blue pinafore skirt and ivory blouse.
    pathShape("M13 42h26l4 13H9z", C.ink),
    rect(12, 43, 27, 10, C.anaBlue),
    rect(14, 44, 9, 8, C.anaBlueLight),
    rect(29, 44, 7, 8, C.anaBlueShadow),
    rect(21, 44, 9, 8, C.anaBlue),
    pathShape("M14 26h23l3 7-4 12H14l-4-12z", C.ink),
    rect(16, 28, 20, 16, C.ivory),
    rect(17, 29, 6, 13, C.ivoryShadow),
    rect(29, 29, 5, 13, C.ivory),
    pathShape("M18 25h5l1 8-5 2zM29 25h5l-2 9-5-2z", C.anaBlue),
    rect(22, 32, 9, 13, C.anaBlue),
    rect(23, 33, 3, 11, C.anaBlueLight),
    rect(28, 34, 2, 10, C.anaBlueShadow),
    rect(12, 47, 28, 3, C.ink),

    // Short puffed sleeves and hands.
    pathShape("M10 28h8v12h-8zM34 28h8v12h-8z", C.ink),
    rect(12, 29, 5, 10, C.ivory),
    rect(35, 29, 5, 10, C.ivory),
    rect(10, 39, 7, 5, C.skinShadow),
    rect(35, 39, 7, 5, C.skinShadow),

    // Face and recognizable chestnut bob.
    pathShape("M13 8h24l4 6v14l-6 7H16l-7-7V14z", C.ink),
    rect(15, 9, 21, 19, C.hair),
    rect(17, 10, 17, 4, C.hairLight),
    rect(14, 13, 4, 12, C.hairDark),
    rect(33, 13, 4, 12, C.hairDark),
    rect(17, 15, 17, 12, C.skin),
    rect(17, 18, 4, 8, C.skinShadow),
    rect(28, 15, 6, 10, C.skinLight),
    rect(18, 14, 10, 3, C.hairDark),
    rect(28, 14, 7, 5, C.hair),
    rect(20, 20, 2, 2, C.eye),
    rect(28, 20, 2, 2, C.eye),
    rect(20, 21, 1, 1, "#dce3d9"),
    rect(28, 21, 1, 1, "#dce3d9"),
    rect(24, 24, 3, 1, C.blush),
    rect(17, 25, 18, 2, C.ink),
  ].join("");
}

function drawIvo() {
  return [
    // Thin legs, shabby trousers and worn shoes.
    pathShape("M17 49h6v10h-6zM27 49h6v10h-6z", C.ink),
    rect(18, 50, 4, 8, C.ivóPants),
    rect(28, 50, 4, 8, C.ivóPants),
    rect(16, 58, 8, 4, C.inkSoft),
    rect(27, 58, 9, 4, C.inkSoft),
    rect(17, 59, 4, 1, "#5b4a3b"),
    rect(31, 59, 3, 1, "#5b4a3b"),

    // Patched shirt and suspenders.
    pathShape("M14 27h20l4 7-2 18H12l-2-18z", C.ink),
    rect(15, 29, 18, 20, C.ivóShirt),
    rect(16, 30, 5, 17, C.ivóShirtShadow),
    rect(29, 30, 4, 16, C.ivóShirtLight),
    rect(20, 30, 2, 18, C.ivóShirtShadow),
    rect(17, 40, 6, 5, "#766043"),
    rect(18, 41, 4, 1, "#a38760"),
    rect(15, 29, 2, 19, C.ivóPants),
    rect(31, 29, 2, 18, C.ivóPants),
    rect(11, 46, 27, 3, C.ink),

    // Arms, one hand steadying the key.
    pathShape("M10 30h7l-1 13-6 1zM34 30h6l2 13-6 1z", C.ink),
    rect(12, 31, 4, 11, C.ivóShirt),
    rect(35, 31, 3, 11, C.ivóShirt),
    rect(10, 41, 6, 5, C.skinShadow),
    rect(35, 41, 6, 5, C.skinShadow),

    // Oversized iron key hanging from a cord.
    rect(27, 27, 1, 9, C.leoLeather),
    rect(35, 27, 1, 12, C.leoLeather),
    pathShape("M35 34h7v9h-7z", C.ink),
    rect(36, 35, 3, 3, C.ironLight),
    rect(37, 37, 1, 5, C.iron),
    rect(38, 40, 4, 2, C.iron),
    rect(40, 41, 2, 1, C.gold),
    rect(37, 35, 1, 1, C.gold),

    // Messy hair, thin face, blue eyes with a subtle asymmetry.
    pathShape("M14 8h21l4 6v14l-6 8H16l-6-7V14z", C.ink),
    rect(16, 9, 18, 16, C.ivóHair),
    rect(18, 9, 10, 3, "#6b4632"),
    rect(15, 13, 4, 10, C.hairDark),
    rect(32, 12, 4, 10, C.hairDark),
    rect(18, 15, 14, 11, C.skin),
    rect(18, 17, 3, 7, C.skinShadow),
    rect(17, 14, 7, 3, C.ivóHair),
    rect(23, 13, 5, 2, C.ivóHair),
    rect(21, 20, 2, 2, C.eye),
    rect(28, 21, 2, 2, "#315d7e"),
    rect(21, 21, 1, 1, "#d4dfdb"),
    rect(28, 22, 1, 1, "#d4dfdb"),
    rect(24, 25, 4, 1, C.blush),
    rect(17, 26, 16, 2, C.ink),
  ].join("");
}

function drawMateo() {
  return [
    // Tidy trousers, socks and shoes.
    pathShape("M16 50h7v10h-7zM27 50h7v10h-7z", C.ink),
    rect(17, 51, 5, 8, C.mateoPants),
    rect(28, 51, 5, 8, C.mateoPants),
    rect(15, 58, 9, 4, C.inkSoft),
    rect(28, 58, 9, 4, C.inkSoft),
    rect(17, 53, 4, 5, C.ivory),
    rect(28, 53, 4, 5, C.ivory),

    // Neat waistcoat and pale collared shirt.
    pathShape("M14 26h21l3 7-2 20H12l-1-20z", C.ink),
    rect(15, 28, 19, 20, C.mateoVest),
    rect(17, 29, 5, 17, C.mateoVestLight),
    rect(29, 29, 3, 17, C.mateoVest),
    rect(19, 28, 10, 7, C.mateoShirt),
    rect(21, 27, 5, 5, C.mateoShirtLight),
    pathShape("M20 30h2l2 4-3 2-2-2zM27 30h2l-1 4-3-1z", C.ivory),
    rect(15, 46, 28, 3, C.ink),

    // Satchel strap and notebook.
    pathShape("M34 27l4 4-14 18-5-1z", C.satchel),
    pathShape("M35 20l8 1-1 11-8-1z", C.ivoryShadow),
    rect(37, 21, 4, 9, C.ivory),
    rect(37, 22, 3, 1, C.ink),
    rect(37, 25, 3, 1, C.ink),
    rect(37, 28, 2, 1, C.ink),

    // Arms.
    pathShape("M10 28h7l-1 13-6 1zM35 29h6l2 13-7 1z", C.ink),
    rect(12, 29, 4, 11, C.mateoVest),
    rect(36, 30, 3, 11, C.mateoVest),
    rect(10, 40, 6, 5, C.skinShadow),
    rect(36, 41, 6, 5, C.skinShadow),

    // Combed dark hair and focused expression.
    pathShape("M14 8h22l3 6v14l-6 8H16l-6-7V14z", C.ink),
    rect(16, 9, 19, 17, C.mateoHair),
    rect(18, 9, 15, 3, "#544039"),
    rect(15, 13, 3, 9, C.hairDark),
    rect(34, 12, 3, 10, C.hairDark),
    rect(17, 15, 17, 12, C.skin),
    rect(17, 18, 3, 7, C.skinShadow),
    rect(18, 14, 11, 2, C.mateoHair),
    rect(20, 20, 2, 2, C.eye),
    rect(28, 20, 2, 2, C.eye),
    rect(20, 21, 1, 1, "#d4dfdb"),
    rect(28, 21, 1, 1, "#d4dfdb"),
    rect(24, 24, 4, 1, C.blush),
    rect(17, 26, 18, 2, C.ink),
  ].join("");
}

function drawLeocadia() {
  return [
    // Heavy feet with broad outer bunions.
    pathShape("M11 70h18v8H9v-5zM36 70h18l2 4v4H34z", C.ink),
    rect(12, 70, 16, 5, C.leoLeather),
    rect(37, 70, 16, 5, C.leoLeather),
    rect(9, 73, 5, 4, C.leoLeather),
    rect(50, 73, 6, 4, C.leoLeather),
    rect(9, 72, 4, 3, C.bunion),
    rect(51, 72, 4, 3, C.bunion),
    rect(13, 70, 7, 2, C.leoLeatherLight),
    rect(39, 70, 7, 2, C.leoLeatherLight),

    // Long, imposing skirt.
    pathShape("M13 45h38l9 30H4z", C.ink),
    rect(14, 46, 37, 27, C.leoDress),
    rect(17, 47, 8, 25, C.leoDressLight),
    rect(43, 47, 6, 26, C.leoDressShadow),
    rect(29, 48, 7, 25, C.leoDress),
    rect(27, 50, 2, 23, "#51495d"),

    // Broad upper body and severe cardigan.
    pathShape("M11 26h42l6 10-4 17H10l-5-17z", C.ink),
    rect(13, 28, 39, 21, C.leoDress),
    rect(14, 29, 8, 19, C.leoDressLight),
    rect(43, 29, 7, 19, C.leoDressShadow),
    rect(23, 28, 20, 9, C.leoBlouse),
    rect(31, 28, 5, 6, C.leoBlouseLight),
    pathShape("M29 28h5l3 4-5 5-4-5z", C.ivory),
    rect(12, 45, 43, 3, C.ink),

    // Rigid arms and hands.
    pathShape("M8 30h7l-1 18-7 1zM50 30h7l3 18-8 1z", C.ink),
    rect(10, 31, 4, 16, C.leoDress),
    rect(52, 31, 4, 16, C.leoDress),
    rect(8, 47, 7, 5, C.skinShadow),
    rect(50, 47, 7, 5, C.skinShadow),

    // Stern face and tight practical bun.
    rect(36, 3, 9, 8, C.ink),
    rect(37, 4, 7, 7, C.leoHair),
    rect(39, 5, 4, 2, C.leoHairLight),
    pathShape("M19 8h27l5 7v14l-8 9H22l-7-9V14z", C.ink),
    rect(21, 9, 24, 19, C.leoHair),
    rect(24, 10, 17, 4, C.leoHairLight),
    rect(19, 13, 4, 12, C.leoHair),
    rect(42, 12, 4, 12, C.leoHair),
    rect(22, 16, 20, 13, C.skin),
    rect(22, 19, 4, 8, C.skinShadow),
    rect(37, 16, 5, 10, C.skinLight),
    rect(24, 18, 3, 2, C.eye),
    rect(35, 18, 3, 2, C.eye),
    rect(24, 15, 6, 1, C.hairDark),
    rect(33, 15, 6, 1, C.hairDark),
    rect(29, 23, 5, 1, C.blush),
    rect(21, 27, 22, 2, C.ink),
  ].join("");
}

function spriteSVG(content, width, height) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" shape-rendering="crispEdges">${content}</svg>\n`;
}

function card(index, x, data) {
  const top = 178;
  const width = 355;
  const height = 780;
  const artTop = top + 36;
  const artHeight = 430;
  const scale = data.large ? 3.85 : 4.75;
  const spriteWidth = data.spriteWidth * scale;
  const spriteHeight = data.spriteHeight * scale;
  const spriteX = x + (width - spriteWidth) / 2;
  const spriteY = artTop + (artHeight - spriteHeight) / 2 + 12;
  const insetTop = top + 568;
  return `<g>
    ${rect(x, top, width, height, data.panel)}
    <rect x="${x}" y="${top}" width="${width}" height="${height}" fill="none" stroke="${C.paperInk}" stroke-opacity=".42"/>
    <rect x="${x + 10}" y="${top + 10}" width="${width - 20}" height="${height - 20}" fill="none" stroke="${data.accent}" stroke-opacity=".48"/>
    <rect x="${x + 28}" y="${artTop}" width="${width - 56}" height="${artHeight}" fill="${data.artBg}" stroke="${C.ink}" stroke-opacity=".35"/>
    <path d="M${x + 28} ${artTop + artHeight * 0.67}H${x + width - 28}" stroke="${data.accent}" stroke-opacity=".25"/>
    <circle cx="${x + width - 76}" cy="${artTop + 76}" r="34" fill="${data.accent}" opacity=".18"/>
    <g opacity=".14">
      ${Array.from({ length: 12 }, (_, row) => Array.from({ length: 10 }, (_, col) => rect(x + 38 + col * 28, artTop + 22 + row * 32, 2, 2, data.accent)).join("")).join("")}
    </g>
    <g transform="translate(${spriteX} ${spriteY}) scale(${scale})">${data.sprite}</g>
    ${pixelText(x + 29, top + 54, `0${index + 1}`, 11, { fill: data.accent, weight: 700, spacing: 2 })}
    ${pixelText(x + width - 29, top + 54, data.en, 10, { fill: C.paperInk, anchor: "end", spacing: 2 })}
    ${pixelText(x + 29, top + 506, data.name, 30, { fill: C.paperInk, weight: 500, spacing: 3, family: '"Songti SC", serif' })}
    ${pixelText(x + 29, top + 535, data.role, 12, { fill: C.paperInk, weight: 500, spacing: 1, family: '"Songti SC", serif' })}
    <path d="M${x + 29} ${insetTop}H${x + width - 29}" stroke="${C.paperInk}" stroke-opacity=".28"/>
    ${pixelText(x + 29, insetTop + 20, data.detailTitle, 9, { fill: C.paperInk, spacing: 2 })}
    ${data.detailSvg(x + 29, insetTop + 30)}
    <path d="M${x + 29} ${top + 670}H${x + width - 29}" stroke="${C.paperInk}" stroke-opacity=".2"/>
    ${pixelText(x + 29, top + 706, data.note, 10.5, { fill: C.paperInk, weight: 500, spacing: .3, family: '"Songti SC", serif' })}
    <g>${data.palette.map((color, i) => rect(x + 29 + i * 31, top + 738, 22, 14, color)).join("")}</g>
  </g>`;
}

function anaDetail(x, y) {
  return [
    // Adult identity anchor.
    group(`translate(${x} ${y}) scale(.9)`, [
      rect(0, 0, 62, 72, "#cabd9d"),
      pathShape("M13 15h31l4 8v17l-7 9H19l-8-9V23z", C.ink),
      rect(15, 16, 28, 25, C.hair),
      rect(18, 20, 23, 16, C.skin),
      rect(21, 27, 3, 2, C.eye),
      rect(34, 27, 3, 2, C.eye),
      rect(22, 44, 26, 6, C.scarf),
      rect(13, 49, 45, 23, C.ink),
      rect(16, 51, 39, 21, "#3b2a24"),
      pixelText(31, 72, "成年", 6, { fill: C.paperInk, anchor: "middle", family: '"Songti SC", serif' }),
    ].join("")),
    `<path d="M${x + 60} ${y + 35}H${x + 82}" stroke="${C.ink}" stroke-opacity=".35" stroke-dasharray="3 3"/>`,
    // Child face identity anchor.
    group(`translate(${x + 88} ${y}) scale(.9)`, [
      rect(0, 0, 62, 72, "#d6c7a6"),
      pathShape("M13 15h31l4 8v17l-7 9H19l-8-9V23z", C.ink),
      rect(15, 16, 28, 25, C.hair),
      rect(18, 20, 23, 16, C.skin),
      rect(21, 27, 3, 2, C.eye),
      rect(34, 27, 3, 2, C.eye),
      rect(17, 43, 34, 25, C.ink),
      rect(19, 44, 30, 22, C.anaBlue),
      pixelText(31, 72, "童年", 6, { fill: C.paperInk, anchor: "middle", family: '"Songti SC", serif' }),
    ].join("")),
    pixelText(x, y + 91, "保留相同的眼形与眼距", 10, { fill: C.paperInk, family: '"Songti SC", serif' }),
  ].join("");
}

function keyDetail(x, y) {
  return [
    rect(x, y, 70, 70, "#cabd9d"),
    rect(x + 31, y + 7, 15, 15, C.ink),
    rect(x + 34, y + 10, 9, 9, C.iron),
    rect(x + 37, y + 12, 3, 5, "#cabd9d"),
    rect(x + 35, y + 22, 7, 4, C.ink),
    rect(x + 37, y + 26, 4, 30, C.ink),
    rect(x + 38, y + 26, 2, 27, C.iron),
    rect(x + 39, y + 28, 1, 20, C.ironLight),
    rect(x + 41, y + 44, 11, 4, C.ink),
    rect(x + 42, y + 45, 9, 2, C.iron),
    rect(x + 49, y + 47, 3, 8, C.ink),
    rect(x + 50, y + 48, 1, 5, C.iron),
    rect(x + 42, y + 50, 6, 3, C.ink),
    rect(x + 38, y + 29, 1, 2, C.gold),
    pixelText(x + 87, y + 22, "旧铁钥匙", 13, { fill: C.paperInk, family: '"Songti SC", serif' }),
    pixelText(x + 87, y + 45, "低分辨率下仍保持轮廓", 10, { fill: C.paperInk, family: '"Songti SC", serif' }),
    pixelText(x + 87, y + 64, "后续可作为独立道具拾取", 9, { fill: C.paperInk, family: '"Songti SC", serif' }),
  ].join("");
}

function studyDetail(x, y) {
  return [
    rect(x, y, 70, 70, "#cabd9d"),
    pathShape(`M${x + 13} ${y + 15}h38v38H${x + 13}z`, C.ink),
    rect(x + 16, y + 18, 32, 32, C.ivory),
    rect(x + 22, y + 24, 20, 1, C.ink),
    rect(x + 22, y + 30, 17, 1, C.ink),
    rect(x + 22, y + 36, 21, 1, C.ink),
    pathShape(`M${x + 44} ${y + 21}l7 4-16 30-7-3z`, C.satchel),
    pixelText(x + 87, y + 22, "整洁的书本", 13, { fill: C.paperInk, family: '"Songti SC", serif' }),
    pixelText(x + 87, y + 45, "布料经修补，但穿戴整齐", 9.5, { fill: C.paperInk, family: '"Songti SC", serif' }),
    pixelText(x + 87, y + 64, "姿态比 Ivo 更端正", 9.5, { fill: C.paperInk, family: '"Songti SC", serif' }),
  ].join("");
}

function gaitDetail(x, y) {
  return [
    rect(x, y, 70, 70, "#cabd9d"),
    pathShape(`M${x + 8} ${y + 51}h19l7-4 3 8h18v7H${x + 37}l-6 3H${x + 8}z`, C.ink),
    rect(x + 10, y + 52, 16, 6, C.leoLeather),
    rect(x + 36, y + 54, 18, 5, C.leoLeather),
    rect(x + 8, y + 54, 4, 4, C.bunion),
    rect(x + 54, y + 54, 4, 4, C.bunion),
    pathShape(`M${x + 26} ${y + 42}l9 4-2 8-10-5z`, C.leoLeatherLight),
    pixelText(x + 87, y + 22, "沉重步态", 13, { fill: C.paperInk, family: '"Songti SC", serif' }),
    pixelText(x + 87, y + 45, "宽大的旧皮鞋与明显拇囊", 9.5, { fill: C.paperInk, family: '"Songti SC", serif' }),
    pixelText(x + 87, y + 64, "步伐缓慢，像拖着锁链", 9.5, { fill: C.paperInk, family: '"Songti SC", serif' }),
  ].join("");
}

function previewSVG() {
  const children = [
    {
      name: "Ana",
      en: "TEN · OBSERVANT",
      role: "十岁 / 安静、敏感、善于观察",
      note: "深栗发 · 蓝色罩裙 · 米白衬衣 · 无手提箱",
      sprite: drawChildAna(),
      spriteWidth: 48,
      spriteHeight: 64,
      panel: "#cdbd9b",
      artBg: "#bba983",
      accent: C.anaBlue,
      palette: [C.hair, C.hairLight, C.skin, C.anaBlue, C.anaBlueLight, C.ivory, C.ink],
      detailTitle: "IDENTITY MATCH",
      detailSvg: anaDetail,
    },
    {
      name: "Ivo",
      en: "TEN · STORYTELLER",
      role: "十岁 / 佃农之子 / 瘦削而神秘",
      note: "蓝眼睛 · 轻微斜视 · 修补衣裤 · 重要铁钥匙",
      sprite: drawIvo(),
      spriteWidth: 48,
      spriteHeight: 64,
      panel: "#c5b896",
      artBg: "#b2a37f",
      accent: C.gold,
      palette: [C.ivóHair, C.ivóShirt, C.ivóShirtShadow, C.ivóPants, C.iron, C.ironLight, C.gold],
      detailTitle: "KEY PROP",
      detailSvg: keyDetail,
    },
    {
      name: "Mateo",
      en: "TEN · DILIGENT",
      role: "十岁 / 最勤奋、最用功的学生",
      note: "整齐深发 · 朴素的背心 · 书本 · 修补过的书包",
      sprite: drawMateo(),
      spriteWidth: 48,
      spriteHeight: 64,
      panel: "#c8b998",
      artBg: "#b7a783",
      accent: C.mateoShirt,
      palette: [C.mateoHair, C.mateoVest, C.mateoShirt, C.mateoPants, C.satchel, C.ivory, C.eye],
      detailTitle: "STUDY MOTIF",
      detailSvg: studyDetail,
    },
    {
      name: "Leocadia",
      en: "TEACHER · STERN",
      role: "教师 / 高大而肥胖 / 性格粗暴",
      note: "深色长裙 · 高领衬衣 · 大拇囊 · 沉重的行走轮廓",
      sprite: drawLeocadia(),
      spriteWidth: 64,
      spriteHeight: 80,
      large: true,
      panel: "#c4b595",
      artBg: "#b0a080",
      accent: C.leoDressLight,
      palette: [C.leoHair, C.leoDress, C.leoDressLight, C.leoBlouse, C.leoLeather, C.bunion, C.ink],
      detailTitle: "SILHOUETTE &amp; GAIT",
      detailSvg: gaitDetail,
    },
  ];

  const cards = children.map((data, index) => card(index, 50 + index * 380, data)).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1040" width="1600" height="1040" shape-rendering="crispEdges">
    <defs>
      <pattern id="paperGrid" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M16 0H0v16" fill="none" stroke="${C.paperInk}" stroke-opacity=".045"/>
      </pattern>
      <pattern id="paperNoise" width="7" height="7" patternUnits="userSpaceOnUse">
        <rect width="7" height="7" fill="${C.paper}"/>
        <circle cx="1" cy="2" r=".55" fill="${C.paperShadow}" opacity=".3"/>
        <circle cx="5" cy="4" r=".45" fill="${C.ink}" opacity=".12"/>
        <circle cx="3" cy="6" r=".4" fill="${C.paperLight}" opacity=".2"/>
      </pattern>
      <style>
        text { font-kerning: none; }
      </style>
    </defs>
    <rect width="1600" height="1040" fill="url(#paperNoise)"/>
    <rect width="1600" height="1040" fill="url(#paperGrid)"/>
    <rect x="27" y="27" width="1546" height="986" fill="none" stroke="${C.paperInk}" stroke-opacity=".32"/>
    ${pixelText(58, 72, "EL ÁRBOL DE ORO · RPG PIXEL CHARACTER CONCEPT", 11, { fill: C.paperInk, spacing: 4 })}
    ${pixelText(56, 124, "角色概念预览", 42, { fill: C.paperInk, weight: 500, spacing: 6, family: '"Songti SC", serif' })}
    ${pixelText(58, 153, "统一逻辑角色比例  ·  硬边像素  ·  旧纸色板  ·  四人独立轮廓", 13, { fill: C.paperInk, weight: 500, family: '"Songti SC", serif' })}
    <path d="M56 161H1544" stroke="${C.paperInk}" stroke-opacity=".24"/>
    ${cards}
    ${pixelText(58, 1000, "IDENTITY STUDY", 10, { fill: C.paperInk, spacing: 2 })}
    ${pixelText(205, 1000, "四人保持统一像素密度；Ana 以成年版眼形和轮廓为身份锚点。", 11, { fill: C.paperInk, family: '"Songti SC", serif' })}
    ${pixelText(1542, 1000, "PREVIEW 01", 10, { fill: C.paperInk, anchor: "end", spacing: 2 })}
  </svg>`;
}

function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const sprites = [
    ["ana", drawChildAna(), 48, 64],
    ["ivo", drawIvo(), 48, 64],
    ["mateo", drawMateo(), 48, 64],
    ["leocadia", drawLeocadia(), 64, 80],
  ];

  for (const [name, content, width, height] of sprites) {
    fs.writeFileSync(
      path.join(OUTPUT_DIR, `${name}-front-idle.svg`),
      spriteSVG(content, width, height),
      "utf8",
    );
  }

  fs.writeFileSync(
    path.join(ROOT, "design", "character-preview.svg"),
    previewSVG(),
    "utf8",
  );
  console.log(`Generated ${sprites.length} character sprites and one preview board.`);
}

main();
