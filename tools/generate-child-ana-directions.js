const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "assets", "characters");

function svg(content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 64" width="48" height="64" shape-rendering="crispEdges">${content}</svg>\n`;
}

const colors = {
  ink: "#211715",
  ivory: "#e7ddc3",
  ivoryShadow: "#b9ab8c",
  blue: "#48647a",
  blueLight: "#71879b",
  blueShadow: "#344b5c",
  hair: "#4b2c23",
  hairLight: "#6d4432",
  hairDark: "#34201b",
  skin: "#d2a584",
  skinShadow: "#aa735c",
  eye: "#243641",
  blush: "#a15f55",
};

function rect(x, y, width, height, fill) {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`;
}

function frontView() {
  return svg(
    [
      rect(15, 53, 8, 8, colors.ink),
      rect(28, 53, 8, 8, colors.ink),
      rect(17, 53, 5, 6, colors.ivory),
      rect(29, 53, 5, 6, colors.ivory),
      rect(14, 58, 10, 5, "#35221d"),
      rect(28, 58, 10, 5, "#35221d"),
      '<path d="M13 42h26l4 13H9z" fill="#211715"/>',
      rect(12, 43, 27, 10, colors.blue),
      rect(14, 44, 9, 8, colors.blueLight),
      rect(29, 44, 7, 8, colors.blueShadow),
      '<path d="M14 26h23l3 7-4 12H14l-4-12z" fill="#211715"/>',
      rect(16, 28, 20, 16, colors.ivory),
      rect(17, 29, 6, 13, colors.ivoryShadow),
      rect(29, 29, 5, 13, colors.ivory),
      '<path d="M18 25h5l1 8-5 2zM29 25h5l-2 9-5-2z" fill="#48647a"/>',
      rect(22, 32, 9, 13, colors.blue),
      rect(23, 33, 3, 11, colors.blueLight),
      rect(28, 34, 2, 10, colors.blueShadow),
      rect(12, 47, 28, 3, colors.ink),
      '<path d="M10 28h8v12h-8zM34 28h8v12h-8z" fill="#211715"/>',
      rect(12, 29, 5, 10, colors.ivory),
      rect(35, 29, 5, 10, colors.ivory),
      rect(10, 39, 7, 5, colors.skinShadow),
      rect(35, 39, 7, 5, colors.skinShadow),
      '<path d="M12 7h25l5 7v14l-7 8H16l-8-8V14z" fill="#211715"/>',
      rect(14, 8, 22, 20, colors.hair),
      rect(17, 9, 16, 4, colors.hairLight),
      rect(13, 13, 4, 13, colors.hairDark),
      rect(34, 13, 4, 13, colors.hairDark),
      rect(17, 15, 17, 12, colors.skin),
      rect(17, 18, 4, 8, colors.skinShadow),
      rect(29, 15, 5, 10, colors.skin),
      rect(18, 14, 9, 3, colors.hairDark),
      rect(29, 14, 6, 4, colors.hair),
      rect(20, 19, 2, 3, colors.eye),
      rect(29, 19, 2, 3, colors.eye),
      rect(20, 19, 1, 1, "#eef2e8"),
      rect(29, 19, 1, 1, "#eef2e8"),
      rect(17, 23, 3, 1, colors.blush),
      rect(31, 23, 2, 1, colors.blush),
      rect(24, 24, 3, 1, colors.blush),
      rect(17, 25, 18, 2, colors.ink),
    ].join(""),
  );
}

function backView() {
  return svg(
    [
      rect(15, 53, 8, 8, colors.ink),
      rect(28, 53, 8, 8, colors.ink),
      rect(17, 53, 5, 6, colors.ivory),
      rect(29, 53, 5, 6, colors.ivory),
      rect(14, 58, 10, 5, "#35221d"),
      rect(28, 58, 10, 5, "#35221d"),
      '<path d="M13 42h26l4 13H9z" fill="#211715"/>',
      rect(12, 43, 27, 10, colors.blue),
      rect(14, 44, 9, 8, colors.blueLight),
      rect(29, 44, 7, 8, colors.blueShadow),
      '<path d="M14 26h23l3 7-4 12H14l-4-12z" fill="#211715"/>',
      rect(16, 28, 20, 16, colors.ivoryShadow),
      rect(17, 29, 16, 13, colors.ivory),
      rect(20, 31, 11, 12, colors.blue),
      rect(24, 28, 3, 4, colors.blueLight),
      rect(12, 47, 28, 3, colors.ink),
      '<path d="M10 28h8v12h-8zM34 28h8v12h-8z" fill="#211715"/>',
      rect(12, 29, 5, 10, colors.ivoryShadow),
      rect(35, 29, 5, 10, colors.ivoryShadow),
      rect(10, 39, 7, 5, colors.skinShadow),
      rect(35, 39, 7, 5, colors.skinShadow),
      '<path d="M12 6h25l5 7v15l-7 8H16l-8-8V13z" fill="#211715"/>',
      rect(14, 8, 22, 21, colors.hair),
      rect(17, 9, 16, 5, colors.hairLight),
      rect(13, 14, 5, 13, colors.hairDark),
      rect(34, 14, 5, 13, colors.hairDark),
      rect(18, 21, 6, 8, colors.hairDark),
      rect(29, 21, 5, 8, colors.hairDark),
      rect(21, 27, 10, 2, colors.hairLight),
      rect(23, 30, 7, 1, colors.hairDark),
    ].join(""),
  );
}

function sideView() {
  return svg(
    [
      rect(13, 53, 8, 8, colors.ink),
      rect(27, 54, 8, 7, colors.ink),
      rect(15, 53, 5, 6, colors.ivory),
      rect(29, 54, 4, 5, colors.ivory),
      rect(11, 58, 11, 5, "#35221d"),
      rect(27, 59, 11, 4, "#35221d"),
      '<path d="M12 42h24l4 13H8z" fill="#211715"/>',
      rect(11, 43, 25, 10, colors.blue),
      rect(13, 44, 8, 8, colors.blueLight),
      rect(25, 44, 8, 8, colors.blueShadow),
      '<path d="M14 26h20l5 7-5 12H13l-6-12z" fill="#211715"/>',
      rect(16, 28, 17, 16, colors.ivory),
      rect(18, 29, 11, 13, colors.ivoryShadow),
      rect(17, 32, 8, 12, colors.blue),
      rect(18, 34, 3, 9, colors.blueLight),
      rect(12, 47, 26, 3, colors.ink),
      '<path d="M12 27h7v13h-7z" fill="#211715"/>',
      rect(14, 28, 4, 11, colors.ivory),
      rect(9, 38, 8, 5, colors.skinShadow),
      '<path d="M14 8h20l7 7v14l-8 8H18l-7-8V15z" fill="#211715"/>',
      rect(25, 11, 8, 19, colors.hairDark),
      rect(29, 13, 5, 15, colors.hair),
      rect(15, 9, 18, 20, colors.hair),
      rect(18, 10, 13, 4, colors.hairLight),
      rect(13, 14, 5, 12, colors.hairDark),
      rect(16, 15, 14, 12, colors.skin),
      rect(17, 18, 5, 7, colors.skinShadow),
      rect(27, 17, 4, 8, colors.skin),
      rect(19, 19, 2, 3, colors.eye),
      rect(19, 19, 1, 1, "#eef2e8"),
      rect(15, 23, 3, 1, colors.blush),
      rect(19, 24, 3, 1, colors.blush),
      rect(16, 25, 15, 2, colors.ink),
    ].join(""),
  );
}

const left = sideView();
const right = left.replace(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 64" width="48" height="64" shape-rendering="crispEdges">',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 64" width="48" height="64" shape-rendering="crispEdges"><g transform="translate(48 0) scale(-1 1)">',
).replace("</svg>", "</g></svg>");

fs.writeFileSync(
  path.join(output, "ana-child-down-idle.svg"),
  frontView(),
  "utf8",
);
fs.writeFileSync(
  path.join(output, "ana-child-up-idle.svg"),
  backView(),
  "utf8",
);
fs.writeFileSync(
  path.join(output, "ana-child-left-idle.svg"),
  left,
  "utf8",
);
fs.writeFileSync(
  path.join(output, "ana-child-right-idle.svg"),
  right,
  "utf8",
);

console.log("Generated childhood Ana four-direction sprites.");
