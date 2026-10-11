# 当前版本 R8.2（最小上下文）

入口：发布/index.html；数据：数据/R82/build.json、plans.json。先读R8.2_README.md。R8.1冻结输入：基线/R81/data.js（别读整段打包数据，仅由脚本解析），对应哈希GLB仍在发布/assets。

|修改对象|必要源码|验证|
|---|---|---|
|2F厨房门及洁污路径|源文件/build-r82.mjs，数据/R82/a2f2-plan.json|源文件/validate-r82.mjs（两门扫掠及真实三角形通行）|
|5—20F云板与通道|源文件/build-r82.mjs，r82-geometry.mjs|源文件/validate-r82.mjs|
|预约/电梯/后勤参数|源文件/r82-analysis.mjs，数据/R82相应JSON|scripts/test-r82.mjs|
|主/专项UI|源文件/r82-ui.mjs、r82-special-viewer.mjs|源文件/test-r82-browser.mjs|
|构建路由|scripts/build-web.mjs、run-workflow.py|scripts/test-web.mjs、test-workflow.py|

共享资源：office-components.mjs、office-core.mjs、glb-append.mjs。原资源只追加复用，不重写历史楼层。

- 文字/UI修改：pnpm build:web → pnpm lint → pnpm test:web → 针对性浏览器检查。
- 本层几何修改：pnpm build:r82（含一次整合）→ pnpm draw:r82 → pnpm build:web → pnpm lint → pnpm test。
- 交付：pnpm build:offline:r82 → pnpm test:offline；main更新触发Vercel，核对deployment.json及实际浏览器结果。
- 只验证：pnpm test，不触发模型重建。已有历史命令以:r81保留，不用于当前版本。

上下文排除：发布/data.js、打包JS/HTML、GLB、node_modules、历史截图、完整验证日志。机器解析需要时不打印。不要修改其他楼层及Drive源。不要自动制造工程认证或运行未经授权的云端迁移。
