# R8.2.1 快速入口

当前几何：数据/R821/build.json 的whole及5个assetUpdates。基线：数据/R82/build.json，禁止覆盖R82历史。

范围：A2 21F（78.90m，1342㎡）；26—29F（98.40/102.30/106.20/110.10m，1279㎡/层）。其余楼层只做资源保留比较。

修改21F：源文件/r821-lounge.mjs + 数据/R821/a2f21-plan.json；生成入口build-r821.mjs。
修改酒店边界/门位：build-r821.mjs中根变换、12号入口局部补丁；不得整体缩放家具或移动原结构。
修改UI：r821-ui.mjs、r821-special-viewer.mjs、build-viewer-r821.mjs；运行npm run build:web即可。
检查：validate-r821.mjs、scripts/test-r821.mjs、test-r821-browser.mjs。CI复用提交模型，不重新生成整栋。

不要读取发布打包JS/HTML、GLB二进制或全部历史日志作为常规上下文。GLB解析和真实空间验证由脚本完成。
