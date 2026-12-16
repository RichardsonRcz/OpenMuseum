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

1. Open **Create** (#studio). Choose an institution or create one. Use the **Collection pool** filter or search bar to reuse existing works across all museums, or add your own. First work = cover. New and switching institutions replace the draft. Export first to keep your edits.
2. Complete both languages and choose a unique lowercase exhibition ID like `bronze-animals`. Use original descriptions and an HTTPS record for each work. Studio checks for matching collection links or visually similar images so you can reuse existing assets with one click. Confirm `CC0-1.0`, `CC-BY-4.0` (with required attribution), `CC-BY-SA-3.0` / `CC-BY-SA-4.0` (with attribution and a Creative Commons license link), `MUSEUM-TERMS` (with attribution and a rights/terms URL), or `PUBLIC-DOMAIN` (with attribution and a rights/evidence URL) independently for every added image and model.
3. Upload JPEG, PNG or WebP up to 20 MiB per image, or a self-contained GLB 2.0 with embedded textures (plain or Meshopt, no Draco). `MUSEUM-TERMS` works keep the original file bytes and format; `CC0-1.0`, `CC-BY-4.0`, `CC-BY-SA-3.0`, `CC-BY-SA-4.0` and `PUBLIC-DOMAIN` images are resized to WebP unless already WebP. A model can generate its own preview. Only choose “Documented 3D scan” with supporting evidence. New files together must fit 48 MiB.
4. Select a room and preview. Export ZIP writes a contribution package, not a standalone site. The editor can reopen its own unmodified ZIP. Existing works refer to the repository’s shared files. Submit the ZIP in a Pull Request or attach it to a GitHub Issue. Avoid modifying or overwriting existing files.

打开“我要策展”，选择或新建一家博物馆。可通过“馆藏选件”切换全站藏品或关键词搜索，一键跨馆复用已有作品；也可上传自己的作品。箭头调整顺序，第一件为封面。切换博物馆或新建会替换当前草稿。草稿存于当前浏览器和站点，换端口或设备前先导出。

填写双语展名、标签、导览和 HTTPS 来源，目录名用小写英文、数字和连字符。工作台会在填入来源或上传图片时自动查重并提示一键复用。每件新增图片和模型需独立确认授权：`CC0-1.0`、`CC-BY-4.0`（需填写署名）、`CC-BY-SA-3.0` / `CC-BY-SA-4.0`（需填写署名与 CC 协议链接）、`MUSEUM-TERMS`（需填写署名与 HTTPS 条款链接，且仅当馆方条款允许当前用途时使用），或 `PUBLIC-DOMAIN`（需填写署名与 HTTPS 授权依据链接）。单张图片限 20 MiB；`MUSEUM-TERMS` 作品务必先选择对应许可再上传，以保留原始文件字节与格式（JPEG / PNG / WebP）；`CC0-1.0`、`CC-BY-4.0`、`CC-BY-SA-3.0`、`CC-BY-SA-4.0` 与 `PUBLIC-DOMAIN` 的 PNG / JPEG 会自动缩放转为 WebP。可用内嵌纹理的普通或 Meshopt GLB，不支持 Draco。没有图片时，导入模型会生成预览图。新增素材合计限 48 MiB。

选择主题并预览。导出的 ZIP 是投稿包，已有资源复用仓库文件。可在本站“打开 ZIP”继续编辑。可通过 GitHub PR 提交，或直接将 ZIP 附在 GitHub Issue 中请维护者协助入库。提交前核对内容和许可，不要修改或覆盖已有文件。

## First pull request · 第一次提交

1. Copy museums/the-met/water/exhibition.json into a new folder beside water. Use a unique lowercase slug. For another institution, also copy and edit museum.json.
2. Keep the English and Simplified Chinese strings in that order. Write your own short viewing prompt. If you only speak one language, open an issue and ask for a translation partner.
3. Use `CC0-1.0`, properly attributed `CC-BY-4.0`, `CC-BY-SA-3.0` / `CC-BY-SA-4.0` (with attribution and an HTTPS CC license link), `MUSEUM-TERMS` (with attribution and an HTTPS rights/terms link, only when the museum terms permit your exact use), or `PUBLIC-DOMAIN` with attribution and an HTTPS rights/evidence link. Never label restricted museum material as CC0 or CC BY. Add the image under public/art with a unique filename (`.webp`, `.jpg`, `.jpeg`, or `.png`). For `MUSEUM-TERMS`, store the original file bytes without resizing or format conversion unless documented permission allows modification; `PUBLIC-DOMAIN` and `CC-BY-SA` assets may be resized or compressed to WebP. Include the exact collection URL, creator, date, license, `attribution`, and `rights` for `CC-BY-SA`, `MUSEUM-TERMS`, and `PUBLIC-DOMAIN`. Document evidence in ASSET_LICENSES.md.
4. Run `npm run check` and `npm run build` (which validate schema, GLB safety, and duplicate assets/sources). Check both languages and include a screenshot and rights link in your PR. Reviewers check provenance manually.

复制 museums/the-met/water 下的展览配置到同级新目录。每组文字依次填写英文和简体中文。新增素材支持 `CC0-1.0`、需署名的 `CC-BY-4.0`、需署名和 HTTPS 协议链接的 `CC-BY-SA-3.0` / `CC-BY-SA-4.0`、需署名和 HTTPS 条款链接的 `MUSEUM-TERMS`（仅当馆方条款允许你的具体用途时使用），以及需署名和 HTTPS 授权依据链接的 `PUBLIC-DOMAIN`。不要将受限馆方素材标为 CC0 或 CC BY。请在 public/art 添加不重名的 `.webp`、`.jpg`、`.jpeg` 或 `.png` 文件；`MUSEUM-TERMS` 素材必须保留原始文件字节和格式，除非已有明确许可允许修改，否则不得缩放或转换格式；`PUBLIC-DOMAIN` 与 `CC-BY-SA` 素材可以缩放或压缩为 WebP。补充来源、授权记录和条款/依据链接，运行 `npm run check` 和 `npm run build` 检查两种语言、结构与去重校验，提交截图和授权链接。暂时没有翻译也可以先发 Issue。
