# Contributing · 参与共建

## Suggest an object · 推荐文物

Open an issue in any language. A link is enough to get started. Please include the following if known.

可以用任何语言提交 Issue。提供一条馆藏链接就能开始，欢迎补充以下信息。

- Museum and exhibition / 博物馆与展览名
- Object title and official collection link / 文物名称与馆方链接
- One detail visitors should notice / 一个值得观察的细节
- Asset creator, license and rights statement URL / 素材作者、许可与授权声明链接

Please share links only until permission to redistribute and adapt the assets is clear.

在确认素材允许再分发和改编前，请仅提交链接。

## Layout · 目录约定

    museums/<museum-id>/<exhibition-id>/

Use lowercase ASCII names with hyphens. Keep translated display names in the exhibition data.

目录名使用小写英文字母、数字和连字符。多语言展示名称保存在展览数据中。

## Studio · 不写代码也能策展

1. Open **Create** (#studio). Choose an institution or create one. Select objects from that institution, or add your own. First work = cover. New and switching institutions replace the draft. Export first to keep your edits.
2. Complete both languages and choose a unique lowercase exhibition ID like `bronze-animals`. Use original descriptions and an HTTPS record for each work. Confirm CC0 for every added image and model independently.
3. Upload JPEG, PNG or WebP up to 20 MiB per image, or a self-contained GLB 2.0 with embedded textures (plain or Meshopt, no Draco). A model can generate its own preview. Only choose “Documented 3D scan” with supporting evidence. New files together must fit 48 MiB.
4. Select a room and preview. Export ZIP writes a contribution package, not a standalone site. The editor can reopen its own unmodified ZIP. Existing works refer to the repository’s shared files. Submit the ZIP to a maintainer or inspect it and add only the intended files to a PR. Avoid overwriting existing files.

打开“我要策展”，选择或新建一家博物馆。点击馆藏选件，或上传自己的作品。箭头调整顺序，第一件为封面。切换博物馆或新建会替换当前草稿。草稿存于当前浏览器和站点，换端口或设备前先导出。

填写双语展名、标签、导览和 HTTPS 来源，目录名用小写英文、数字和连字符。只提交明确开放为 CC0 的素材。单张图片限 20 MiB；可用内嵌纹理的普通或 Meshopt GLB，不支持 Draco。没有图片时，导入模型会生成预览图。新增素材合计限 48 MiB。

选择主题并预览。导出的 ZIP 是投稿包，已有资源复用仓库文件。可在本站“打开 ZIP”继续编辑。提交前核对内容和许可，不要覆盖已有文件。

## First pull request · 第一次提交

1. Copy museums/the-met/water/exhibition.json into a new folder beside water. Use a unique lowercase slug. For another institution, also copy and edit museum.json.
2. Keep the English and Simplified Chinese strings in that order. Write your own short viewing prompt. If you only speak one language, open an issue and ask for a translation partner.
3. For this pilot use CC0 images only. Add an optimized WebP under public/art with a unique filename. Include the exact collection URL, creator, date and license. Document evidence in ASSET_LICENSES.md.
4. Run `npm run build`. Check both languages and include a screenshot and rights link in your PR. Reviewers check provenance manually. A passing build only checks structure and file availability.

复制 museums/the-met/water 下的展览配置到同级新目录。每组文字依次填写英文和简体中文。试运行期间仅接收 CC0 图片，请在 public/art 添加不重名的 WebP，补充来源和授权记录。运行构建并检查两种语言，提交截图和授权链接。暂时没有翻译也可以先发 Issue。
