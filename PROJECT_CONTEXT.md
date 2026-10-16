# zhuhai building desire / HAIXU R8.2.8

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
