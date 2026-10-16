# HAIXU R8.2.9 当前上下文

日期2026-10-16，分支`codex/r829-viewer-performance`，来源R828/`5d856af`。用户要求记录卡顿并改善加载、切层与旋转，本版是纯查看器更新。先读根目录`R8.2.9_修改记录.md`、`docs/R829_查看器卡顿问题与改进.md`及本轮实际验证报告。

## 当前资源与保留范围

- 网页入口`发布/index.html`；专项`发布/special/海序_R8.2.9_流畅查看_专项查看器.html`。
- 查看器元数据`数据/R829/viewer.json`，版本R8.2.9；模型仍为`数据/R828/build.json`，模型版本R8.2.8，wholeSHA `33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b`，`geometryRebuilt:false`。
- 不创建R829模型、压缩整栋副本或图纸。R828办公家具布局、91组配套、91灯组273灯位及所有原模型资源保留。SV1保持WITHDRAWN；22F/25F桥廊保留。
- `window.R828_DATA`仍承载R828模型和计划，`window.R829_DATA`描述查看器版本。现有成熟r827* DOM、R828近看/室内清单和灯具开关继续复用；本版室内清单标题注明沿用R828。

## 实现入口

| 文件 | 职责 |
| --- | --- |
| `源文件/build-viewer-r829.mjs` | 校验R829模型固定引用，复用R828壳和模型数据，接入当前主/专项入口；补丁锚点不匹配时停止，重复构建不重复叠加。 |
| `源文件/r829-app-performance.mjs` | 可逆地限制旧应用图层、R6和地面处理到当前模型，关闭持续保存画布缓冲；不改原几何。 |
| `源文件/r829-ui.mjs` / `r829-performance.mjs` | 非当前模型脱离活动场景缓存，灯具索引、当前入口同步、取消固定帧间隔、交互像素密度及停下恢复。 |
| `源文件/r829-furniture-batches.mjs` | 仅主查看器对安全静态不透明家具暂时实例化；保留原对象、材质、几何，绘制后或异常时恢复。专项没有启用此项，避免实测冷启动着色器等待。 |
| `源文件/r829-special-viewer.mjs` / `r829-special-model-cache.mjs` / `r829-special-index.mjs` | 共享在途加载、仅最后选择提交、旧结果缓存、仅当前模型留在场景、复用分类及边界。 |
| `源文件/build-offline-r829.py` / `r829-offline-runtime.mjs` | 按请求加载本地压缩脚本、解压成Blob并缓存；清单全部列出不等于启动全部加载。 |
| `源文件/test-r829-browser.mjs` / `measure-r829-performance.mjs` | 真实交互和同环境性能采集。 |
| `scripts/test-r829-*.mjs` | 性能控制、场景范围、实例化恢复、专项并发与离线按需行为回归。 |

UI控制器为`HAIXU_R829_UI`与`HAIXU_R829_SPECIAL`，保留成熟R828兼容接口供现有流程使用。画质选项`#r829Quality`：auto默认流畅优先，detail细节优先。流畅优先只在高密度屏将交互pixelRatio上限设为1，DPR≤1不改变像素密度，手势期间不反复调整；交互停止约350ms恢复基础pixelRatio，自动旋转时继续处于交互画质。显式截图应先渲染再导出PNG，不能依赖持久画布缓冲。

## 最短构建与验证

纯查看器只运行：

```sh
npm run build:web
npm run build:offline
npm run lint
npm test
npm run test:web
python3 scripts/test-workflow.py
python3 scripts/check-workflow.py
```

`npm test`继续执行R828历史单元契约与304项模型整合检查，再加R829新增单元测试。`build:web`只恢复已提交模型资源并校验SHA，不运行几何建造；R828及旧版本的历史入口仍以`:r828`、`:r827`等保留。不要为纯性能修复执行model build、integrate或draw。

本地浏览器需要既有Playwright/Chrome运行时，先开服务：

```sh
python3 -m http.server 8779 --bind 127.0.0.1 --directory 发布
```

另一个终端运行`npm run test:browser`及`npm run test:offline`。使用已有服务的其他端口时设置`HAIXU_TEST_URL`；浏览器路径可通过项目已有`HAIXU_PLAYWRIGHT_MODULE`、`HAIXU_CHROME`配置。离线回归拦截外部网络，并检查实际按需资源与当前模型；不通过冻结页面、伪造ready或缩短断言证明流畅。自动完整检查可运行`python3 scripts/run-workflow.py --scope full --browser`，需确保8779端口空闲。提交前按项目要求执行`pnpm lint`、`pnpm test`。

性能记录在`验证/R829/performance-before-*.json`和`performance-after-*.json`。对照须使用一致浏览器、视口、deviceScaleFactor和渲染后端，并记录真实首帧、切层选择耗时、旋转/拖动帧间隔、draw calls、活动场景节点、离线实际读取/解压量。SwiftShader软件渲染只证明该环境的相对变化，不能用作硬件FPS承诺。首轮探索数据单列，最终验收以同目录最终报告为准。

最终验收索引：`验证/R829/command-record.json`、`local-browser.json`、`offline-browser.json`、`performance.json`、`offline-package.json`及`*-log.txt`。云端推送、部署和CI以`post-publish-*.json`精确提交读回为准；在读到对应结果前不得记录为已通过。固定模型SHA也需再次核对。

## 本轮最终验证摘要

本地浏览器204/204、断网离线浏览器206/206通过，模型SHA核对一致；单元50/50、模型几何304/304、网页25/25、工作流26/26通过。最终提交前lint/test输出与云端结果分别以`command-record.json`、`post-publish-*.json`为准，不以本地通过代替云端验收。

| 同环境代表采样 | R828 → R829 |
| --- | --- |
| 主查看器四次选择调用 / 对应模型首帧 | 4.809—5.168秒 → 0.298—0.307秒 / 4.887—5.242秒 → 0.304—0.312秒 |
| A2 7F活动场景节点 / draw calls | 574,410 → 1,694 / 1,242 → 492 |
| A2 7F旋转 / 20步拖动P95帧间隔 | 74.6 → 53.1ms / 76.7 → 54.5ms |
| 主离线真实首帧 / 启动实际展开资源 | 28.99 → 17.23秒 / 223项约579.74MiB → 23项约190.12MiB |
| 整栋概览SwiftShader旋转 | 约0.40 → 0.40fps，仍明显卡顿 |

采样采用Chrome SwiftShader、960×640、DPR=1，真实模型首帧以发生渲染且模型匹配为准；20步拖动计划1秒，实际可能因输入确认变慢延长。四次主查看器的三角形数及可见原始mesh数一致。专项离线首帧3.38→2.98秒，但A1 7F冷切层首帧63.4→379.6ms、旋转P95帧间隔50.0→55.1ms，结果并非全面变快。专项实例化冷启动试验已拒绝，原报告保留。

最终数字来自`performance-before-main.json`、`performance-after-main.json`、`performance-before-offline-main.json`、`performance-after-offline-main.json`、`performance-before-offline-special.json`及`performance-after-offline-special.json`；更多方法、波动和限制见卡顿台账。不得把这些一次采样结果当作全设备FPS或零卡顿保证。

## 专业与资料边界

A2 22/23/24F缺完整平面，完整空间检查未覆盖；A1部分楼层只有声明范围的通行资料。照度/眩光、完整BFS、消防与无障碍未认证。桥廊不计必要疏散出口，待结构/消防/电梯专业确认。SV1仍撤回，没有替代货运闭环结论。不要将查看器性能检查扩写为这些专业项已完成，也不宣称所有设备均不卡顿。

离线主入口`海序_R8.2.9_流畅查看_离线3D查看器.html`与`专项查看器/海序_R8.2.9_流畅查看_专项查看器.html`，随`离线资源/`保持相对位置保存；原资源及历史版本不删除。
