# 当前版本：HAIXU R8.2.2

本轮检查21个办公/员工配套/国内硬件层，整理42处重复共享玻璃，修复6个项目室入口，完善16层双席专注和部门储物；17—18F增加私密玻璃。原结构、用途、固定工位及R8.2.1酒店修复保留。

详细记录：[R8.2.2_修改记录.md](R8.2.2_修改记录.md)。快速入口：[docs/R822_CONTEXT.md](docs/R822_CONTEXT.md)。当前模型资源为数据/R822/build.json，离线入口“海序_R8.2.2_空间检查与优化_离线3D查看器.html”，随离线资源/专项查看器目录一起使用。

npm run build:local → npm run validate:local → npm run integrate；界面修改仅npm run build:web。提交前npm run lint、npm test、npm run test:web、python3 scripts/test-workflow.py。专业复核仍待确认。

---

# 当前版本：HAIXU R8.2.1

本轮只修复A2 26—29F酒店装修西移2m问题，并完善21F空中礼宾。四层各12间客房保留；原幕墙、柱、核心筒、电梯、楼梯及其他楼层资源不变。

入口：`海序_R8.2.1_酒店边界与21F礼宾_离线3D查看器.html`（与`离线资源/`及`专项查看器/`一起保存）。线上发布仍由GitHub main自动部署至 https://haixu-building-explorer-2.vercel.app 。

请先读 [本轮成果与验证](R8.2.1_README.md)及[最短上下文](docs/R821_CONTEXT.md)。界面修改只运行`npm run build:web`；几何改动先`npm run build:local`和`npm run validate:local`，通过后再`npm run integrate`一次。以下内容是保留的历史说明。

---

# 当前版本：HAIXU R8.2

A2为futureAI集团全球总部与高端hospitality；A1为商务办公与商务酒店，13—15F为国内硬件机器人部门。R7.9、R8.0冻结保留。

请先阅读 [R8.2成果、构建与风险说明](R8.2_README.md)及[当前最短上下文索引](docs/R82_CONTEXT.md)。网页入口为发布/index.html；本地离线入口为海序_R8.2_交通后勤与声学_离线3D查看器.html。R8.1输入在基线/R81冻结，旧成果和未修改楼层保留。

R8.2将A2 2F洁净出餐与脏餐具回收改为两个门洞，保留64餐席与四间包房；A2 5—20F增加390块吸声云板意图，保留520固定工位。新增后勤井道候选、通行图层、餐厅预约和电梯敏感性数据。候选井道未建成，工程与星级认证未取得。

当前命令：`pnpm build:r82`（只在几何修改时运行一次，含整合）、`pnpm draw:r82`、`pnpm build:web`、`pnpm lint`、`pnpm test`。本段以下为历史资料，不能作为当前版本构建步骤。

下方保留R7.9历史工作流说明。

# zhuhai building desire

GitHub开发入口：[完整GitHub工作流](docs/GitHub工作流.md)。首次克隆后先运行`python3 scripts/assets.py --profile full`恢复大模型及离线查看器；资源通过版本Release交付并校验SHA-256。

## 在线部署

现有Vercel项目`haixu-building-explorer-2`已连接此私有仓库；生产分支为`main`。网址：[海序双塔3D查看器](https://haixu-building-explorer-2.vercel.app)。

完成局部验证后，将源码、数据和更新后的`发布/`资源一起提交并push到main，Vercel自动构建并更新同一网址。只改查看器代码时仅运行轻量`npm run build:web`；它不会重新生成建筑。完整离线文件继续通过Release保存，不需要手工拖入Vercel或提交登录令牌。实际在线提交号可查看`/deployment.json`。

海序 HAI XU / A1 100m + A2 120m。当前工作版本 **HAIXU R7.9**（2026-10-07）。这是完整的当前模型交付、可复建的局部开发工作流和保留式整合基线，不是施工图或工程认证。

## 直接查看

- 双击根目录`海序_R7.9_A2礼宾与品鉴餐厅_离线3D查看器.html`，默认双塔整栋；进入A2 → 1F/2F查看本次改造。
- `专项查看器/`：原有22个专项加本次礼宾餐厅专项，共23个。历史专项保留原版本，最新修改以R7.9入口为准。
- `模型/海序_R7.9_完整双塔模型.glb`：当前整栋模型；另有A2首层、二层及两层合并模型。
- `发布/`：已具备实际文件的Vercel静态根目录，可上传整个目录内容；不需要打ZIP，不需要构建服务器。
- `图纸/`和`数据/`：首层/二层真实米制平面、分区、设备和餐座数据。

## 当前设计

A2首层酒店礼宾台移到HAI YU A2背景墙中线；工作人员后侧空间1.74m、南侧到达空间3.1m。背景墙是内部非结构构件，未改外围幕墙。瑞幸20席、会客、协作、其他首层功能保留。

A2二层采用高端时令品鉴餐厅概念：64个餐座，4间8席私密包房、景观散座、茶酒客厅、迎宾及预约、241.2㎡厨房和处理区、独立员工/清洁/垃圾暂存与洁净餐布储存。本层既有卫生间、五梯、双楼梯、15根外围柱和公共环廊保留。概念毛面积1514.24㎡闭合；区域面积包含局部墙柱和操作空间，不是净营业面积。休息家具不计入餐座。

米其林星级依据菜品而非装修；本方案不使用星级、评定或认证标识。参见[米其林官方评审说明](https://guide.michelin.com/gb/en/article/features/what-is-a-michelin-star)。

## 工作目录

|目录|作用|
|---|---|
|`源文件/`|本次建模、共享组件、验证、整合、绘图与查看器源码|
|`基线/`|冻结的R7.8整栋、参数、原入口与版本说明；构建只读|
|`数据/`|当前机器可读平面、坐标与CSV|
|`模型/`|当前GLB及局部生成中间模型|
|`发布/`|独立的完整静态网站；GLB按内容哈希引用|
|`专项查看器/`|离线独立专项HTML|
|`图纸/`、`预览图/`|当前平面与必要视觉检查|
|`验证/`|概念几何、保留、网页、离线、文件及云端交付记录|
|`docs/`|工作流、楼层索引与修改边界|

本机通过只读链接复用既有依赖，不安装新库。云端工作流不包含node_modules或运行时账户配置。其他电脑仅预览不需要依赖；开发时按package.json准备three 0.180.0、esbuild 0.25.9与Python 3。浏览器验证可使用现成Playwright和Chrome，通过`HAIXU_PLAYWRIGHT_MODULE`、`HAIXU_CHROME`指定路径。本任务没有安装依赖。

## 最短构建

在本目录按顺序运行（也可用package.json的同名脚本）：

```sh
node 源文件/build-r79.mjs
node 源文件/validate-r79.mjs
node 源文件/integrate-r79.mjs
python3 源文件/draw-r79.py
node 源文件/build-viewer-r79.mjs
python3 源文件/build-offline.py
node 源文件/check-delivery.mjs
```

网页验证先启动`python3 -m http.server 8779 --bind 127.0.0.1 --directory 发布`，再运行`node 源文件/test-r79.mjs --previews`；离线验证使用`--offline`。只更改文字时跳过模型生成与整合。历史楼层及专项当前以冻结的GLB和发布资源复用，不会假称全部历史楼层生成代码已重新执行。

## 检查与未决

真实检查记录以`验证/`为准。几何检查含面积、覆盖、结构柱、家具、拉椅、门开启抽样和0.20m步行网格；保留检查比较原资源及二进制前缀；浏览器检查包含主入口、首层二层、专项、图层及视点。未对其他楼层重复全面回归。

新增厨房仍缺已确认的专用后勤电梯与卸货路径；洁净出餐和回收使用共用受控门洞，需运营分时及食品安全复核。排油烟、补风、隔油排水、设备电力、消防疏散、声振、楼板荷载及无障碍条件待专项确认。原双塔连接结构问题没有因本轮设计而解决。

Google Drive目标：[指定交付目录](https://drive.google.com/drive/folders/1bsh6ouhWxkjoz0dqPya1I2z-qlrNl9HS)，项目名称`zhuhai building desire`；云端交付是否完成以`验证/drive-delivery.json`为准。原云端旧项目资料保留，不混充R7.9。
