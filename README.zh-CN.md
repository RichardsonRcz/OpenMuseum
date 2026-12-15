# OpenMuseum · 开放博物馆

[English](README.md)

献给每一场你曾错过的展览，和每一座尚未抵达的博物馆。

在线展厅：https://richardsonrcz.github.io/OpenMuseum/

我错过了上海博物馆的古埃及文明大展。展览结束后，我希望能有一个地方，让人随时可以再走进那座展厅。

我们的第一个目标是让任何人打开浏览器，按一下按钮就能随机走进一场展览，无需注册或佩戴头显。

欢迎推荐一件文物、翻译一段讲解，或帮忙核实图片授权。详见[贡献指南](CONTRIBUTING.md)。

## 本地参观

使用 Node.js 22.12 或更高版本，在仓库目录运行

    npm ci
    npm run dev

打开 http://localhost:4321/OpenMuseum/ 或收藏 http://localhost:4321/OpenMuseum/#random 随机进入一场展览。

除大都会艺术博物馆与史密森尼的 3D 扫描展品外，现已扩展至荷兰国立博物馆（阿姆斯特丹）、美国国家美术馆（华盛顿）、保罗·盖蒂博物馆（洛杉矶）、克利夫兰艺术博物馆（克利夫兰）、国立故宫博物院（台北，通过官方 Open Data API）、河南博物院、山西博物院、河北博物院、浙江省博物馆、辽宁省博物馆、天津博物馆、湖北省博物馆、湖南博物院、云南省博物馆、四川博物院、广西壮族自治区博物馆、上海博物馆、山东博物馆、南京博物院、福建博物院、江西省博物馆、广东省博物馆、曼谷国家博物馆、马来西亚国家博物馆、甘肃省博物馆、新疆维吾尔自治区博物馆、西藏博物馆以及三秦数字主题展厅。方向键切换作品，地址栏可复制单件链接。

## 参观 0.2 版

[浮雕里的世界](http://localhost:4321/OpenMuseum/#/smithsonian/relief/0) 新增史密森尼国立亚洲艺术博物馆的三件三维扫描。点击“器身”后从上方俯看青铜容器，或单独翻转器盖。佛像可旋转到背面观察。其他图片展品提供装框展示。展厅右上角可切换青山墨韵、尼罗落日、绛红画廊三种想象场景。

AR 通过 HTTPS 或 localhost 在相机画面叠加模型，仅在本机处理，不含空间定位和头显 VR。没有摄像头或无法使用 WebGL 时仍可查看静帧。

## 参与策展

在[策展工作台](http://localhost:4321/OpenMuseum/#studio)选择博物馆，点击馆藏添加作品，或导入有授权的图片和模型。浏览器本地保留一个草稿。预览满意后导出 ZIP，详见[贡献指南](CONTRIBUTING.md)。

运行 `npm run check` 检查 TypeScript。构建后，首次安装浏览器 `npx playwright install chromium`，再执行 `npm test` 进行浏览器测试。

运行 `npm run build` 生成静态网站。GitHub Pages 部署见英文 README。素材使用范围见 [ASSET_LICENSES.md](ASSET_LICENSES.md)。
