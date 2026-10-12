# R8.2.4 最短上下文

当前入口发布/index.html；32层配置数据/R824/design-config.json，米制平面plans.json，主资源build.json。A2 20F为独立高管层，固定10岗位；其他办公层固定编制保持。A2办公固定岗位合计498。

源码：源文件/build-r824.mjs局部建模；r824-components.mjs参数化家具；validate-r824.mjs真实几何与保留检查；integrate-r824.mjs一次整合；draw-r824.mjs米制SVG；r824-ui.mjs主查看器与图纸弹窗；r824-special-viewer.mjs专项交互。

最短流程：仅界面变更 npm run build:web；需离线交付追加npm run build:offline。几何变更依次npm run build:local、npm run validate:local，通过后npm run integrate、npm run draw。提交前npm run lint、npm test、npm run test:web、python3 scripts/test-workflow.py；真正改变交互再运行npm run test:browser。断网交付运行npm run test:offline。

whole-source.glb.gz是无损传输源，构建先校验并还原真实GLB；不要将完整GLB、HTML Bundle、历史备份送入上下文。不要重新生成未改楼层。原图纸及旧版源码保留，修改记录明确历史与本轮人数口径。

专业边界：概念尺寸与家具包络，不是规范审查；完整消防疏散、无障碍、声学、新风、照度、桥廊支承与服务电梯仍待专业确认。
