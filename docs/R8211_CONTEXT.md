# R8211 当前上下文

本轮任务是“建造 A2 的厕所”。2026-10-17，用户确认全部有数据楼层的公共厕所，随后要求独立无障碍厕所只建一层，本版选择 1F；分支 `codex/r8211-a2-public-toilets`，来源 R8210 `25e14b2006fa7f9020de17ea6247e639bb3f6293`。冻结 R824 `92b9a5d` 不动，R828 原资源与 R829/R8210 历史入口保留。

## 当前范围

B2、B1、1—21F、25—30F，共 29 层男/女厕 58 间，另在 1F 新建 1 间独立无障碍厕所，总计 59 间。其他 28 层独立无障碍预留、原门与原有简化资源保持原状，本轮未覆盖。仅在既有核心筒预留内增加对应洁具、洗手台、隔间/门、扶手、紧急呼叫与独立照明。原墙体、办公区域、结构及 48 间酒店客房浴室保留。本轮新建入口保留原 1.00m 洞口，旧门解除引用，增加中分双滑门，保护服务通道和 1F 转身空间。

22/23/24F 缺完整平面，本轮不新增、不纳入数量或通过结论；24F 旧简化洁具仍为历史状态。B2/B1/30F 仅核心筒资料；26—29F 只补建公共核心筒卫生间，不扩展到客房。所有楼层都只做 WC 局部几何及相邻保留通道检查，未做整层 BFS 或专业认证。

## 文件与实现注意

- `源文件/r8211-wc-components.mjs`：公共厕所组件与实际坐标，`wcAssemblyR8211({includeAccessible})` 按楼层决定是否新建独立无障碍厕所；标准模板供模型、验证、图纸及查看器使用。
- `数据/R8211/toilet-study.json`：`template` 的 rooms / fixtures / probes / entryDoors、`accessibleFloors:[1]`，以及 `updatedFloors` 29 条覆盖记录；`plans.json` 的 `publicToilets` 是每层实际内容，非 1F 只有 M/F 房间及对应组件，不得直接全量套用三间模板。
- `源文件/build-r8211.mjs` / `integrate-r8211.mjs`：从 R828 已接受模型追加，不删除原节点、mesh、material、accessor 或二进制资源。旧门和 1F/2F 简化洁具只解除场景引用。
- A2 核心筒原根变换 X+2m，新增世界坐标组件必须用楼层 world inverse 附加，不能再次叠加偏移。原墙合并在静态 core mesh，不能用 WC 命名子组边界假充实际墙界。
- `源文件/r8211-plan-svg.mjs` / `draw-r8211.mjs`：从实际组件 footprint、门和检查包络输出标准图与 29 张局部图；不生成推测整层边界。
- `验证/R8211/`：本版原始检查、命令日志、浏览器图像与发布回执；历史报告不能充当本版结果。

主查看器“卫生间近看”进入本轮楼层，详情“A2 公共卫生间”可选总览、男厕、女厕、无障碍，并可开启门扇和局部平面图。当前网页 `发布/index.html`，专项 `发布/special/海序_R8.2.11_A2公共卫生间_专项查看器.html`，离线 `海序_R8.2.11_A2公共卫生间_离线3D查看器.html`。保留配套 `专项查看器/`、`离线资源/` 的相对位置。

## 最短构建与验收

```sh
npm run build:local
npm run validate:local
npm run integrate
npm run draw
npm run build:web
npm run build:offline
pnpm lint
pnpm test
npm run test:web
python3 scripts/test-workflow.py
npm run workflow:check
```

本地与断网实际浏览器分别执行 `npm run test:browser`、`npm run test:offline`；完整管线使用项目 `scripts/run-workflow.py` 的 full/browser 入口。Playwright/Chrome 使用项目既有运行时，不新增依赖。模型检查必须读回新模型 SHA、原资源保留、门运动、局部净空、通道及排除楼层；图纸检查必须与模板实际组件数量/位置相符。

2026-10-21 最终本地验收：lint 155 个源码语法检查、单测 99/99、当前模型 559/559、R828 保留检查 304/304、网页 31/31、工作流 30/30 与 workflow contract 通过。本地浏览器 27/27、断网离线 28/28，均无运行、console 或网络错误；8 张截图已目视复核。实施阶段本地几何 558/558、局部图 30 张通过，最终模型 SHA 未改变。

最终验收副本位于 `/private/tmp/haixu-r8211-qa-20261021`，避开云盘文件卸载；使用原锁定依赖，源码改动同步回当前工作区。工作流使用 Python 3.13，原系统 Python 3.9 缺 `hashlib.file_digest`，不能承担该项检查。发布以同一精确提交的 `post-publish-github.json`、`post-publish-ci.json` 和 `post-publish-deployment.json` 读回为准。

## 保留限制

数量配置未做各层人数与用途核算。门机、无障碍、洁具规格、给排水、排风、防水、照明/配电、消防与维护均待专业复核；图示是概念几何。局部包络无碰撞不等于完整无障碍或消防认证。SV1 继续 **WITHDRAWN / 已撤回**；桥廊不计为必要疏散出口，待结构/消防/电梯专业确认。R8210 总览外观与完整细节模式保留，首次解析及完整整栋仍有性能边界。

设计参考：[GB 55019—2021 发布](https://www.mohurd.gov.cn/gongkai/zc/wjk/art/2021/art_17339_762461.html)、[3.1 卫生设施](https://gf.cabr-fire.com/m/article-41105.htm)、[3.2 公共厕所](https://gf.cabr-fire.com/m/article-41106.htm)。独立无障碍厕所仅建 1F 属用户确认范围，未验证每层配置要求，不得宣称整体无障碍合规。
