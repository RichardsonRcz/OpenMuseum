# OpenMuseum · 开放博物馆

[English](README.md)

献给每一场你曾错过的展览，和每一座尚未抵达的博物馆。

我错过了上海博物馆的古埃及文明大展。展览结束后，我希望能有一个地方，让人随时可以再走进那座展厅。

我们的第一个目标是让任何人打开浏览器，按一下按钮就能随机走进一场展览，无需注册或佩戴头显。

欢迎推荐一件文物、翻译一段讲解，或帮忙核实图片授权。详见[贡献指南](CONTRIBUTING.md)。

## 本地参观

使用 Node.js 22.12 或更高版本，在仓库目录运行

    npm ci
    npm run dev

打开 http://localhost:4321/OpenMuseum/ 或收藏 http://localhost:4321/OpenMuseum/#random 随机进入一场展览。

首版从大都会艺术博物馆馆藏中精选八件作品，组成《万物有声》《尼罗河的颜色》《凝视之间》三场社区策展。方向键切换作品，地址栏可复制单件链接。

3D 模式展示立体画框。AR 在 HTTPS 或 localhost 下将画框叠加到相机画面，视频仅在本机处理。目前未提供平面定位、文物扫描模型或 VR 漫游。

运行 `npm run build` 生成静态网站。GitHub Pages 部署见英文 README。素材使用范围见 [ASSET_LICENSES.md](ASSET_LICENSES.md)。
