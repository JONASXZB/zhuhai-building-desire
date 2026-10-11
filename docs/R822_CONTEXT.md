# R8.2.2 快速入口

当前主模型、21个独立层资源：数据/R822/build.json。基线R8.2.1冻结。
建模：源文件/build-r822.mjs（节点补丁）+r822-components.mjs（部门配套）；不运行R81整栋生成器。
审查：r822-audit.mjs；原入口证据r822-before-approaches.mjs；验证validate-r822.mjs。
局部：npm run build:local → npm run validate:local。整合一次：npm run integrate → npm test。
界面：npm run build:web；不生成模型几何。npm run build:offline仅包装资源。
交互：npm run serve；另终端npm run test:browser / npm run test:offline。
修改记录：R8.2.2_修改记录.md、数据/R822/changes.json、修改记录.csv。
范围A2 3–20F/A1 13–15F。保留520+48固定工位、原结构、幕墙、核心及R8.2.1高区酒店修复。
不要将打包HTML/JS、GLB二进制和历史日志作为日常上下文。
