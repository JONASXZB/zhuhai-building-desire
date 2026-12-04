# HAIXU R8.2.7 当前上下文

用户撤回蓝色 SV1 货梯设计，并要求查看器更直观。当前版本 R8.2.7；R8.2.6 及 R8.2.4 均为保留的历史源，R8.2.4 `92b9a5d` 冻结不动。

先读 `R8.2.7_修改记录.md` 与 `数据/R827/build.json` / `withdrawal-study.json`。模型撤回由 `r827-withdrawal.mjs`、`build-r827.mjs`、`integrate-r827.mjs` 负责，验收由 `validate-r827.mjs` 负责；当前 UI 在 `r827-ui.mjs`、`r827-special-viewer.mjs`、`build-viewer-r827.mjs`。

只撤回 SV1 新增场景引用和由其引发的布局修改，恢复原节点；保留 22F / 25F 桥廊及完整历史资源。不得把设置图层默认隐藏当成实际撤回，也不得删除历史节点、材料或原二进制资源。

`window.R827_DATA` 是当前入口数据；旧 `R826_DATA` 在当前入口禁用，旧历史文件仍保留。专业说明折叠收纳，货梯撤回、未覆盖楼层与桥廊非必要疏散出口状态须能查看。

构建：build:local → validate:local → integrate → test → draw → build:web → build:offline。提交前 lint / test / test:web / 工作流回归及主/专项/手机/断网浏览器检查。纯 UI 修改不重复生成模型。

SV1 状态 WITHDRAWN；R826 的 24/24 仅为历史方案检查记录。A2 22F / 23F / 24F 缺完整平面，完整空间检查仍未覆盖。结构、消防、电梯、前室和运营均待专业确认。

当前离线文件：`海序_R8.2.7_货梯撤回与直观查看_离线3D查看器.html`。当前专项：`专项查看器/海序_R8.2.7_桥廊与楼层_专项查看器.html`。与 `离线资源/` 配套保存。
