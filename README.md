# 黄金树 · RPG 像素互动 Demo

改编自 Ana María Matute 的短篇小说《El árbol de oro》，用于结课作业的开篇交互原型。
当前版本将人物与场景升级为 RPG 像素风。

![成年 Ana 像素四视图](docs/screenshots/ana-turnaround-design.png)

![像素角色移动](docs/screenshots/pixel-ana-gameplay.png)

## 在线游玩

仓库根目录即为可直接部署的静态网站。启用 GitHub Pages 时，将发布来源设为
`Deploy from a branch`，分支选择 `main`，目录选择 `/ (root)`。

也可以下载仓库后直接双击 `index.html`。

## 如何游玩

直接双击 `index.html` 即可开始。建议使用最新版 Edge、Chrome 或 Firefox，并佩戴耳机。

如果浏览器限制本地文件中的音频，可以在当前文件夹打开终端并运行：

```powershell
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 操作

- 点击墓碑：开始 Ana 的开篇独白。
- 方向键或 WASD：控制 Ana 在墓园中移动。
- 点击地面：自动寻路走到目标位置。
- 靠近墓碑或树叶后互动：触发独白或拾取。
- 点击对话框、按空格或 Enter：继续对话。
- 点击发光的金色树叶：收入右侧物品栏并触发转场。
- 点击右侧眼睛图标：显示当前场景中的可交互区域。
- 点击左上角齿轮：调节声音、重新开始或进入全屏。

## 文件说明

- `index.html`：游戏界面与叙事结构。
- `styles.css`：锈湖风格界面、纸纹、暗角、雨景与动画。
- `game.js`：点击、物品栏、声音、拾取动画和转场。
- `game-engine.js`：不依赖界面的剧情状态机。
- `movement-engine.js`：四方向移动、碰撞检测和 BFS 寻路。
- `pixel-scenes.js`：程序生成的墓园与学校像素场景。
- `tests/game-engine.test.js`：剧情推进与物品栏规则的自动测试。
- `tests/movement.test.js`：方向切换、碰撞和寻路测试。
- `assets/ana/`：成年 Ana 的四方向待机及行走帧。
- `assets/ana/ana-provided-sheet.png`：提供的原始洋红背景角色设定图。
- `assets/ana/ana-*.svg`：当前使用的 48×64 四方向像素角色帧。
- `design/ana-keyed-preview.png`：透明边缘检查预览。
- `tools/generate-ana-sprites.js`：Ana 像素角色生成器。
- `tools/chroma_key_ana.py`：洋红背景抠图、去溢色和帧切割脚本。
- `assets/cemetery.svg`：原创墓园场景。
- `assets/classroom.svg`：原创学校教室场景。
- `assets/leaf.svg`：金色树叶物品图标。
- `ASSET_PROMPTS.md`：后续替换为 AI 手绘插画时使用的提示词。

## 美术说明

当前 Demo 的人物与场景均由本地代码生成，借鉴了锈湖式固定机位、旧纸色调和黑色暗角，
同时采用 RPG 像素游戏的逻辑分辨率与四方向步行方式。没有使用或复制锈湖游戏的任何素材。

项目结构已经将背景图和界面分离。将来替换成 AI 插画时，保持文件名不变即可，
无需修改游戏逻辑。

## 测试

```powershell
npm test
```

共 15 项测试，覆盖独白推进、树叶获取条件、物品栏、教室转场、提示模式、重置、
四方向朝向、碰撞与寻路。
