# HAIXU R8.2.8 当前上下文

用户明确选择更新办公层的家具布置、照明与配套。当前版本8.2.8，分支`codex/r828-interior-environment`，源为R827/d8037ce。冻结R824/92b9a5d及R827历史资源保留。

先读根目录`R8.2.8_修改记录.md`、`数据/R828/build.json`、`interior-study.json`和`patch.json`。A1/A2 5—20F共32层实际更新91组家具及91组独立照明（273个灯具位置）；A1 13/14/15F分别为1/2/1组，10个不安全候选有明细。其余办公层每层3组。旧R823/R824细节不计本版新增。

模型：`r828-components.mjs`、`r828-interior.mjs`、`build-r828.mjs`、`integrate-r828.mjs`、`validate-r828.mjs`。从R827 whole追加，原资源及二进制前缀保留，仅清单内的配套父节点解除旧引用并追加新家具/灯具。固定工位、结构、核心筒及声明通道不改。

UI：`r828-ui.mjs`、`r828-interior-display.mjs`、`r828-special-viewer.mjs`、`build-viewer-r828.mjs`。复用R827壳、CSS和按需重绘；新当前数据`window.R828_DATA`，旧R827/R826_DATA在当前页禁用。成熟r827* DOM继续复用。新增`HAIXU_R828_UI` / `HAIXU_R828_SPECIAL`、`r828InteriorUpdates`和独立`r828Lighting`。

50plans（R827的34条加A1办公16条）保留canonical id/viewId/rootName；专项菜单仅50plans加总览51项。assetUpdates提供A1主视图别名；不要按assets keys生成菜单。办公plan有interiorUpdates、interiorLighting、focusViews.INTERIOR；fixtures数组提供真实世界坐标。

图纸：`r828-plan-svg.mjs` / `draw-r828.mjs`，共51张，前后包络/操作区/灯位与实际数据一致。灯具独立默认可见，天花可关闭；灯位与发光材质不构成照度或眩光验证。

验证：局部303、整合304、桥廊13项。测试与浏览器最终结果看`验证/R828/`当前报告，不能复用旧版本通过数。模型改动依次build:local→validate:local→integrate→validate-r828→draw→build:web→build:offline。纯UI修改不重建模型。提交前npm/pnpm lint/test、网页/工作流检查、主/专项/手机与断网真实浏览器回归；重复build:web检查严格guard迁移。

SV1始终WITHDRAWN；没有可运营替代货梯或后勤闭环结论。A2 22/23/24F完整平面未覆盖。桥廊保留且不计必要疏散出口；待结构/消防/电梯专业确认。A1缺全通行图的楼层只验证声明范围，不得写完整BFS或工程合规通过。

当前离线：`海序_R8.2.8_办公室内环境_离线3D查看器.html`，专项同版本名；与`离线资源/`配套保存。线上以post-publish精确提交读回为准。
