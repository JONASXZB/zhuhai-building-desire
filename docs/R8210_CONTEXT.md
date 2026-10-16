# HAIXU R8.2.10 当前上下文

2026-10-16，分支`codex/r8210-whole-view-performance`，来源R829/`2870693`。用户要求继续解决整栋总览卡顿。先读根目录修改记录、整栋卡顿台账与`验证/R8210/`实际报告。

## 显示行为与实现入口

默认“自动 · 总览外观 / 楼层完整”在双塔/A1/A2整栋总览显示建筑外观、冠部、景观与桥廊，远景不绘制室内；状态明确写“建筑外观 · 室内请选楼层”。“完整细节（整栋较慢）”恢复原整栋显示；所有单楼层、专项、剖切和绘图继续使用原模型。停止旋转不会自动显示附近楼层室内，查看室内须选择楼层或完整细节。

`r8210-overview.mjs`从原模型派生可缓存外观代理，按相同材质、属性格式、图层和绘制顺序合并安全静态网格。透明/透射、负行列式、多材质、实例、骨骼、动态钩子、自定义shader及其他不安全情况保留共享原几何/材质的独立fallback，不强行合并。绘制使用同步可逆事务，正常或异常退出均恢复原节点的父级、次序和可见性；缓存淘汰只释放派生几何，不释放原资源。

`r8210-ui.mjs`严格要求当前主scene、原camera、whole/a1whole/a2whole且quality为auto才启用外观代理；detail、单层和不同scene/camera沿原完整绘制路径。原模型、几何与材质文件不改，切换完整细节不依赖重新建模。

| 文件 | 职责 |
| --- | --- |
| `源文件/r8210-overview.mjs` | 外观候选分类、安全静态几何合并、原资源fallback、有界缓存、失效检查及同步可逆事务 |
| `源文件/r8210-ui.mjs` | 主scene/原camera/三种总览/auto门控、明确显示状态、模式切换和当前专项链接 |
| `源文件/build-viewer-r8210.mjs` | 严格R828模型SHA，复用成熟R829，恢复R828/R829六份专项归档原字节，增加当前manifest与入口 |
| `源文件/build-offline-r8210.py` | 复用R829按需压缩运行时，生成当前主/专项离线入口，保留历史文件 |
| `源文件/test-r8210-browser.mjs` / `measure-r8210-performance.mjs` | 真浏览器、完整细节恢复与单层回归、同环境总览性能采集 |
| `scripts/test-r8210-overview.mjs` / `test-r8210-ui.mjs` | 安全合并、fallback、事务恢复、缓存失效/淘汰、独立Three副本及严格门控 |

缓存签名排除view/rotate/paused/labels；候选原对象、属性、可见性、几何版本和材质特性变化才使相关缓存失效。最终三个总览旋转采样各只构建一次，避免持续重建。没有“接近楼层自动恢复室内”功能。

## 当前资源与构建

查看器manifest `数据/R8210/viewer.json`；模型`数据/R828/build.json` / R8.2.8，SHA`33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b`，`geometryRebuilt:false`。不建立新模型或图纸副本。`R828_DATA`承载原模型计划，`R829_DATA`保留性能兼容，`R8210_DATA`标明当前版本；成熟R829/R828 API及R827 DOM仍保留。

网页`发布/index.html`；专项`发布/special/海序_R8.2.10_整栋流畅查看_专项查看器.html`；离线主入口`海序_R8.2.10_整栋流畅查看_离线3D查看器.html`，专项在`专项查看器/`，与`离线资源/`保持相对位置。

```sh
npm run build:web
npm run build:offline
pnpm lint
pnpm test
npm run test:web
python3 scripts/test-workflow.py
npm run workflow:check
```

不执行模型build/local、integrate或draw。历史入口`:r829`/`:r828`保留。浏览器先开`python3 -m http.server 8779 --bind 127.0.0.1 --directory 发布`，另跑`npm run test:browser`和`npm run test:offline`；其他端口用`HAIXU_TEST_URL`。已有Playwright/Chrome可通过`HAIXU_PLAYWRIGHT_MODULE`、`HAIXU_CHROME`配置。完整管线`python3 scripts/run-workflow.py --scope full --browser`要求8779空闲。

## 已读取的结果

提交前`pnpm lint`通过（146个MJS语法检查），`pnpm test`单元70/70与保留模型检查304/304通过；网页28/28、工作流29/29、workflow contract通过。本地真实浏览器212/212通过、运行时错误0。断网离线启动顺序已修复，完整复测214/214通过，运行时错误0。 GitHub推送、Vercel及完整CI结果分别见`验证/R8210/post-publish-*.json`，以同一精确提交读回为准。

Chrome SwiftShader软件渲染、960×640、DPR=1、新浏览器；三个总览各旋转约3秒，八步指针输入计划800ms，真实确认耗时单独记录。这是R829原完整几何与R8210明确标注的外观子集对照，**显示细节不同**；收益包含总览不绘制远景室内，不是同显示内容的单纯渲染加速，也不是硬件FPS保证。本轮三个总览的外观缓存均只构建1次，旋转样本longTasks为空；排除rotate/labels/view/paused等与几何无关的状态，避免每帧重建。

| 同环境采样 | R829完整模型 → R8210外观表示 | 补充证据 |
| --- | --- | --- |
| 双塔整栋旋转 | 0.18 → 7.33fps | P95帧间隔 7308.6 → 146.8ms；draw calls 75,032 → 1,337 |
| A1整栋旋转 | 0.39 → 11.99fps | P95帧间隔 3418.5 → 87.1ms；draw calls 47,302 → 915 |
| A2整栋旋转 | 0.33 → 12.32fps | P95帧间隔 4232.1 → 99.4ms；draw calls 26,296 → 264 |
| 主页面真实首帧 | 17.17 → 8.22秒 | 首帧发生实际模型绘制 |
| 八步指针拖动总耗时 | 82.61 → 1.02秒 | 相同800ms输入计划；实际确认可延长 |
| 当前断网离线采样 | 首帧7.72秒，双塔7.33fps，拖动1.04秒 | 本项没有本轮离线R829配对基线 |


首次完整断网回归执行214项，发现R8210版本元数据内联脚本先于离线bootstrap调用未初始化的Promise。当前离线packer只对纯`window.R8210_DATA=`赋值保留直接执行，并新增VM回归实际执行打包后的head脚本。原失败记录保留在`验证/R8210/offline-initial-check.json`；修复后的完整复测214/214通过，运行时错误0；该结果来自完整交互验收，未用性能采样代替。

性能原始文件`performance-before.json`、`performance-after.json`、`performance-after-offline.json`在`验证/R8210/`，命令日志同目录。不能把显示子集变化说成同细节下40倍提速。云端需`post-publish-github.json`、`post-publish-deployment.json`和`post-publish-ci.json`同一commit读回。

## 保留限制

软件渲染整栋仍约7—12fps，达不到高帧率连续动画；完整细节依然较重，大GLB首次解析、GPU上传、着色器准备和内存占用仍会等待。本轮没有减少离线启动读取量：仍按需读取/解压23项，约190.12MiB；当前整栋源文件约102.65MiB。首次画面约8秒仍有优化空间。本版没有“所有设备零卡顿”承诺。

模型沿用R828，办公布局、91组配套、91灯组/273灯位、22F/25F桥廊和SV1 **WITHDRAWN / 已撤回** 状态保留。A2 22F、23F、24F缺完整平面，完整空间检查各自未覆盖；部分A1楼层仅有声明范围的通行资料。照度、眩光、完整BFS、消防和无障碍未认证；桥廊不计为必要疏散出口，待结构/消防/电梯专业确认。性能更新不扩大这些专业结论。
