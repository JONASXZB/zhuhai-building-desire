# R8.2.3 最短上下文

当前资源：数据/R823/build.json；32层数据plans.json；基线R8.2.2冻结。
范围A1/A2 5–20F。总部/国内硬件19层增配套，其余A1 13层保留租户分区，仅家具精修。不得修改酒店、商业、车库和主体结构。
几何：build-r823.mjs + r823-components.mjs + r823-textures.mjs。floor-index.json锁定基线节点；不重建塔楼。
局部：npm run build:local → npm run validate:local → npm run integrate → npm test。
界面：npm run build:web；离线：npm run build:offline。test:browser / test:offline覆盖32层及保留楼层。
validate-r823.mjs读取发布模型供CI验证，不依赖未提交的本地副本。
新版本叠加时保留本次冻结资源；不要直接重跑旧基线生成器覆盖后续修改。
记录：R8.2.3_科技办公修改记录.md、数据/R823/changes.json；线上回执验证/R823/post-publish.json。
只读必要源码与数据，不将打包HTML/JS、GLB二进制、全量日志或截图作为常规上下文。
整栋发布资源在Git中为数据/R823/whole-source.glb.gz，网页构建/几何验证自动无损恢复；必须保留校验值与恢复入口r823-resource.mjs。
