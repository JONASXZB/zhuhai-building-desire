# zhuhai building desire / HAIXU R8.2.10

2026-10-16。继续解决R829整栋卡顿，分支`codex/r8210-whole-view-performance`，来源`2870693`。先读`docs/R8210_CONTEXT.md`、修改记录与整栋卡顿台账。

当前默认总览是明确标注的建筑外观子集，远景不画室内；完整细节、单层、剖切和绘图沿原完整模型。`r8210-overview.mjs`安全合并派生代理并缓存，透明/实例/负det/自定义shader等共享原资源fallback；同步可逆绘制恢复原节点。`r8210-ui.mjs`仅在主scene+原camera+whole/a1whole/a2whole+auto启用。不要写自动恢复附近楼层或把外观表示称为完整内装。

查看器`数据/R8210/viewer.json`，模型仍为R828，整栋SHA`33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b`。不重建/复制GLB，不改室内布局或原材质资源，R828/R829专项字节和历史入口保留。最短构建`build:web`→`build:offline`；禁止为本次纯UI改动重建模型/integrate/draw。

同环境完整→外观采样：双塔0.18→7.33fps，A1/A2约12fps，拖动82.62→1.02秒，首帧17.17→8.22秒；显示细节不同，软件GPU仍7—12fps、完整细节及首次解析仍慢。提交前`pnpm lint`通过（146个MJS语法检查），`pnpm test`单元70/70与保留模型检查304/304通过；网页28/28、工作流29/29、workflow contract通过。本地真实浏览器212/212通过、运行时错误0。断网离线启动顺序已修复，完整复测214/214通过，运行时错误0。 GitHub推送、Vercel及完整CI结果分别见`验证/R8210/post-publish-*.json`，以同一精确提交读回为准。

SV1撤回、22/23/24F完整平面未覆盖、桥廊不计必要疏散出口及专业待确认标注保留。以下为历史上下文，现行范围以R8210为准。

---

# 历史上下文 / HAIXU R8.2.9

2026-10-16。用户反馈加载、切层和旋转均卡顿，本版只优化查看器并记录问题；分支 `codex/r829-viewer-performance`，来源R828/`5d856af`。先读 `docs/R829_CONTEXT.md`、`R8.2.9_修改记录.md` 和 `docs/R829_查看器卡顿问题与改进.md`。

当前入口 `发布/index.html`；查看器版本元数据 `数据/R829/viewer.json`，模型仍为 `数据/R828/build.json`，whole SHA `33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b`。R829不创建独立几何。办公家具布局、273灯具位置及桥廊保留，SV1保持WITHDRAWN。A2 22/23/24F完整平面未覆盖；桥廊不计必要疏散出口，待结构/消防/电梯专业确认。

实现入口：`r829-app-performance.mjs` 当前模型图层范围、`r829-ui.mjs` 活动场景/灯具索引、`r829-performance.mjs` 交互画质与场景缓存、`r829-furniture-batches.mjs` 可恢复家具实例化、`r829-special-viewer.mjs` / `r829-special-model-cache.mjs` / `r829-special-index.mjs` 专项加载和索引、`r829-offline-runtime.mjs` 按需压缩资源。R828模型、图纸、原对象及材料保留。

纯UI构建只 `npm run build:web` → `npm run build:offline`，不运行模型重建或integrate。lint/test、网页/工作流、本地与断网真实浏览器及性能测量见 `验证/R829/`；未读取最终报告前不得写成全项通过或所有设备流畅。线上状态以post-publish精确提交读回为准。

以下为历史上下文，现行入口、范围和构建命令以R829为准。

---

# 历史上下文 / HAIXU R8.2.8

当前入口发布/index.html，当前数据数据/R828/build.json；先读docs/R828_CONTEXT.md与R8.2.8_修改记录.md。用户选办公家具/照明/配套：A1/A2 5—20F32层，91家具组、91灯组273灯位。旧配套解除引用不删资源，固定工位/结构/声明通道保留，SV1不恢复。照度/眩光/完整BFS未认证，22—24F完整平面仍未覆盖。当前分支codex/r828-interior-environment，R827/d8037ce及冻结R824保留。

以下为R827历史上下文，当前版本以R828为准。

当前入口：发布/index.html；当前数据：数据/R827/build.json。先读 docs/R827_CONTEXT.md 与 R8.2.7_修改记录.md。

用户已撤回新增蓝色 SV1 货梯设计：恢复相关 R8.2.4 原布局，当前场景解除新增井道与相关移位引用，历史资源不删。22F/25F 桥廊保留，结构/消防/电梯待专业确认；22/23/24F 完整平面未覆盖。R826 24/24 是历史方案记录，不能作为当前货梯验收。

当前 UI：r827-ui.mjs / r827-special-viewer.mjs / r827-viewer-shell.css；模型撤回：r827-withdrawal.mjs / build-r827.mjs / validate-r827.mjs。UI修改只build:web及build:offline，模型修改按local→validate→integrate。冻结R824/92b9a5d和历史文件保留。

以下保留历史上下文，不作为当前构建命令。

---

# 历史上下文 / HAIXU R7.9

当前入口：`发布/index.html`；独立离线入口：`海序_R7.9_A2礼宾与品鉴餐厅_离线3D查看器.html`。
当前整栋：`模型/海序_R7.9_完整双塔模型.glb`。不可写基线：`基线/R78-whole.glb`。

只改A2 1F礼宾及2F餐厅：读对应`数据/A2-1f-r79-plan.json`或`A2-2f-r79-plan.json`，再读`源文件/build-r79.mjs`局部函数。不要把GLB、打包HTML、发布JS、旧截图和完整验证日志当上下文。

建模→`build-r79.mjs`；局部验证→`validate-r79.mjs`；保留式整合→`integrate-r79.mjs`；平面→`draw-r79.py`；主UI→`r79-ui.mjs`；专项→`r79-special-viewer.mjs`；打包→`build-viewer-r79.mjs`/`build-offline.py`；浏览器→`test-r79.mjs`。

文字/UI修改：只构建查看器和必要的离线HTML，不生成模型。楼层修改：先局部构建及验证，通过后整合一次。跨楼层/外壳修改：追加基线保留检查与相关楼层浏览器回归。

全楼结构、其他楼层、原Drive和历史版本均保留。米其林、消防、结构、食品许可、无障碍及机电均不是模型认证。全楼服务电梯缺口、桥廊支承维持未解决。云端更新按文件清单覆盖同名交付；不删除历史、不同名文件或更改分享权限。

GitHub流程：scripts/run-workflow.py按syntax/local/ui/floor/full选择检查；artifacts/asset-manifest.json锁定大文件Release；docs/GitHub工作流.md记录克隆、下载、PR、CI及发布。不要自动写Drive/Vercel。
