# HAIXU R7.9 GitHub工作流

当前仓库：`JONASXZB/zhuhai-building-desire`，独立私有仓库。源码、图纸及网站所用的59个GLB资源保存在Git；完整模型和24个离线HTML另以Release单文件附件保存。`artifacts/asset-manifest.json`记录90个原路径、87个去重附件及SHA-256；原始R7.9设计不变。Vercel连接目标为现有`haixu-building-explorer-2`，Drive不自动修改。

## 首次使用

```sh
gh auth login
gh repo clone JONASXZB/zhuhai-building-desire
cd zhuhai-building-desire
npm ci
python3 scripts/assets.py --profile full
npm run serve
```

打开`http://127.0.0.1:8779`；离线使用恢复后的根目录HTML。仅查看模型不需要安装Node依赖。资源下载先比较本地字节和SHA-256；不同的本地文件会报错并保留，不自动覆盖修改。依赖版本固定，不复制本机node_modules、令牌、代理、Codex设置或Drive登录信息。

## 最短日常流程

1. `git switch -c codex/说明性名称`，仅查看`PROJECT_CONTEXT.md`及对应楼层数据/入口源码。
2. 改一个局部组件：`python3 scripts/run-workflow.py --scope local`，只构建并验证R7.9局部。
3. 改文字/UI：`python3 scripts/assets.py --profile runtime`，然后`python3 scripts/run-workflow.py --scope ui --browser`，跳过GLB生成和整合。
4. 改R7.9楼层：恢复runtime资源后执行`--scope floor --browser`。先局部验证，成功后整合一次，不重建历史楼层。
5. 跨层或最终交付：恢复full资源，执行`--scope full --browser`；含离线打包与离线交互检查。
6. `npm run lint && npm test`，检查`git diff`，提交代码/计划/图纸；GLB、离线HTML由Release保存。
7. `git push -u origin codex/说明性名称`，创建PR；Actions按变化路径选择syntax/ui/floor检查，合并前检查结果。

首个仓库导入只做syntax检查，以免Release尚不存在时下载失败。初始Release上传后，手动运行Actions的full检查。它不会以旧报告冒充本次浏览器验证。

## GitHub Actions

`.github/workflows/haixu.yml`包含：路径选择、Node 24、`npm ci`、Python语法/上传边界检查、资源校验下载、现有模型验证、必要时的浏览器与离线检查。浏览器运行时仅在GitHub临时runner配置，版本沿用本机既有Playwright 1.62.1；不安装新的建模库，不改变本机配置。不批量生成截图。

Actions → HAIXU build and validation → Run workflow：选择scope及browser。publish默认关闭。需要新版本Release时选择full、browser和publish，并填写新的tag。已有tag禁止覆盖，原始R7.9资源清单继续锁定v7.9.0基线。

Release以单文件输出，不创建ZIP。新的Release自带更新后的`asset-manifest.json`；要将新的版本作为后续开发基线，应核对并提交该清单和当前数据，不能仅更新tag文字。

## Vercel自动同步

现有项目`jonasxzbs-projects/haixu-building-explorer-2`连接此仓库，生产分支为`main`。仓库根目录为项目根，`npm ci`安装锁定依赖，`npm run build:web`仅打包查看器代码并检查静态模型，输出目录为`发布`。不需要Vercel令牌、GitHub Release下载令牌或新增系统依赖。

日常更新：完成相应局部建模/验证后，提交源码、当前数据及`发布/`里的模型与图纸，再push到main，Vercel即自动部署。只上传源码而未提交更新后的模型资源，不能改变网站的建筑几何。分支push用于预览，main用于正式网址。每次构建的`/deployment.json`可核对实际Git提交与59个模型资源检查结果；新增楼层后数量可变化。原始离线HTML和完整模型仍在Release中保留，不把238MB整合离线HTML塞入Git。

`scripts/build-web.mjs`复用现有查看器构建脚本，按当前`发布/special/r79-special-data.js`的资源引用恢复两项输入；不用历史Release清单替换当前模型。遇到不同的本地模型会报错并保留，不覆盖用户修改。`npm run test:web`验证恢复、修改保护、新模型不会回退、缺失引用及损坏GLB。建筑几何仍按三级验证流程在本地或Actions制作，Vercel不会重建整栋建筑。

## 验证与修改边界

当前可复建范围是A2 1F礼宾与2F品鉴餐厅；其他楼层和双塔结构复用冻结R7.8模型及既有发布资源。旧楼层不是从零生成。`docs/楼层索引.csv`关联58个楼层入口，修改历史楼层前仍需该楼层专用来源。

原建筑、历史文件及Drive保持不变。Vercel本轮仅连接用户指定的现有项目并部署相同建筑。模型/面积/路径/GLB读取通过不等于结构、消防、机电、无障碍、餐饮经营或声学认证。后勤电梯及双塔连接支承等未决问题保持记录。

## 本次初始化上传

当前独立副本已准备完成。GitHub CLI授权后执行`python3 scripts/upload-project.py`，按顺序校验账号及私有仓库、保留初始提交、上传源码、上传并回读87个Release附件，最后请求一次full Actions验证。脚本不会改原项目或云端分享权限，不使用force push。运行状态以`验证/github-upload.json`和实际Actions结果为准。
