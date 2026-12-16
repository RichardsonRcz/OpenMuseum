# Image provenance

The fourteen numerically named WebP reproductions in public/art are resized conversions of images marked public domain by [The Metropolitan Museum of Art Open Access](https://www.metmuseum.org/hubs/open-access). CC0-1.0 applies to these images. Each filename is the Met object ID. Find the original record at https://www.metmuseum.org/art/collection/search/ followed by that ID, or use the source field in the exhibition JSON.

The selections, short titles and viewing prompts are independent editorial work (CC BY 4.0). No museum endorsement is implied. Site source code is licensed under MIT (see [LICENSE](LICENSE)); third-party museum images, thumbnails and 3D models remain governed strictly by their respective `CC0-1.0`, `CC-BY-4.0`, `MUSEUM-TERMS`, or `PUBLIC-DOMAIN` notices.

## License policy

Allowed work licenses are `CC0-1.0`, `CC-BY-4.0` with required attribution, `MUSEUM-TERMS` with required attribution and an HTTPS rights/terms URL, and `PUBLIC-DOMAIN` with required attribution and an HTTPS rights/evidence URL. Do not represent restricted museum material as CC0 or CC BY. For `MUSEUM-TERMS` assets, keep the original file bytes and format under `public/art`; do not resize or convert unless written permission for modification is documented. `PUBLIC-DOMAIN` assets may be resized or compressed to WebP. Image files may use `.webp`, `.jpg`, `.jpeg`, or `.png`.

## Smithsonian 3D

The GLB files and corresponding transparent WebP renders are derivatives of [Smithsonian Open Access](https://www.si.edu/openaccess/faq) 3D materials (CC0), National Museum of Asian Art, Freer Gallery of Art. The [Smithsonian 3D API](https://3d-api.si.edu/api-docs/) identifies its file search results as part of Open Access. These assets are also available in the Smithsonian public Open Access bucket. The linked museum pages are for research. Their text and exhibition photography are not included.

- [F1961.33a-b](https://asia.si.edu/explore-art-culture/collections/search/edanmdm%3Afsg_F1961.33a-b/) · guang · [GLB 1](https://smithsonian-open-access.s3.amazonaws.com/3d/d8c646aa-4ebc-11ea-b77f-2e728ce88125/f1961_33-part_01-laser-ortery_texture-150k-2048-medium.glb) / [GLB 2](https://smithsonian-open-access.s3.amazonaws.com/3d/d8c646aa-4ebc-11ea-b77f-2e728ce88125/f1961_33-part_02-x_pol-ort_texture-150k-2048-medium.glb)
- [F1930.54a-b](https://asia.si.edu/explore-art-culture/collections/search/edanmdm%3Afsg_F1930.54a-b/) · fangyi · [GLB 1](https://smithsonian-open-access.s3.amazonaws.com/3d/d8c62f94-4ebc-11ea-b77f-2e728ce88125/f1930_54-part_01-smartscan-fixed-textured-150k-2048-medium.glb) / [GLB 2](https://smithsonian-open-access.s3.amazonaws.com/3d/d8c62f94-4ebc-11ea-b77f-2e728ce88125/f1930_54-part_02-smartscan-fixed-textured-150k-2048-medium.glb)
- [F1923.15](https://asia.si.edu/explore-art-culture/collections/search/edanmdm%3Afsg_F1923.15/) · cosmic · [GLB 1](https://smithsonian-open-access.s3.amazonaws.com/3d/d8c62be8-4ebc-11ea-b77f-2e728ce88125/cosmic-buddha-laser-scan-150k-2048-medium.glb)

Medium Web3D derivatives were decoded, aligned using the Voyager scene transforms, scaled to meters and repacked with glTF Transform and Meshopt. The separately scanned lid and body share one GLB for each bronze. Display scale is normalized for viewing. Previews are Three.js renders.

## Provincial digital galleries

The `shandong-museum` and `shaanxi-history-museum` directories are independent digital galleries themed around Jinan and Xi'an. They reuse the CC0 images and models documented above. The named institutions do not hold, endorse or curate these objects; each work's `source` field and viewing text point to the actual Smithsonian record.

## More Chinese objects from The Met

The WebP files `44805`, `52573`, `50229`, `52681`, `49384` and `44774` are resized conversions of The Met Open Access images marked public domain (CC0). Each filename is the Met object ID; the exact record is linked in that work's `source` field. Titles, selection and viewing prompts are independent editorial work, not museum text.

## Rijksmuseum (Amsterdam)

The `rijks-*.webp` files in `public/art` are resized conversions of public-domain images obtained through the [Rijksmuseum Data Services](https://data.rijksmuseum.nl/) and IIIF endpoints. Under the Rijksmuseum Information and Data Policy, museum-held rights over digital surrogates and metadata of public-domain holdings are waived under CC0 1.0 alongside the Public Domain Mark 1.0.

## National Gallery of Art (Washington, DC)

The `nga-*.webp` files (`50724`, `1236`, `61379`) are resized conversions of public-domain images served via [National Gallery of Art Open Access](https://www.nga.gov/open-access-images.html) (`api.nga.gov` IIIF), made available under CC0-1.0.

## The J. Paul Getty Museum (Los Angeles)

The `getty-*.webp` files (`103JNH`, `103RK8`, `103QTP`) are resized conversions of images released under CC0-1.0 through Getty's [Open Content Program](https://www.getty.edu/about/opencontent.html), with each IIIF manifest declaring `creativecommons.org/publicdomain/zero/1.0/`.

## The Cleveland Museum of Art (Cleveland)

The `cma-*.webp` files (`1942.647`, `1960.81`, `1976.2`, `1961.421.1`, `1997.89`, `1964.371.9`, `1957.359`) are resized conversions of images marked `CC0` in the [Cleveland Museum of Art Open Access API](https://openaccess-api.clevelandart.org/).

## National Palace Museum (Taipei)

The `npm-*.webp` files are resized conversions of images published through the National Palace Museum Open Data API (`https://odapi.npm.gov.tw/data/open/api/v1/digitalCollection/...`, listed on data.gov.tw datasets 169459, 169551, 169561, 169562 and 169550). Under the museum's Open Data image and text terms, low-resolution images are released under CC0 1.0 and mid-resolution images under CC BY 4.0. The exhibition selections and viewing prompts are independent editorial work; the museum does not endorse this project.

Because the NPM image endpoint returned HTTP 403 from the build environment, files were retrieved from Wikimedia Commons copies whose source fields point to the same NPM records; each file's Commons license (CC0 1.0 or CC BY 4.0) and NPM source record were checked. `npm-li-tang-wind-pines.webp`, `npm-kuai-xue-shi-qing.webp`, `npm-su-shi-cold-food.webp` and `npm-huai-su-autobiography.webp` are cropped to remove museum colour targets, labels or display borders; all files are resized. `npm-mao-gong-ding.webp` is CC BY 4.0 and carries the attribution "The National Palace Museum, Taipei, CC BY 4.0 @ www.npm.gov.tw".

- [宋范寬谿山行旅圖 軸](https://digitalarchive.npm.gov.tw/Collection/Detail/1195?dep=P) (故畫00082600000) · `npm-fan-kuan-travelers.webp` · CC0 1.0
- [宋郭熙早春圖 軸](https://digitalarchive.npm.gov.tw/Collection/Detail/47?dep=P) (故畫00005300000) · `npm-guo-xi-early-spring.webp` · CC0 1.0
- [宋李唐萬壑松風圖 軸](https://digitalarchive.npm.gov.tw/Collection/Detail/33?dep=P) (故畫00089600000) · `npm-li-tang-wind-pines.webp` · CC0 1.0
- [翠玉白菜](https://digitalarchive.npm.gov.tw/Collection/Detail/3?dep=U) (故玉002103N000000000) · `npm-jadeite-cabbage.webp` · CC0 1.0
- [毛公鼎](https://digitalarchive.npm.gov.tw/Collection/Detail/1438?dep=U) (中銅000651N000000000) · `npm-mao-gong-ding.webp` · CC BY 4.0
- [頌壺](https://digitalarchive.npm.gov.tw/Collection/Detail/1458?dep=U) (中銅001888N000000000) · `npm-song-hu.webp` · CC0 1.0
- [汝窯 青瓷蓮花式溫碗](https://digitalarchive.npm.gov.tw/Collection/Detail/35?dep=U) (故瓷016929N000000000) · `npm-ru-lotus-bowl.webp` · CC0 1.0
- [汝窯 青瓷無紋水仙盆](https://digitalarchive.npm.gov.tw/Collection/Detail/34?dep=U) (故瓷017851N000000000) · `npm-ru-narcissus-basin.webp` · CC0 1.0
- [晉王羲之快雪時晴帖 冊](https://digitalarchive.npm.gov.tw/Collection/Detail/19?dep=P) (故書00014100000) · `npm-kuai-xue-shi-qing.webp` · CC0 1.0
- [北宋蘇東坡書黃州寒食詩 卷](https://digitalarchive.npm.gov.tw/Collection/Detail/14714?dep=P) (購書00100100000) · `npm-su-shi-cold-food.webp` · CC0 1.0
- [唐懷素自敘帖 卷](https://digitalarchive.npm.gov.tw/Collection/Detail/14901?dep=P) (故書00006200000) · `npm-huai-su-autobiography.webp` · CC0 1.0

Other Chinese institutions checked during this update (the Palace Museum in Beijing, the National Museum of China, Digital Dunhuang, and M+ in Hong Kong) do not provide CC0 or CC-BY museum image APIs; M+'s CC0 dataset explicitly excludes images. Henan Museum, Shanxi Museum, Hebei Museum, Zhejiang Provincial Museum, Liaoning Provincial Museum, Tianjin Museum, Hubei Provincial Museum, Hunan Museum, Yunnan Provincial Museum, Sichuan Museum, Guangxi Museum, Shanghai Museum, Shandong Museum, Nanjing Museum, Fujian Museum, Jiangxi Provincial Museum, Guangdong Museum, Bangkok National Museum, National Museum (Malaysia), Gansu Provincial Museum, Xinjiang Uygur Autonomous Region Museum and Tibet Museum also lack open CC0/CC-BY image APIs. For those museums, the works added in their directories use CC0 or CC BY 4.0 photographs from Wikimedia Commons, and each `source` field points to an official museum page where available (for a few works it points to the Commons file page, because the official site does not expose a stable public record for them). The official sites publish their own photographs under all-rights-reserved terms, so those were not downloaded or reused. The Changxin Palace Lamp (长信宫灯) of Hebei Museum was not included because only CC BY-SA or CC BY 3.0 photographs were available, which do not meet the project's CC0/CC BY 4.0 policy. Guizhou Provincial Museum was also checked, but Wikimedia Commons only offered CC BY-SA 4.0 or public-domain images for its objects, which do not meet the project's CC0/CC BY 4.0 image policy, so no Guizhou works were added. Qinghai Provincial Museum was also checked: Commons offers only CC BY-SA 2.0/4.0 images (including its exterior), so it was not added. Xinjiang Uygur Autonomous Region Museum has only one CC0 image on Commons (a Sampul tapestry detail); its other collection photos are CC BY-SA or public domain, so only that one work was added. The Shandong Museum placeholder was replaced by its real collection; the Shaanxi "digital gallery" entry remains an independent thematic gallery rather than an official museum collection.

## Henan, Shanxi, Hebei and Zhejiang museums

The `henan-*.webp`, `shanxi-*.webp`, `hebei-*.webp` and `zhejiang-*.webp` files are resized conversions of CC0 photographs from Wikimedia Commons, all by Gary Todd (Gary Lee Todd, Ph.D.). CC0 requires no attribution; the photographer and Commons file pages are listed here for provenance. Selections and viewing prompts are independent editorial work; the museums do not endorse this project.

- Henan Museum:
  - [贾湖骨笛](https://www.chnmus.net/sitesources/hnsbwy/page_pc/bwzl/yyhxzzjd/cpsx/articledeee3377fb384cc384be6d4643476be1.html) · `henan-jiahu-flute.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Early_Peiligang_Culture_Bone_Flute,_Wuyang.jpg) · CC0 1.0
  - [妇好鸮尊](https://www.chnmus.net/sitesources/hnsbwy/page_pc/dzjp/zpjc/qtq/articled2ead74564964302a5b9024fc53da2ad.html) · `henan-fuhao-owl.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Shang_Bronze_Owl_Zun,_Fuhao_Tomb.jpg) · CC0 1.0
  - [玉柄铁剑](https://www.chnmus.net/sitesources/hnsbwy/page_pc/dzjp/zpjc/qt/article8b287ea85edb444c87982f34bed431c6.html) · `henan-jade-sword.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Western_Zhou_Iron_Sword_with_Jade_Handle.jpg) · CC0 1.0
  - [云纹铜禁](https://www.chnmus.net/sitesources/hnsbwy/page_pc/dzjp/zyzb/article492822bf0c494d6a80aa86ba5f7d74e6.html) · `henan-cloud-jin.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Spring_%26_Autumn_Bronze_Jin.jpg) · CC0 1.0
- Shanxi Museum:
  - [龙形觥](https://www.shanximuseum.com.cn/index.php/cms/a/744.html) · `shanxi-dragon-guang.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Shang_Bronze_Dragon-shaped_Guang_(State_Treasure)_01.jpg>) · CC0 1.0
  - [兽形觥](https://www.shanximuseum.com.cn/index.php/cms/a/743.html) · `shanxi-beast-guang.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Shang_Bronze_Guang_01a.jpg) · CC0 1.0
  - [晋侯鸟尊](https://www.shanximuseum.com.cn/cms/a/5424.html) · `shanxi-bird-zun.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Western_Zhou_Bronze_Bird-shaped_Zun_a.jpg) · CC0 1.0
- Hebei Museum:
  - [刘胜金缕玉衣](https://apiwenwu.hebeimuseum.org.cn/news/show/id/151.html) · `hebei-jade-suit.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Western_Han_Jade_Burial_Suit_of_Liu_Sheng_-_a.jpg) · CC0 1.0
  - [错金铜博山炉](https://hebeimuseum.org.cn/shida/shanlu.html) · `hebei-boshan-burner.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Han_Gilt_Inlay_Bronze_Incense_Burner_(11867462003).jpg>) · CC0 1.0
- Zhejiang Provincial Museum:
  - [河姆渡猪纹陶钵](https://www.zhejiangmuseum.com/topic/ydbz/education02.html) · `zhejiang-hemudu-pig.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Hemudu_Culture_Pottery_with_Pig_(16457841673).jpg>) · CC0 1.0
  - [良渚玉琮王](https://www.zhejiangmuseum.com/topic/ydbz/education03.html) · `zhejiang-jade-cong.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Liangzhu_Culture_Jade_Ornament_(Jade_Cong)_Zhejiang_Provincial_Museum,_Wulin_Branch,_West_Lake_Cultural_Square,_Hangzhou,_China.jpg>) · CC0 1.0
  - [越王者旨於睗剑](https://www.zhejiangmuseum.com/topic/ywsd/collection2-1-3.html) · `zhejiang-yue-sword.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Yuyue_People-_Warring_States_Bronze_Sword_of_Zhu_Ji_Yu_Shi,_King_of_the_Yue_越王者旨於睗剑_浙江博物馆.jpg) · CC0 1.0

## Liaoning, Tianjin, Hubei and Hunan museums

The `liaoning-*.webp`, `tianjin-*.webp`, `hubei-*.webp` and `hunan-*.webp` files are resized conversions of photographs from Wikimedia Commons. Most are CC0 (Gary Todd / Gary Lee Todd, Ph.D.; Huangdan2060; Yoohhee1982; 子燮); `hubei-sword-goujian.webp` is CC BY 4.0 by Xiedada05 and carries the attribution "Xiedada05, CC BY 4.0". CC0 requires no attribution; photographers and Commons file pages are listed here for provenance. `liaoning-duck-glass.webp` is cropped to remove a display label, `liaoning-auspicious-cranes.webp` is cropped to the painting portion of the scroll, and `tianjin-lake-mountains-spring.webp` and `tianjin-plum-bamboo.webp` are detail crops from long handscrolls; other files are resized only. Selections and viewing prompts are independent editorial work; the museums do not endorse this project.

- Liaoning Provincial Museum:
  - [玉猪龙](https://lnmuseum.com.cn/#/collect) · `liaoning-jade-pig-dragon.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Hongshan_Culture_Jade_Pig_Dragon_02.jpg) · Gary Todd · CC0 1.0
  - [鸭形玻璃注](https://www.lnww.com.cn/cl_detail/1039531196788031488.html) · `liaoning-duck-glass.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Xianbei_Glass_(14177509113).jpg>) · Gary Todd · CC0 1.0
  - [瑞鹤图](https://zhuanti.mct.gov.cn/lnsbwg2022/detail/7363.html) · `liaoning-auspicious-cranes.webp` · [Commons](https://commons.wikimedia.org/wiki/File:瑞鹤图·宋·赵佶·绢本设色·于辽宁省博物馆藏.jpg) · Yoohhee1982 · CC0 1.0
- Tianjin Museum:
  - [湖山春暖图](https://commons.wikimedia.org/wiki/File:湖山春暖图全图·清·恽寿平·绢本设色·天津博物馆藏.jpg) · `tianjin-lake-mountains-spring.webp` · Yoohhee1982 · CC0 1.0
  - [梅竹双清图](https://commons.wikimedia.org/wiki/File:梅竹双清图卷·清·罗聘·纸本水墨·天津博物馆藏.jpg) · `tianjin-plum-bamboo.webp` · Yoohhee1982 · CC0 1.0
  - [张明山作彩塑](https://commons.wikimedia.org/wiki/File:張明山作棋彩塑.jpg) · `tianjin-clay-figures.webp` · 子燮 · CC0 1.0
- Hubei Provincial Museum:
  - [越王勾践剑](https://www.hbww.org.cn/xwdt/p/12838.html) · `hubei-sword-goujian.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Goujian%27s_Sword_2024-06-21.jpg) · Xiedada05 · CC BY 4.0
  - [曾侯乙编钟](https://m-www.hbww.org.cn/p/7534.html) · `hubei-bells-marquis-yi.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Two_Tone_Set-bells_of_Marquis_Yi_of_Zeng_(10166095374).jpg>) · Gary Todd · CC0 1.0
  - [曾侯乙尊盘](https://www.hbww.org.cn/p/11355.html) · `hubei-zun-pan.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Two_Tone_Set-bells_of_Marquis_Yi_of_Zeng_(10166420833).jpg>) · Gary Todd · CC0 1.0
  - [彩漆木雕鸳鸯形盒](https://m-www.hbww.org.cn/p/5004.html) · `hubei-mandarin-duck-box.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Painted_Lacquered_Wood_Mandarin_Duck-shaped_Case,_Tomb_of_Marquis_Yi_of_Zeng_(10167097453).jpg>) · Gary Todd · CC0 1.0
- Hunan Museum:
  - [素纱襌衣](https://www.hnmuseum.com/en/node/1450) · `hunan-gauze-gown.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Plain_Unlined_Silk_Gauze_Gown,_Hunan_Museum,_picture2.jpg) · Huangdan2060 · CC0 1.0
  - [T形帛画](https://www.hnmuseum.com/en/node/7369) · `hunan-t-silk-painting.webp` · [Commons](https://commons.wikimedia.org/wiki/File:T-shaped_Painting_on_Silk_from_Xin_Zhui%27s_Tomb,_Hunan_Museum,_picture1.jpg) · Huangdan2060 · CC0 1.0
  - [皿方罍](https://web.hnmuseum.com/gallery/node/9984/4) · `hunan-min-fanglei.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Min_Er_Quan_Bronze_Square_Lei,_Shang_dynasty,_Hunan_Museum,_picture4.jpg) · Huangdan2060 · CC0 1.0
  - [象尊](https://www.hnmuseum.com/fr/node/1424) · `hunan-elephant-zun.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Bronze_Zun_with_Elephant_Pattern,_Shang_dynasty,_Hunan_Museum.jpg) · Huangdan2060 · CC0 1.0

## Yunnan, Sichuan and Guangxi museums

The `yunnan-*.webp`, `sichuan-*.webp` and `guangxi-*.webp` files are resized conversions of CC0 photographs by Gary Todd from Wikimedia Commons. CC0 requires no attribution; the photographer and Commons file pages are listed here for provenance. `sichuan-shu-brocade.webp` and `sichuan-song-qin.webp` are cropped to remove display labels or background; other files are resized only. Selections and viewing prompts are independent editorial work; the museums do not endorse this project.

- Yunnan Provincial Museum:
  - [牛虎铜案](https://www.ynmuseum.org/detail/922.html) · `yunnan-ox-tiger-table.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Warring_States_Dian_Bronze_Table_with_Tiger_%26_Oxen_(9965215306).jpg>) · Gary Todd · CC0 1.0
  - [四牛鎏金骑士铜贮贝器](https://ynmuseum.org/detail/1260.html) · `yunnan-cowrie-container.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Western_Han_Dian_Bronze_Cowrie_Container_(9965283143).jpg>) · Gary Todd · CC0 1.0
  - [古滇铜鼓](<https://commons.wikimedia.org/wiki/File:Warring_States_Dian_Bronze_Drum_(9965069574).jpg>) · `yunnan-bronze-drum.webp` · Gary Todd · CC0 1.0
- Sichuan Museum:
  - [东汉陶舞俑](https://www.scmuseum.cn/Visit/Exhibition/ExhibitiomReview/06f19873f9bccc77a9d62f1ca606e051) · `sichuan-pottery-dancer.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Eastern_Han_Pottery_Dancer_(9958336273).jpg>) · Gary Todd · CC0 1.0
  - [蜀锦（茂花锦）](<https://commons.wikimedia.org/wiki/File:Sichuan_(Shu)_Brocade_(9958396875).jpg>) · `sichuan-shu-brocade.webp` · Gary Todd · CC0 1.0
  - [宋琴](https://www.scmuseum.cn/About/News/Common/6479?titlesearch=undefined) · `sichuan-song-qin.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Song_Dynasty_Qin_(9958538023).jpg>) · Gary Todd · CC0 1.0
- Guangxi Museum:
  - [羽纹铜凤灯](https://www.gxmuseum.cn/About/News/MuseumNews/5660?detailpage=8) · `guangxi-phoenix-lamp.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Western_Han_Bronze_Phoenix-shaped_Lamp.jpg) · Gary Todd · CC0 1.0
  - [西汉铜鼓](https://commons.wikimedia.org/wiki/File:Western_Han_Bronze_Drum_2b.jpg) · `guangxi-bronze-drum.webp` · Gary Todd · CC0 1.0
  - [战国铜鼎](https://www.gxmuseum.cn/About/News/Notice/2326?detailpage=8) · `guangxi-bronze-ding.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Warring_States_Bronze_Ding,_Guangxi_1.jpg) · Gary Todd · CC0 1.0

## Shanghai, Shandong, Nanjing and Fujian museums

The `shanghai-*.webp`, `shandong-*.webp`, `nanjing-*.webp` and `fujian-*.webp` files are resized conversions of CC0 photographs by Gary Todd from Wikimedia Commons. CC0 requires no attribution; the photographer and Commons file pages are listed here for provenance. `fujian-neolithic-gui.webp` is cropped to remove a display label; other files are resized only. Selections and viewing prompts are independent editorial work; the museums do not endorse this project. For the Min Kingdom pottery figure from Liu Hua's tomb, the official provincial page was not reachable over HTTPS, so the `source` field points to the Commons file page.

- Shanghai Museum:
  - [母癸甗](https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00000578) · `shanghai-mu-gui-yan.webp` · [Commons](https://commons.wikimedia.org/wiki/File:母癸甗_上海博物馆_01.jpg) · Gary Todd · CC0 1.0
  - [甲簋](https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/CI00000545) · `shanghai-jia-gui.webp` · [Commons](https://commons.wikimedia.org/wiki/File:甲簋_上海博物馆_01.jpg) · Gary Todd · CC0 1.0
  - [“见日之光”镜](https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00000342) · `shanghai-ri-guang-mirror.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Western_Han_%22Transparent%22_Bronze_Mirror_见日之光铜镜_上海博物馆.jpg) · Gary Todd · CC0 1.0
- Shandong Museum:
  - [东平汉墓壁画](https://www.sdmuseum.com/art/2022/8/22/art_271703_286.html) · `shandong-dongping-mural.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Dong_Ping_Han_Tomb_Mural_(10130137136).jpg>) · Gary Todd · CC0 1.0
  - [商代甲骨](https://www.sdmuseum.com/col/col271703/index.html) · `shandong-oracle-bone.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Shang_Oracle_Bone_(10127432215).jpg>) · Gary Todd · CC0 1.0
  - [明鲁王朱檀墓木俑](https://www.sdmuseum.com/art/2022/8/29/art_283022_164.html) · `shandong-ming-prince-figurine.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Pageantry_Figurine,_Tomb_of_Ming_Prince_Zhu_Tan_(10144367464).jpg>) · Gary Todd · CC0 1.0
- Nanjing Museum:
  - [竹林七贤与荣启期砖画](https://www.njmuseum.org.cn/zh/newsDetails?id=337869) · `nanjing-seven-sages-brick.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Southern_Dynasty_Brick_Mural_(10152446165).jpg>) · Gary Todd · CC0 1.0
  - [唐三彩双鱼瓶](https://www.njmuseum.org.cn/en/collectionDetails?id=433) · `nanjing-sancai-fish-vase.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Tang_Sancai_Fish_Vase_(10152527493).jpg>) · Gary Todd · CC0 1.0
  - [清嘉庆十八年赐和硕智亲王金册](https://www.njmuseum.com/zh/collectionDetails?id=211) · `nanjing-gold-book.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Qing_Gold_Book_to_Wife_of_Prince_(10152023774).jpg>) · Gary Todd · CC0 1.0
- Fujian Museum:
  - [新石器时代磨光细泥灰陶簋](https://www.fjbwy.com/collect/detail?id=8352) · `fujian-neolithic-gui.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Fujian_Neolithic_Pottery_Gui_(33674429775).jpg>) · Gary Todd · CC0 1.0
  - [五代闽国刘华墓陶俑](<https://commons.wikimedia.org/wiki/File:Min_Kingdom_Pottery_Figure,_Liuhua_Tomb,_930_AD_(33294121210).jpg>) · `fujian-min-figurine.webp` · Gary Todd · CC0 1.0
  - [五代闽国铜鎏金王延翰狮子炉](https://www.fjbwy.com/collect/detail?id=8388) · `fujian-lion-incense-burner.webp` · [Commons](https://commons.wikimedia.org/wiki/File:“闽王王延翰”铭铜鎏金狮形香炉.png) · CC0 1.0

## Jiangxi, Guangdong, Bangkok and Malaysia museums

The `jiangxi-*.webp`, `guangdong-*.webp`, `bangkok-*.webp` and `malaysia-*.webp` files are resized conversions of photographs from Wikimedia Commons. Most are CC0 (Gary Todd / Gary Lee Todd, Ph.D.; Augusthaiho; Iudexvivorum; Index Librorum Permissorum; Wiki Farazi); `bangkok-buddha-sihing.webp` is CC BY 4.0 by Supanut Arunoprayote and carries the attribution "Supanut Arunoprayote, CC BY 4.0". CC0 requires no attribution; photographers and Commons file pages are listed here for provenance. `guangdong-inkstone.webp` is cropped to remove the white foreground; other files are resized only. Selections and viewing prompts are independent editorial work; the museums do not endorse this project.

For Bangkok National Museum, the official Fine Arts Department site does not expose stable object pages, so the `source` fields point to the Commons file pages. For National Museum (Malaysia), permanent-collection photographs on Commons are CC BY-SA or CC BY 2.0/3.0 (not allowed by this project), so the three works come from the 2024 Raja Kita special exhibition at the Department of Museums Malaysia; the official exhibition page is https://www.muziumnegara.gov.my/index.php/en/node/682. Guangdong Museum has only two CC0 object photographs available (the 千金猴王砚 and 金漆木雕大神龛); 信宜铜盉 and other treasures are only CC BY-SA 4.0, so they were not added.

- Jiangxi Provincial Museum:
  - [伏鸟双尾青铜虎](https://www.jxmuseum.cn/collection/ztsc/qtq/12dae6435192788a8cf3799a557337a3/35aa3682eff5494aa24fd5b56518e24f) · `jiangxi-two-tail-tiger.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Shang_Bronze_2-Tail_Tiger_(31604454555).jpg>) · Gary Todd · CC0 1.0
  - [双面神人青铜头像](https://www.jxmuseum.cn/Collection/Details/66e42b29-6d72-46aa-b26d-23d87e83a6d8) · `jiangxi-double-faced-head.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Shang_Bronze_Head_of_Immortal_(31604342975).jpg>) · Gary Todd · CC0 1.0
  - [雁鱼青铜釭灯](https://www.jxmuseum.cn/news/snews/8fb677ad94ab46ad84bb6ee0d9116623) · `jiangxi-goose-fish-lamp.webp` · [Commons](<https://commons.wikimedia.org/wiki/File:Western_Han_Bronze_Goose_Lamp_(31611278175).jpg>) · Gary Todd · CC0 1.0
- Guangdong Museum:
  - [千金猴王砚](https://www.gdmuseum.org.cn/cn/col49/148231) · `guangdong-inkstone.webp` · [Commons](https://commons.wikimedia.org/wiki/File:千金猴王砚04898.jpg) · Augusthaiho · CC0 1.0
  - [金漆木雕大神龛](https://www.gdmuseum.com/wwzscb/col717/index) · `guangdong-shrine.webp` · [Commons](https://commons.wikimedia.org/wiki/File:永庆堂04897.jpg) · Augusthaiho · CC0 1.0
- Bangkok National Museum:
  - [帕佛钦佛像（Phra Phuttha Sihing）](https://commons.wikimedia.org/wiki/File:Phra_Phuttha_Sihing,_Bangkok.jpg) · `bangkok-buddha-sihing.webp` · Supanut Arunoprayote · CC BY 4.0
  - [兰甘亨碑铭](<https://commons.wikimedia.org/wiki/File:Bangkok_National_Museum_-_2017-04-22_(006).jpg>) · `bangkok-ram-khamhaeng.webp` · Iudexvivorum · CC0 1.0
  - [泰国王家葬礼车](<https://commons.wikimedia.org/wiki/File:Bangkok_National_Museum_2018-12-21_(30).jpg>) · `bangkok-funeral-chariot.webp` · Index Librorum Permissorum · CC0 1.0
- National Museum (Malaysia):
  - [诺巴特宫廷铜锣](<https://commons.wikimedia.org/wiki/File:Gong_(for_nobat)_at_Pameran_Raja_Kita_in_conjunction_with_the_coronation_of_Ibrahim_Iskandar_of_Johor_as_Yang_di-Pertuan_Agong_XVII_20240901_124223.jpg>) · `malaysia-nobat-gong.webp` · Wiki Farazi · CC0 1.0
  - [宇宙权杖（Cogan Alam）](<https://commons.wikimedia.org/wiki/File:Sceptre_of_The_Universe_(cogan_alam)_of_Yang_di-Pertuan_Agong_at_Pameran_Raja_Kita_in_conjunction_with_the_coronation_of_Ibrahim_Iskandar_of_Johor_as_Yang_di-Pertuan_Agong_XVII_20240901_124042.jpg>) · `malaysia-cogan-alam.webp` · Wiki Farazi · CC0 1.0
  - [仪仗权杖（Cokmar）](<https://commons.wikimedia.org/wiki/File:Maces_(cokmar)_of_Yang_di-Pertuan_Agong_at_Pameran_Raja_Kita_in_conjunction_with_the_coronation_of_Ibrahim_Iskandar_of_Johor_as_Yang_di-Pertuan_Agong_XVII_20240901_124145.jpg>) · `malaysia-cokmar.webp` · Wiki Farazi · CC0 1.0

## Gansu, Xinjiang and Tibet museums

The `gansu-*.webp`, `xinjiang-*.webp` and `tibet-*.webp` files are resized conversions of CC0 photographs from Wikimedia Commons, all by Gary Todd (Gary Lee Todd, Ph.D.) except `xinjiang-dayuan-warrior.webp` (Commons file page, CC0 1.0). CC0 requires no attribution; photographers and Commons file pages are listed here for provenance. Selections and viewing prompts are independent editorial work; the museums do not endorse this project. Official museum sites do not expose stable public object pages for these works, so the `source` fields point to the Commons file pages. The 人头形器口彩陶瓶 and other iconic Gansu works were not added because only CC BY-SA 4.0 photographs were available.

- Gansu Provincial Museum:
  - [铜奔马](<https://commons.wikimedia.org/wiki/File:Eastern_Han_Bronze_Galloping_Horse_(10095294965).jpg>) · `gansu-galloping-horse.webp` · Gary Todd · CC0 1.0
  - [铜车马仪仗队](<https://commons.wikimedia.org/wiki/File:Eastern_Han_Bronze_Wagons_%26_Guard_(10094540144).jpg>) · `gansu-chariot-procession.webp` · Gary Todd · CC0 1.0
  - [马家窑文化彩陶罐](<https://commons.wikimedia.org/wiki/File:Majiayao_Period_Pottery_(10096709006).jpg>) · `gansu-majiayao-pottery.webp` · Gary Todd · CC0 1.0
  - [西域使者计簿木简](<https://commons.wikimedia.org/wiki/File:Western_Han_Wood_Slip_(10095427235).jpg>) · `gansu-han-wood-slip.webp` · Gary Todd · CC0 1.0
- Xinjiang Uygur Autonomous Region Museum:
  - [山普鲁饰毯：大宛武士（局部）](https://commons.wikimedia.org/wiki/File:Dayuan_Warrior.jpg) · `xinjiang-dayuan-warrior.webp` · CC0 1.0
- Tibet Museum:
  - [大元帝师统领诸国僧尼中兴释教之印](https://commons.wikimedia.org/wiki/File:Yuan_Jade_Seal_00.jpg) · `tibet-yuan-jade-seal.webp` · Gary Todd · CC0 1.0
  - [明代玉印](https://commons.wikimedia.org/wiki/File:Ming_Jade_Seal_04.jpg) · `tibet-ming-jade-seal.webp` · Gary Todd · CC0 1.0
  - [明永乐青花执壶](https://commons.wikimedia.org/wiki/File:Ming_Porcelain,_Yongle_Reign_09.jpg) · `tibet-yongle-ewer.webp` · Gary Todd · CC0 1.0
  - [清乾隆黄地青花缠枝花卉碗](https://commons.wikimedia.org/wiki/File:Qing_Porcelain,_Qianlong_Reign_78.jpg) · `tibet-qianlong-bowl.webp` · Gary Todd · CC0 1.0

## Imagined interiors

The jade, Nile and salon backdrops in public/rooms are original AI-generated settings made using OpenAI image generation for OpenMuseum. They do not document actual galleries. The museum CC0 notices do not apply to the backdrops.

## 2026 open-access expansion

The galleries added in the 2026 expansion follow the same rules as the rest of the collection: only CC0-1.0 or CC BY 4.0 images are redistributed, all images are resized and converted to WebP, and every title, viewing prompt and selection is independent editorial work not endorsed by the museums named. Many entries are photographs taken in museum galleries by visitors or Wikimedia contributors rather than museum studio photography; where an exhibition uses a photograph of museum architecture, a gallery display or an exhibition view rather than an isolated collection object, the work's title, creator line and prompt say so. Official museum websites publish most of their photographs under all-rights-reserved terms and were not copied.

### Official open APIs used

- **Smithsonian Open Access API** (`https://api.si.edu/openaccess/api/v1.0/`): the 1903 Wright Flyer and the Spirit of St. Louis at the National Air and Space Museum (NASM) use CC0 images and records returned by the API. Access with the public `DEMO_KEY` is rate-limited; further Smithsonian entries therefore use CC0 / CC BY 4.0 Wikimedia Commons photographs.
- **ColBase API** (`https://colbase.nich.go.jp/colbaseapi/v2/collection_items/`), National Institutes for Cultural Heritage, Japan: Tokyo National Museum and Kyoto National Museum entries use the official API's image files and metadata. ColBase's terms of use (https://colbase.nich.go.jp/pages/term?locale=en) allow reproduction, public transmission, adaptation and commercial use with attribution, and Japan Search classifies ColBase contents as CC BY; in this project they are recorded as CC BY 4.0 with the attribution "National Institutes for Cultural Heritage, ColBase (https://colbase.nich.go.jp/), CC BY 4.0".
- The Art Institute of Chicago publishes a CC0 Open Access API, but `api.artic.edu` returned HTTP 403 from this build environment, so the Art Institute entry uses CC BY 4.0 Wikimedia Commons photographs of collection objects by Mark Landon. The V&A collections API was consulted, but its image terms are not stated as CC0 or CC BY 4.0 on the developer pages, so the V&A entry uses CC0 Wikimedia Commons photographs instead. Other public APIs checked during this update either require keys, were unreachable from this environment, or do not expose CC0 / CC BY 4.0 images.

#### National Air and Space Museum (nasm)

- [1903 Wright Flyer](https://n2t.net/ark:/65665/nv9aa91e7c2-85b2-4904-aff0-d990694b6f1d) · `nasm-1903-wright-flyer.webp` · CC0 1.0
- [Spirit of St. Louis](https://n2t.net/ark:/65665/nv902b19e41-7d71-4e71-999a-957595426799) · `nasm-spirit-of-st-louis.webp` · CC0 1.0

#### Tokyo National Museum (tokyo-national)

- [Cypress Trees](https://colbase.nich.go.jp/collection_items/tnm/A-1069?locale=en) · `tokyo-national-cypress-trees.webp` · CC BY 4.0 · attribution: National Institutes for Cultural Heritage, ColBase (https://colbase.nich.go.jp/), CC BY 4.0
- [Balloon Flowers with a Dragonfly](https://colbase.nich.go.jp/collection_items/tnm/A-10569-2782?locale=en) · `tokyo-national-hokusai-balloon-flowers.webp` · CC BY 4.0 · attribution: National Institutes for Cultural Heritage, ColBase (https://colbase.nich.go.jp/), CC BY 4.0

#### Kyoto National Museum (kyoto-national)

- [Waterfowls in Lotus Pond](https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B2261?locale=en) · `kyoto-national-waterfowls-lotus.webp` · CC BY 4.0 · attribution: National Institutes for Cultural Heritage, ColBase (https://colbase.nich.go.jp/), CC BY 4.0
- [Tiger and Bamboo](https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B2539?locale=en) · `kyoto-national-korin-tiger-bamboo.webp` · CC BY 4.0 · attribution: National Institutes for Cultural Heritage, ColBase (https://colbase.nich.go.jp/), CC BY 4.0

### Wikimedia Commons photographs

All files below were obtained from Wikimedia Commons, where their file pages declare CC0 1.0 or CC BY 4.0. CC0 files need no attribution; CC BY 4.0 files carry the attribution shown in the exhibition and in the list below. File links point to the exact Commons record used, and each image was resized and converted to WebP.

#### Musée du Louvre · 卢浮宫 (louvre)

- [Winged Victory of Samothrace](https://commons.wikimedia.org/wiki/File:0_La_Victoire_de_Samothrace_-_Louvre_-_D%C3%A9c_2011.JPG) · `louvre-winged-victory.webp` · CC BY 4.0 · attribution: Jean-Pol GRANDMONT, CC BY 4.0
- [Mona Lisa](https://commons.wikimedia.org/wiki/File:Mona_Lisa_in_the_Louvre.jpg) · `louvre-mona-lisa.webp` · CC0 1.0

#### Musée d'Orsay · 奥赛博物馆 (orsay)

- [Bal du moulin de la Galette](<https://commons.wikimedia.org/wiki/File:Bal_du_moulin_de_la_Galette_(Pierre-Auguste_Renoir)-WUS-07490.jpg>) · `orsay-moulin-galette.webp` · CC0 1.0
- [The Painter's Studio](<https://commons.wikimedia.org/wiki/File:The_Painter's_Studio_(Gustave_Courbet)_(Mus%C3%A9e_d'Orsay)-WUS-07447.jpg>) · `orsay-painters-studio.webp` · CC0 1.0

#### Centre Pompidou · 蓬皮杜中心 (pompidou)

- [La Blouse roumaine](https://commons.wikimedia.org/wiki/File:La_Blouse_roumaine.jpg) · `pompidou-blouse-roumaine.webp` · CC0 1.0
- [Woman with Mirror](https://commons.wikimedia.org/wiki/File:Centre_Pompidou_Femme_au_miroir_Ernst_Ludwig_Kirchner.jpg) · `pompidou-woman-mirror.webp` · CC0 1.0

#### Palace of Versailles · 凡尔赛宫 (versailles)

- [The Moroccan Ambassadors at Versailles](https://commons.wikimedia.org/wiki/File:Les_ambassadeurs_marocains_Mohammed_Temim_Titouani_et_Ali_Maaninou_-_Peinture_d'Antoine_Coypel_au_Ch%C3%A2teau_de_Versailles.jpg) · `versailles-moroccan-ambassadors.webp` · CC BY 4.0 · attribution: Ismael zniber, CC BY 4.0
- [Louis XIV Chandelier](https://commons.wikimedia.org/wiki/File:0_Versailles_mus%C3%A9e_de_l'Histoire_de_France_-_Lustre_Louis_XIV_-_Salle_des_gardes.JPG) · `versailles-louis-xiv-chandelier.webp` · CC BY 4.0 · attribution: Jean-Pol GRANDMONT, CC BY 4.0

#### The British Museum · 大英博物馆 (british-museum)

- [The Rosetta Stone](https://commons.wikimedia.org/wiki/File:Rosetta_Stone%2C_British_Museum.jpg) · `british-museum-rosetta-stone.webp` · CC BY 4.0 · attribution: APK, CC BY 4.0
- [The Cyrus Cylinder](https://commons.wikimedia.org/wiki/File:Kyros-Zylinder_Cyrus_Cylinder_im_British_Museum_in_London_Mohammad_Nemat_Zadeh.jpg) · `british-museum-cyrus-cylinder.webp` · CC0 1.0
- [The Lycurgus Cup](https://commons.wikimedia.org/wiki/File:British_Museum_The_Lycurgus_Cup_07_15022019_4359.jpg) · `british-museum-lycurgus-cup.webp` · CC0 1.0

#### The National Gallery · 英国国家美术馆 (national-gallery-london)

- [A Shipwreck in Stormy Seas](<https://commons.wikimedia.org/wiki/File:Claude-Joseph_Vernet_-_A_Shipwreck_in_Stormy_Seas_(Temp%C3%AAte)_-_c_1773_-_National_Gallery_UKFXD.jpg>) · `national-gallery-london-shipwreck.webp` · CC0 1.0
- [A Bouquet of Flowers in a Clay Vase](https://commons.wikimedia.org/wiki/File:Jan_Brueghel_d._%C3%84._-_Bouquet_of_Flowers_in_a_Clay_Vase.jpg) · `national-gallery-london-flower-bouquet.webp` · CC BY 4.0 · attribution: Derbrauni, CC BY 4.0

#### Tate Modern · 泰特现代美术馆 (tate-modern)

- [Fountain](<https://commons.wikimedia.org/wiki/File:Marcel_Duchamp_-_Fontaine%2C_exemplaire_2_%C3%A0_la_Tate_Modern_(2).jpg>) · `tate-modern-fountain.webp` · CC0 1.0
- [Composition C (No. III)](<https://commons.wikimedia.org/wiki/File:Piet_Mondrian_-_Composition_C_(No.III)_with_Red%2C_Yellow_and_Blue%2C_1935.jpg>) · `tate-modern-mondrian-composition-c.webp` · CC0 1.0

#### Tate Britain · 泰特不列颠美术馆 (tate-britain)

- [Albert Einstein](https://commons.wikimedia.org/wiki/File:Albert_Einstein_by_Jacob_Epstein%2C_Tate_Britain_02.jpg) · `tate-britain-einstein.webp` · CC0 1.0
- [Kneeling Figure](https://commons.wikimedia.org/wiki/File:Kneeling_Figure_by_Frank_Dobson%2C_Tate_Britain_01.jpg) · `tate-britain-kneeling-figure.webp` · CC0 1.0

#### Victoria and Albert Museum · 维多利亚与阿尔伯特博物馆 (vam)

- [Minbar for Sultan Qa'itbay](https://commons.wikimedia.org/wiki/File:Minbar_for_Sultan_Qa'itbay%2C_V%26A_South_Kensington_03.jpg) · `vam-minbar-qaitbay.webp` · CC0 1.0
- [Battle Scene](https://commons.wikimedia.org/wiki/File:At_Victoria_and_Albert_Museum_2025_099_-_Battle_Scene_by_Jan_Martszen_de_Jonge.jpg) · `vam-battle-scene.webp` · CC0 1.0

#### Vatican Museums · 梵蒂冈博物馆 (vatican-museums)

- [Ancient Roman Theatre Mask](https://commons.wikimedia.org/wiki/File:Ancient_Roman_theatre_mask%2C_Pio_Clementino_Museum%2C_Vatican_Museums.jpg) · `vatican-museums-theatre-mask.webp` · CC BY 4.0 · attribution: Quentin Lowagie / Klow, CC BY 4.0
- [Sarcophagus of Sennedjem](https://commons.wikimedia.org/wiki/File:Sarcophagus_of_Sennedjem_-_painted_interior_panel_-_Vatican_Museums.jpg) · `vatican-museums-sennedjem-panel.webp` · CC0 1.0

#### Uffizi Galleries · 乌菲兹美术馆 (uffizi)

- [Judith Beheading Holofernes](https://commons.wikimedia.org/wiki/File:Judith_decapitando_a_Holofernes%2C_Artemisia_Gentileschi.jpg) · `uffizi-judith-hoofernes.webp` · CC0 1.0
- [Beata Umiltà Altarpiece](https://commons.wikimedia.org/wiki/File:Lorenzetti%2C_Pietro_-_Beata_Umilt%C3%A0_Altarpiece.jpeg) · `uffizi-beata-umilta-altarpiece.webp` · CC0 1.0

#### Museo del Duomo di Milano · 米兰大教堂博物馆 (duomo-milano)

- [Gian Galeazzo Maria Sforza](<https://commons.wikimedia.org/wiki/File:Gian_Galeazzo_Maria_Sforza%2C_Museo_del_duomo_(Giovanni_Antonio_Amadeo).jpg>) · `duomo-milano-gian-galeazzo.webp` · CC0 1.0
- [Statue of Saint Victor](https://commons.wikimedia.org/wiki/File:Statua_di_San_Vittore_museo_del_Duomo_di_Milano.jpeg) · `duomo-milano-san-vittore.webp` · CC0 1.0

#### Museo del Prado · 普拉多博物馆 (prado)

- [The Fountain of Grace](https://commons.wikimedia.org/wiki/File:La_Fuente_de_la_Gracia.jpg) · `prado-fountain-of-grace.webp` · CC0 1.0
- [Philip II of Spain](<https://commons.wikimedia.org/wiki/File:Felipe_II_-_Leone_Leoni_y_Pompeo_Leoni_-_Museo_del_Prado_(3).jpg>) · `prado-philip-ii-bronze.webp` · CC0 1.0

#### Museu Picasso · 毕加索博物馆 (picasso-barcelona)

- [Inside the Museu Picasso](https://commons.wikimedia.org/wiki/File:Picasso_Museum_on_2024-07-12.jpg) · `picasso-barcelona-museum-interior.webp` · CC BY 4.0 · attribution: TimKicker, CC BY 4.0

#### Van Gogh Museum · 凡·高博物馆 (van-gogh-museum)

- [Self-Portrait as a Painter](https://commons.wikimedia.org/wiki/File:Self_portrait_as_a_painter_-_Vincent_van_Gogh.jpg) · `van-gogh-self-portrait-painter.webp` · CC BY 4.0 · attribution: GoldenArtists, CC BY 4.0
- [Vase with Chinese Asters and Gladioli](https://commons.wikimedia.org/wiki/File:Vase_with_Chinese_asters_and_gladioli_-_Vincent_van_Gogh.jpg) · `van-gogh-asters-gladioli.webp` · CC BY 4.0 · attribution: GoldenArtists, CC BY 4.0

#### Mauritshuis · 莫里茨皇家美术馆 (mauritshuis)

- [Girl with a Pearl Earring](<https://commons.wikimedia.org/wiki/File:Meisje_met_de_Parel_(Johannes_Vermeer%2C_1665).jpg>) · `mauritshuis-girl-pearl-earring.webp` · CC BY 4.0 · attribution: Brian92828, CC BY 4.0

#### Kunsthistorisches Museum · 奥地利艺术史博物馆 (khm)

- [Griffin Aquamanile](https://commons.wikimedia.org/wiki/File:Kunsthistorisches_Museum_09_04_2013_Aquamanile_griffon_B.jpg) · `khm-griffin-aquamanile.webp` · CC0 1.0
- [The Ascension](https://commons.wikimedia.org/wiki/File:Kunsthistorisches_Museum_09_04_2013_Ascension_Ivoire.jpg) · `khm-ascension-ivory.webp` · CC0 1.0

#### Albertina · 阿尔贝蒂娜博物馆 (albertina)

- [Dead Christ](https://commons.wikimedia.org/wiki/File:Albertina_3211_Zuschreibung_Baldung_Leichnam_Christi.jpg) · `albertina-dead-christ.webp` · CC0 1.0

#### State Hermitage Museum · 冬宫 / 艾尔米塔什博物馆 (hermitage)

- [Malachite Vase](https://commons.wikimedia.org/wiki/File:030526-SaintPetersburg-IMG_0342-2.jpg) · `hermitage-malachite-vase.webp` · CC BY 4.0 · attribution: Safa.daneshvar, CC BY 4.0
- [The Malachite Room](https://commons.wikimedia.org/wiki/File:030526-SaintPetersburg-IMG_0411-2.jpg) · `hermitage-malachite-room.webp` · CC BY 4.0 · attribution: Safa.daneshvar, CC BY 4.0

#### State Russian Museum · 俄罗斯博物馆 (russian-museum)

- [Imperial Museum of Fine Arts, Exterior](https://commons.wikimedia.org/wiki/File:Imperial_Museum_of_Fine_Arts%2C_St._Petersburg%2C_Russia._Wood_e_Wellcome_V0012816.jpg) · `russian-museum-engraving-exterior.webp` · CC BY 4.0 · attribution: Wellcome Collection, CC BY 4.0
- [Imperial Museum of Fine Arts, Interior](https://commons.wikimedia.org/wiki/File:Imperial_Museum_of_Fine_Arts%2C_St._Petersburg%2C_Russia%3B_interi_Wellcome_V0012817.jpg) · `russian-museum-engraving-interior.webp` · CC BY 4.0 · attribution: Wellcome Collection, CC BY 4.0

#### Tretyakov Gallery · 特列季亚科夫美术馆 (tretyakov)

- [Repin in the New Tretyakov Gallery](https://commons.wikimedia.org/wiki/File:20190516_Repin_in_new_Tretyakov_gallery_03.jpg) · `tretyakov-repin-exhibition.webp` · CC BY 4.0 · attribution: Sergey A., CC BY 4.0

#### Pushkin State Museum of Fine Arts · 普希金造型艺术博物馆 (pushkin)

- [Eve](https://commons.wikimedia.org/wiki/File:'Eve'_by_Auguste_Rodin%2C_1881%2C_marble%2C_Pushkin_Museum.JPG) · `pushkin-rodin-eve.webp` · CC0 1.0
- [Dance with Veil](https://commons.wikimedia.org/wiki/File:'Dance_with_Veil'_by_%C3%89mile-Antoine_Bourdelle%2C_Pushkin_Museum.JPG) · `pushkin-bourdelle-dance-veil.webp` · CC0 1.0

#### Staatliche Museen zu Berlin · 柏林国立博物馆群 (smb)

- [Head of Puzur-Ishtar (detail)](https://commons.wikimedia.org/wiki/File:Beard_curls_of_the_head_of_Puzur-Ishtar%2C_prince_or_governor_of_Mari%2C_late_3rd_millennium_BC%2C_diorite%2C_VA_8748%2C_from_Babylon%2C_Pergamon_Museum%2C_Berlin.jpg) · `smb-puzur-ishtar-beard.webp` · CC0 1.0
- [Relief of Ashurnasirpal II](<https://commons.wikimedia.org/wiki/File:Detail_of_a_relief_with_Ashurnasirpal_II%2C_favorite_of_the_gods%2C_9th_century_BC%2C_alabaster%2C_from_Kalhu_aka_Nimrud_(Iraq)%2C_purchase_1855%2C_VA_950%2C_Pergamon_Museum_(01).jpg>) · `smb-ashurnasirpal-relief.webp` · CC0 1.0

#### Alte Pinakothek · 旧美术馆 / 新美术馆 (pinakothek)

- [Madonna in a Garland of Flowers](https://commons.wikimedia.org/wiki/File:Madonna_in_a_Garland_of_Flowers_-_Peter_Paul_Rubens.jpg) · `pinakothek-rubens-madonna-garland.webp` · CC BY 4.0 · attribution: GoldenArtists, CC BY 4.0
- [Madonna and Child with the Infant St John](https://commons.wikimedia.org/wiki/File:Madonna_and_Child_with_Child_St_John_-_Anthony_van_Dyck.jpg) · `pinakothek-vandyck-madonna-child.webp` · CC BY 4.0 · attribution: GoldenArtists, CC BY 4.0

#### Swiss National Museum · 瑞士国立博物馆 (swiss-national-museum)

- [Swiss National Museum by the Limmat](https://commons.wikimedia.org/wiki/File:Landesmuseum_Z%C3%BCrich_from_Neum%C3%BChlequai_Z%C3%BCrich_2022-09-24_01.jpg) · `swiss-national-museum-building.webp` · CC0 1.0
- [Globe of St. Gall (detail)](https://commons.wikimedia.org/wiki/File:St._Galler_Globus_-_Landesmuseum_Zurich_8.jpg) · `swiss-national-museum-st-gallen-globe.webp` · CC0 1.0

#### Royal Museums of Fine Arts of Belgium · 比利时皇家美术馆 (belgium-fine-arts)

- [The Open-Air Picnic](<https://commons.wikimedia.org/wiki/File:Hieronymus_van_der_Meij_(attr.)%2C_The_Open-Air_Picnic.jpg>) · `belgium-open-air-picnic.webp` · CC0 1.0
- [Cavalry Combat Between Christians and Turks](https://commons.wikimedia.org/wiki/File:Dirk_Stoop%2C_Cavalry_Combat_Between_Christians_and_Turks.jpg) · `belgium-cavalry-combat.webp` · CC0 1.0

#### American Museum of Natural History · 美国自然历史博物馆 (amnh)

- [Moche Bottle in Snail Form](https://commons.wikimedia.org/wiki/File:Bottle_in_snail_form_-_Moche_pottery_in_the_American_Museum_of_Natural_History_-.JPG) · `amnh-moche-snail-bottle.webp` · CC0 1.0
- [Feathered Cape from Hawaiʻi](https://commons.wikimedia.org/wiki/File:Feathered_cape_from_Hawaii%2C_19th_century%2C_American_Museum_of_Natural_History.jpg) · `amnh-hawaiian-feathered-cape.webp` · CC0 1.0

#### The Museum of Modern Art · 现代艺术博物馆 MoMA (moma)

- [Caryatid](https://commons.wikimedia.org/wiki/File:Caryatid_by_Amedeo_Modigliani%2C_c._1914%2C_limestone%2C_Museum_of_Modern_Art.JPG) · `moma-modigliani-caryatid.webp` · CC0 1.0

#### Solomon R. Guggenheim Museum · 古根海姆博物馆 (guggenheim)

- [Solomon R. Guggenheim Museum](<https://commons.wikimedia.org/wiki/File:Frank_Lloyd_Wright_-_New_York%2C_NY_-_Solomon_R._Guggenheim_Museum_(A).jpg>) · `guggenheim-building.webp` · CC BY 4.0 · attribution: Bmzuckerman, CC BY 4.0

#### Whitney Museum of American Art · 惠特尼美术馆 (whitney)

- [The Old Bars, Dogtown](https://commons.wikimedia.org/wiki/File:The_Old_Bars%2C_Dogtown_by_Marsden_Hartley%2C_1936%2C_Whitney_Museum_of_American_Art.jpg) · `whitney-hartley-old-bars.webp` · CC0 1.0
- [Whitney Museum of American Art](https://commons.wikimedia.org/wiki/File:Whitney_Museum_of_American_Art_August_2024.jpg) · `whitney-museum-building.webp` · CC BY 4.0 · attribution: Kidfly182, CC BY 4.0

#### The Frick Collection · 弗里克收藏馆 (frick)

- [Cologne, the Arrival of a Packet Boat in the Evening](https://commons.wikimedia.org/wiki/File:Joseph_Mallord_William_Turner_-_Cologne%2C_the_Arrival_of_a_Packet_Boat_in_the_Evening_-_c_1826_-_The_Frick_Collection.jpg) · `frick-turner-cologne.webp` · CC0 1.0
- [Drinkers before the Fireplace](https://commons.wikimedia.org/wiki/File:Hendrik_van_der_Burgh_-_Drinkers_before_the_Fireplace_-_c_1660_-_The_Frick_Collection.jpg) · `frick-drinkers-fireplace.webp` · CC0 1.0

#### National Museum of Natural History · 国家自然历史博物馆 (nmnh)

- [The Hope Diamond](<https://commons.wikimedia.org/wiki/File:Hope_Diamond%2C_45.52_Carats%2C_South_Africa_(10436497285).jpg>) · `nmnh-hope-diamond.webp` · CC0 1.0
- [Tyrannosaurus rex](https://commons.wikimedia.org/wiki/File:Tyrannosaurus_rex_at_the_Smithsonian_NMNH.jpg) · `nmnh-tyrannosaurus-rex.webp` · CC0 1.0

#### National Museum of American History · 国家美国历史博物馆 (nmah)

- [Julia Child's Cordon Bleu Diploma](https://commons.wikimedia.org/wiki/File:Cordon_Blue_diploma_for_Julia_Child_-_National_Museum_of_American_History_-_DSC06120.JPG) · `nmah-julia-child-diploma.webp` · CC0 1.0
- [National Museum of American History](https://commons.wikimedia.org/wiki/File:National_Museum_of_American_History-_Kenneth_E._Behring_Center.jpg) · `nmah-museum-building.webp` · CC0 1.0

#### National Museum of African Art · 国家非洲艺术博物馆 (nmafa)

- [Moroccan Kaftan](<https://commons.wikimedia.org/wiki/File:Moroccan_Kaftan%2C_National_Museum_of_African_Art_(1).jpg>) · `nmafa-moroccan-kaftan.webp` · CC0 1.0
- [National Museum of African Art](https://commons.wikimedia.org/wiki/File:National_Museum_of_African_Art_-_Washington%2C_D.C.jpg) · `nmafa-museum-building.webp` · CC BY 4.0 · attribution: APK, CC BY 4.0

#### National Museum of the American Indian · 国家印第安人博物馆 (nmai)

- [Xipe Totec](https://commons.wikimedia.org/wiki/File:Xipe_Totec_Tepean_Front.jpg) · `nmai-xipe-totec.webp` · CC BY 4.0 · attribution: George Gustav Heye Center, CC BY 4.0
- [National Museum of the American Indian](<https://commons.wikimedia.org/wiki/File:Exotic_Styles_(Organic)_-_Washington%2C_DC_-_National_Museum_of_the_American_Indian_(2).jpg>) · `nmai-museum-building.webp` · CC BY 4.0 · attribution: Bmzuckerman, CC BY 4.0

#### United States Holocaust Memorial Museum · 美国大屠杀纪念馆 (ushmm)

- [Diary Drawing: Berga, 1945](<https://commons.wikimedia.org/wiki/File:Diary_drawings_by_Holocaust_survivor_Anthony_Acevedo_depicting_American_POWs'_slave_labor_at_Berga_(1945).png>) · `ushmm-acevedo-diary-drawing.webp` · CC0 1.0
- [Allach Porcelain Figurine](https://commons.wikimedia.org/wiki/File:Allach_SS_factory_porcelain_figurine_1.jpg) · `ushmm-allach-porcelain-figurine.webp` · CC BY 4.0 · attribution: Michael McConville, CC BY 4.0

#### Field Museum of Natural History · 菲尔德自然历史博物馆 (field-museum)

- [Dunkleosteus terrelli Skull](https://commons.wikimedia.org/wiki/File:Dunkleosteus_terrelli_skull.jpg) · `field-dunkleosteus-skull.webp` · CC BY 4.0 · attribution: Neptuniandude, CC BY 4.0
- [Bronze Sword](https://commons.wikimedia.org/wiki/File:Bronze_sword_-_FMNH_227549.jpg) · `field-bronze-sword.webp` · CC BY 4.0 · attribution: CryolophosaurusEllioti, CC BY 4.0

#### Art Institute of Chicago · 芝加哥艺术博物馆 (artic)

- [Macedonian Bronze Helmet](<https://commons.wikimedia.org/wiki/File:Macedonian_bronze_helmet_(Chicago%2C_Art_Inst_1978.297)_01.jpg>) · `artic-macedonian-helmet.webp` · CC BY 4.0 · attribution: Mark Landon ( User:Choliamb ), CC BY 4.0
- [Head of Hadrian](<https://commons.wikimedia.org/wiki/File:Head_of_Hadrian_(Chicago%2C_Art_Inst_1979.350)_01.jpg>) · `artic-head-of-hadrian.webp` · CC BY 4.0 · attribution: Mark Landon ( User:Choliamb ), CC BY 4.0

#### Los Angeles County Museum of Art · 洛杉矶郡艺术博物馆 LACMA (lacma)

- [Agni, God of Fire](https://commons.wikimedia.org/wiki/File:9th_century_Agni_god_sculpture_LACMA_collection.jpg) · `lacma-agni-god.webp` · CC0 1.0
- [Owl-Chimera](https://commons.wikimedia.org/wiki/File:'Owl-Chimera'_by_Jean_D%C3%A9sir%C3%A9_Ringel_d'Illzach%2C_enameled_stoneware%2C_1905.JPG) · `lacma-owl-chimera.webp` · CC0 1.0

#### Museum of Fine Arts, Boston · 波士顿美术博物馆 (mfa-boston)

- [The Entombment](<https://commons.wikimedia.org/wiki/File:%22La_Mise_au_tombeau%22%2C_Mathieu_Le_Nain%2C_vers_1646-1648._Boston%2C_Museum_of_Fine_Arts._(36125674841).jpg>) · `mfa-boston-mise-au-tombeau.webp` · CC0 1.0
- [Haggadah](https://commons.wikimedia.org/wiki/File:Haggadah_by_Arthur_Skyk%2C_ink_on_vellum%2C_1940%2C_Museum_of_Fine_Arts%2C_Boston.jpg) · `mfa-boston-haggadah.webp` · CC0 1.0

#### Philadelphia Museum of Art · 费城艺术博物馆 (philadelphia-museum)

- [Philadelphia Museum of Art](https://commons.wikimedia.org/wiki/File:Philadelphia_Museum_of_Art_2016.jpg) · `philadelphia-museum-building.webp` · CC0 1.0
- [Rocky Statue](https://commons.wikimedia.org/wiki/File:9.26.06RockyStatueByLuigiNovi2.jpg) · `philadelphia-rocky-statue.webp` · CC BY 4.0 · attribution: Luigi Novi, CC BY 4.0

#### Asian Art Museum · 旧金山亚洲艺术博物馆 (asian-art-sf)

- [Li Bai Viewing the Waterfall](<https://commons.wikimedia.org/wiki/File:Li_Bai_viewing_the_waterfall_at_Mr._Lu%2C_by_Soami_(d._1525)%2C_Japan%2C_Muromachi_period%2C_approx._1500-1525%2C_hanging_scroll%2C_ink_on_paper_-_Asian_Art_Museum_of_San_Francisco_-_DSC01478.JPG>) · `asian-art-sf-li-bai-waterfall.webp` · CC0 1.0
- [Yixing Teapot in the Shape of a Bamboo Boat](https://commons.wikimedia.org/wiki/File:Teapot_in_the_shape_of_a_bamboo_boat%2C_by_Lu_Wenxia_and_Lu_Jianxing%2C_Yixing_ware%2C_China%2C_earthenware_-_Asian_Art_Museum_-_San_Francisco%2C_CA_-_DSC07325.jpg) · `asian-art-sf-yixing-teapot.webp` · CC0 1.0

#### San Francisco Museum of Modern Art · 旧金山现代艺术博物馆 SFMOMA (sfmoma)

- [Soho Morning](https://commons.wikimedia.org/wiki/File:Soho_Morning%2C_1987.jpg) · `sfmoma-soho-morning.webp` · CC0 1.0
- [Ceiling Cat](https://commons.wikimedia.org/wiki/File:Eva_and_Franco_Mattes%2C_Ceiling_Cat.jpg) · `sfmoma-ceiling-cat.webp` · CC0 1.0

#### Denver Art Museum · 丹佛美术馆 (denver-art)

- [Denver Art Museum, Hamilton Building](https://commons.wikimedia.org/wiki/File:DenverArtMuseum.jpg) · `denver-art-museum-building.webp` · CC0 1.0

#### Kimbell Art Museum · 金贝尔美术馆 (kimbell)

- [Gigaku Mask of the Karura Type](https://commons.wikimedia.org/wiki/File:Gigaku_Mask_of_the_Karura_Type%2C_Nara_period%2C_Kimbell_Art_Museum.JPG) · `kimbell-gigaku-mask.webp` · CC0 1.0
- [Peasant Interior with an Old Flute Player](<https://commons.wikimedia.org/wiki/File:%22Int%C3%A9rieur_paysan_au_vieux_joueur_de_fageolet%22%2C_vers_1642._Kimball_Art_Museum%2C_Fort_Worth._(36035478362).jpg>) · `kimbell-peasant-interior.webp` · CC0 1.0

#### Museum of Fine Arts, Houston · 休斯顿美术馆 (mfah)

- [Matidia as Thalia](https://commons.wikimedia.org/wiki/File:Matidia_as_Thalia_Trajan_Exhibit_MFAH_2025_DSCF1827.jpg) · `mfah-matidia-thalia.webp` · CC BY 4.0 · attribution: Euthman, CC BY 4.0
- [Nancy and Rich Kinder Building](https://commons.wikimedia.org/wiki/File:MFAH_Kinder_A.jpg) · `mfah-kinder-building.webp` · CC0 1.0

#### Royal Ontario Museum · 加拿大皇家安大略博物馆 ROM (rom)

- [Pachycephalosaurus wyomingensis 'Sandy'](https://commons.wikimedia.org/wiki/File:Pachycephalosaurus_wyomingensis_ROM.jpg) · `rom-pachycephalosaurus.webp` · CC BY 4.0 · attribution: IJReid, CC BY 4.0
- [Protoceratops andrewsi](https://commons.wikimedia.org/wiki/File:Protoceratops_andrewsi_ROM.jpg) · `rom-protoceratops.webp` · CC BY 4.0 · attribution: IJReid, CC BY 4.0

#### Canadian Museum of History · 加拿大文明博物馆 (history-museum-canada)

- [Aboriginal Copper](https://commons.wikimedia.org/wiki/File:Aboriginal_copper.jpg) · `history-canada-aboriginal-copper.webp` · CC0 1.0
- [Canadian Museum of History](https://commons.wikimedia.org/wiki/File:Canadian_Museum_of_History_in_2026.jpg) · `history-canada-museum-building.webp` · CC BY 4.0 · attribution: Hayden Soloviev, CC BY 4.0

#### Palace Museum · 故宫博物院 (palace-museum)

- [Shang Bronze Ding](https://commons.wikimedia.org/wiki/File:Shang_Bronze_Ding%2C_Palace_Museum%2C_Beijing.jpg) · `palace-museum-shang-ding.webp` · CC0 1.0
- [Western Zhou Bronze Gui](https://commons.wikimedia.org/wiki/File:Western_Zhou_Bronze_Gui%2C_Palace_Museum%2C_Beijing.jpg) · `palace-museum-western-zhou-gui.webp` · CC0 1.0

#### National Museum of China · 中国国家博物馆 (nmc)

- [Houmuwu Ding](https://commons.wikimedia.org/wiki/File:Colecci%C3%B3n_del_Museo_Nacional_de_China_-_2026_-_120.jpg) · `nmc-houmuwu-ding.webp` · CC BY 4.0 · attribution: ProtoplasmaKid, CC BY 4.0
- [Ancient Chinese Pottery](https://commons.wikimedia.org/wiki/File:Ancient_Chinese_pottery%2C_ca._3000_-_2000_BCE%3B_China_National_Museum%2C_Beijing.jpg) · `nmc-ancient-pottery.webp` · CC BY 4.0 · attribution: Richard Mortel, CC BY 4.0

#### Shaanxi History Museum · 陕西历史博物馆 (shaanxi-history-official)

- [Commander's Seal: Du Hu Bing Fu](https://commons.wikimedia.org/wiki/File:Commander's_seal_-_Du_Hu_Bing_Fu%2C_Warring_States_period%2C_Shaanxi_History_Museum%2C_picture1.jpg) · `shaanxi-history-official-duhu-bingfu.webp` · CC0 1.0
- [Qin Bronze Shang Measure](<https://commons.wikimedia.org/wiki/File:Qin_State_Qin_Dynasty_Bronze_Shang_Measurement_(9930934933).jpg>) · `shaanxi-history-official-qin-measure.webp` · CC0 1.0

#### Hong Kong Palace Museum · 香港故宫文化博物馆 (hk-palace-museum)

- [Relief of the Gardens of Nineveh](https://commons.wikimedia.org/wiki/File:Gypsum_Relief_of_Gardens_of_Nineveh%2C_North_Palace%2C_Nineveh%2C_Iraq%2C_645-635_BC.jpg) · `hk-palace-museum-nineveh-gardens.webp` · CC0 1.0
- [Glazed Tile from Nimrud](https://commons.wikimedia.org/wiki/File:Glazed_Tile%2C_Northwest_Palace%2C_Nimrud%2C_850-845_BC.jpg) · `hk-palace-museum-nimrud-tile.webp` · CC0 1.0

#### M+ · M+ 博物馆 (m-plus)

- [M+ Cinema Entrance](https://commons.wikimedia.org/wiki/File:HK_Kln_West_Museum_Drive_West_Kowloon_Cultural_District_M%2B_Plus_Art_Museum_Cinema_March_2025_R12S.jpg) · `m-plus-museum-building.webp` · CC0 1.0
- [M+ Cinema Stairs](https://commons.wikimedia.org/wiki/File:HK_Kln_West_Museum_Drive_West_Kowloon_Cultural_District_M%2B_Plus_Art_Museum_Cinema_stairs_March_2025_R12S.jpg) · `m-plus-cinema-stairs.webp` · CC0 1.0

#### Osaka City Museum of Fine Arts · 大阪市立美术馆 (osaka-city-art)

- [Central Hall of the Osaka City Museum of Fine Arts](https://commons.wikimedia.org/wiki/File:Osaka_Municipal_Museum_of_Art_-_central_hall_-_DSC05819.JPG) · `osaka-city-art-central-hall.webp` · CC0 1.0

#### National Museum of Korea · 韩国国立中央博物馆 (korea-national)

- [Gold Crown of Silla](https://commons.wikimedia.org/wiki/File:Gold_Crown_of_Silla_Kingdom_01d.jpg) · `korea-national-silla-gold-crown.webp` · CC0 1.0
- [Gold Girdle of Silla](https://commons.wikimedia.org/wiki/File:Gold_Girdle_of_Silla_Kingdom_01a.jpg) · `korea-national-silla-gold-girdle.webp` · CC0 1.0

#### National Museum of Singapore · 新加坡国家博物馆 (singapore-national)

- [Piano of Zubir Said](https://commons.wikimedia.org/wiki/File:Piano_of_Zubir_Said%2C_Singapore_History_Gallery%2C_2026.jpg) · `singapore-national-zubir-said-piano.webp` · CC BY 4.0 · attribution: Actuall7, CC BY 4.0
- [Revere Bell](https://commons.wikimedia.org/wiki/File:Revere_Bell%2C_Singapore_History_Gallery%2C_2026.jpg) · `singapore-national-revere-bell.webp` · CC BY 4.0 · attribution: Actuall7, CC BY 4.0

#### Asian Civilisations Museum · 亚洲文明博物馆 (asian-civilisations)

- [Java Brooch](https://commons.wikimedia.org/wiki/File:ACM-Java-Brooch-03835.jpg) · `asian-civilisations-java-brooch.webp` · CC0 1.0
- [Jar Decorated with Fish](https://commons.wikimedia.org/wiki/File:ACM-Jar_decorated_with_fish-03510.jpg) · `asian-civilisations-fish-jar.webp` · CC0 1.0

#### National Museum, New Delhi · 印度国家博物馆 (india-national)

- [Door Keeper (Dvarapala)](https://commons.wikimedia.org/wiki/File:Door_keeper._Gupta%2C_5th_cent._Nachna_Kuthara%2C_Madhya_Pradesh.NM_New_Delhi.jpg) · `india-national-gupta-doorkeeper.webp` · CC0 1.0
- [Boat with Direction-Finding Birds](https://commons.wikimedia.org/wiki/File:Disha_Kaka_Boat_with_Direction_Finding_Birds%2C_model_of_Mohenjo-Daro_seal%2C_3000_BCE.jpg) · `india-national-indus-boat.webp` · CC0 1.0

#### Bangkok National Museum · 泰国国家博物馆 (bangkok-national)

- [Statue of the Hindu God Vishnu](<https://commons.wikimedia.org/wiki/File:Bangkok_National_Museum_-_2017-04-22_(36).jpg>) · `bangkok-national-vishnu-statue.webp` · CC0 1.0
- [Standing Buddha in the Gesture of Preaching](<https://commons.wikimedia.org/wiki/File:Bangkok_National_Museum_-_2017-04-22_(056).jpg>) · `bangkok-national-standing-buddha.webp` · CC0 1.0

#### Egyptian Museum · 埃及博物馆 (egyptian-museum)

- [King Djedefre](<https://commons.wikimedia.org/wiki/File:Djedefre_Egyptian_Museum_Cairo_(54976904487).jpg>) · `egyptian-museum-djedefre.webp` · CC BY 4.0 · attribution: Hyspaosines, CC BY 4.0
- [Nubian Crowns from Ballana](https://commons.wikimedia.org/wiki/File:Nubian_crowns_from_Ballana_-_Egyptian_Museum_Cairo_01.jpg) · `egyptian-museum-ballana-crowns.webp` · CC BY 4.0 · attribution: Marsupium, CC BY 4.0

#### Grand Egyptian Museum · 大埃及博物馆 GEM (grand-egyptian)

- [Khufu's Solar Barque](https://commons.wikimedia.org/wiki/File:GEM_Khufus_Boat_front_2025.jpg) · `grand-egyptian-khufu-boat.webp` · CC0 1.0
- [Broken Obelisk](<https://commons.wikimedia.org/wiki/File:Broken_Obelisk%2C_Grand_Egyptian_Museum%2C_Giza%2C_GG%2C_EGY_(47850510902).jpg>) · `grand-egyptian-broken-obelisk.webp` · CC0 1.0

#### Bibliotheca Alexandrina Antiquities Museum · 亚历山大图书馆附属博物馆 (bibliotheca-alexandrina)

- [Ba-Statue from Gebel Adda](https://commons.wikimedia.org/wiki/File:Ba-statue_from_Gebel_Adda.jpg) · `bibliotheca-alexandrina-ba-statue.webp` · CC0 1.0
- [Bibliotheca Alexandrina](https://commons.wikimedia.org/wiki/File:Egypt%2C_Alexandria%2C_Bibliotheca_Alexandrina.jpg) · `bibliotheca-alexandrina-library-building.webp` · CC BY 4.0 · attribution: Vyacheslav Argenberg, CC BY 4.0

#### Museum of Islamic Art · 卡塔尔伊斯兰艺术博物馆 (mia-qatar)

- [Tray Stand with Blazon of Polo Sticks](https://commons.wikimedia.org/wiki/File:Tray_stand_with_blazon_of_polo_sticks_-_Egypt_or_Syria_-14th_century_-_Doha_Museum_of_Islamic_ART_-_Inv._number_MW.225.2002.jpg) · `mia-qatar-tray-stand.webp` · CC0 1.0
- [Ottoman Cavalry Armour](https://commons.wikimedia.org/wiki/File:Cavalry_Armour_Ottoman_period_15th-16th_century_CE_-_Museum_of_Islamic_Art%2C_Doha_-_54726438135.jpg) · `mia-qatar-ottoman-cavalry-armour.webp` · CC BY 4.0 · attribution: Ninara, CC BY 4.0

#### Louvre Abu Dhabi · 阿布扎比卢浮宫 (louvre-abu-dhabi)

- [Statue from Ain Ghazal](https://commons.wikimedia.org/wiki/File:Statue_from_Ain_Ghazal_in_Louvre_Abu_Dhabi.jpg) · `louvre-abu-dhabi-ain-ghazal-statue.webp` · CC BY 4.0 · attribution: Artem.G, CC BY 4.0
- [Yupik Dance Mask](https://commons.wikimedia.org/wiki/File:Yupik_dance_mask_in_Louvre_Abu_Dhabi.jpg) · `louvre-abu-dhabi-yupik-mask.webp` · CC BY 4.0 · attribution: Artem.G, CC BY 4.0

#### The Israel Museum · 以色列博物馆 (israel-museum)

- [Ahmarian Flint Knives](https://commons.wikimedia.org/wiki/File:Flint_Knives%2C_Ahmarian_Culture%2C_Nahal_Boqer%2C_47000-40000_BP.jpg) · `israel-museum-ahmarian-flint-knives.webp` · CC0 1.0
- [Furniture Inlay](<https://commons.wikimedia.org/wiki/File:Furniture_Inlay%2C_9th-8th_Century_BC_(28349064617).jpg>) · `israel-museum-furniture-inlay.webp` · CC0 1.0

#### Istanbul Archaeological Museums · 伊斯坦布尔考古博物馆 (istanbul-archaeology)

- [Cuneiform Stele of Sennacherib](https://commons.wikimedia.org/wiki/File:Cuneiform_Stele_of_Sennacherib_Istanbul_Archaeology_Museums.jpg) · `istanbul-archaeology-sennacherib-stele.webp` · CC0 1.0
- [Assyrian Soldiers with Mace and Spear](https://commons.wikimedia.org/wiki/File:Assyrian_Soldiers_with_Mace_and_Spear_Relief_from_Reign_of_Tiglath-Pileser_III_Istanbul_Archaeology_Museums.jpg) · `istanbul-archaeology-assyrian-soldiers.webp` · CC0 1.0

#### Topkapı Palace Museum · 托普卡帕宫博物馆 (topkapi)

- [Audience Chamber of Topkapı Palace](https://commons.wikimedia.org/wiki/File:Audience_Chamber_of_Topkap%C4%B1_Palace%2C_Istanbul%2C_2024.jpg) · `topkapi-audience-chamber.webp` · CC0 1.0
- [Ottoman Kitchen Utensil](https://commons.wikimedia.org/wiki/File:An_Ottoman_kitchen_utensil_inside_the_Topkapi_Palace_Museum.jpg) · `topkapi-ottoman-kitchen-utensil.webp` · CC0 1.0

#### Museo Nacional de Antropología · 墨西哥国立人类学博物馆 (anthropology-mexico)

- [Aztec Painted Pottery Cup](<https://commons.wikimedia.org/wiki/File:Aztec_Painted_Pottery_Cup_(9756000705).jpg>) · `anthropology-mexico-aztec-cup.webp` · CC0 1.0
- [Deities of Toniná](<https://commons.wikimedia.org/wiki/File:Deities_of_Tonina_(9756931864).jpg>) · `anthropology-mexico-deities-tonina.webp` · CC0 1.0

#### Museo Nacional de Arte · 墨西哥城国家美术馆 (munal)

- [Quarries and Crag of Atzacoalco Hill](https://commons.wikimedia.org/wiki/File:Canteras_y_Pe%C3%B1asco_del_cerro_de_Atzacoalco.jpg) · `munal-velasco-atzacoalco.webp` · CC0 1.0
- [El café de nadie](https://commons.wikimedia.org/wiki/File:El_caf%C3%A9_de_nadie.jpg) · `munal-cafe-de-nadie.webp` · CC0 1.0

#### Museu de Arte de São Paulo · 圣保罗艺术博物馆 MASP (masp)

- [Retirantes](<https://commons.wikimedia.org/wiki/File:Candido_Portinari_-_Retirantes_(MASP).jpg>) · `masp-portinari-retirantes.webp` · CC0 1.0
- [MASP Building](<https://commons.wikimedia.org/wiki/File:MASP_-_Museu_de_Arte_de_S%C3%A3o_Paulo_(2022).jpg>) · `masp-museum-building.webp` · CC0 1.0

#### Museu Nacional de Belas Artes · 里约热内卢国立美术馆 (mnba-rio)

- [Our Lady of Help](https://commons.wikimedia.org/wiki/File:Our_Lady_of_Help%2C_by_an_unknown_painter%2C_Museu_Nacional_de_Belas_Artes%2C_Rio_de_Janeiro.JPG) · `mnba-rio-our-lady-of-help.webp` · CC0 1.0
- [Oratory of Saint Dominic and Saint Gonçalo do Amarante](https://commons.wikimedia.org/wiki/File:Oratory_Saint_Dominic_and_Saint_Goncalo_do_Amarante%2C_1701-1800%2C_Museu_Nacional_de_Belas_Artes%2C_Rio_de_Janeiro.JPG) · `mnba-rio-oratory-saints.webp` · CC0 1.0

#### Museo Nacional de Bellas Artes · 阿根廷国家美术馆 (bellas-artes-argentina)

- [The Hebrews Gathering Manna in the Desert](https://commons.wikimedia.org/wiki/File:Los_hebreos_recogiendo_el_man%C3%A1_en_el_desierto.jpg) · `bellas-artes-argentina-tiepolo-sketch.webp` · CC0 1.0
- [Portrait of Joseph Farington, R.A.](https://commons.wikimedia.org/wiki/File:Retrato_de_Joseph_Farington_R.A.jpg) · `bellas-artes-argentina-lawrence-farington.webp` · CC0 1.0

#### Australian Museum · 澳大利亚博物馆 (australian-museum)

- [Diprotodon optatum](https://commons.wikimedia.org/wiki/File:Collections_of_the_Australian_Museum_-_27.jpg) · `australian-museum-diprotodon.webp` · CC0 1.0
- [Broad-Headed Snake](https://commons.wikimedia.org/wiki/File:Hoplocephalus_bungaroides_Australian_Museum.jpg) · `australian-museum-broad-headed-snake.webp` · CC BY 4.0 · attribution: Danny S., CC BY 4.0

#### Art Gallery of New South Wales · 新南威尔士州美术馆 (art-gallery-nsw)

- [Helmet Head No. 2](https://commons.wikimedia.org/wiki/File:'Helmet_Head_No._2'%2C_bronze_sculpture_by_Henry_Moore%2C_1955%2C_Art_Gallery_of_New_South_Wales.JPG) · `art-gallery-nsw-helmet-head.webp` · CC0 1.0
- [Woman of Venice VII](https://commons.wikimedia.org/wiki/File:'Woman_of_Venice_VII'%2C_bronze_sculpture_by_Alberto_Giacometti%2C_1956%2C_Art_Gallery_of_New_South_Wales.jpg) · `art-gallery-nsw-woman-of-venice-vii.webp` · CC0 1.0

#### National Gallery of Victoria · 维多利亚州国立美术馆 NGV (ngv)

- [Attic Black-Figure Amphora](https://commons.wikimedia.org/wiki/File:Attic_black-figure_amphora_ca_540_bce_cc0_pub_dom_from_NGV_collection_online_Ba000030.jpg) · `ngv-attic-amphora.webp` · CC0 1.0

#### National Museums of Kenya · 肯尼亚国家博物馆 (kenya-national)

- [Bird Collection Exhibition](https://commons.wikimedia.org/wiki/File:Exhibition_space_containing_the_bird_collection_in_the_Nairobi_National_Museum_02.jpg) · `kenya-national-bird-collection.webp` · CC0 1.0
- [Nairobi National Museum](https://commons.wikimedia.org/wiki/File:External_views_of_the_Nairobi_National_Museum_01.jpg) · `kenya-national-museum-exterior.webp` · CC0 1.0

#### Iziko South African Museum · 开普敦南非博物馆 (iziko-south-africa)

- [Alopecognathus Fossil](https://commons.wikimedia.org/wiki/File:Alopecognathus_-_Iziko_Museum.jpg) · `iziko-alopecognathus-fossil.webp` · CC0 1.0
- [Mammal Display](https://commons.wikimedia.org/wiki/File:Iziko_Museum_003.jpeg) · `iziko-museum-gallery.webp` · CC0 1.0

#### National Museum of Ethiopia · 埃塞俄比亚国家博物馆 (ethiopia-national)

- [Triptych Icon with the Virgin and Child](https://commons.wikimedia.org/wiki/File:Colecciones_del_Museo_Nacional_de_Etiop%C3%ADa_-_2022_-_42.jpg) · `ethiopia-national-triptych-icon.webp` · CC BY 4.0 · attribution: ProtoplasmaKid, CC BY 4.0
- [Processional Cross](https://commons.wikimedia.org/wiki/File:Colecciones_del_Museo_Nacional_de_Etiop%C3%ADa_-_2022_-_41.jpg) · `ethiopia-national-processional-cross.webp` · CC BY 4.0 · attribution: ProtoplasmaKid, CC BY 4.0

## 2026 themed curation: Ukiyo-e, Ancient Bronzes & Arms and Armor (100 works)

All 100 resized WebP images below were retrieved via official museum Open Access APIs and curated into `ukiyo-e`, `ancient-bronzes`, `arms-and-armor`, and `samurai-arms` exhibitions under `museums/tokyo-national/`, `museums/cleveland/`, and `museums/the-met/`. Titles and bilingual viewing prompts are independent editorial work.

### Tokyo National Museum · 东京国立博物馆 (ColBase / Japan Search, CC BY 4.0)

Images `colbase-tnm-*.webp` (`ukiyo-e`: 12, `samurai-arms`: 11, `ancient-bronzes`: 11) come from [ColBase](https://colbase.nich.go.jp/) (discovered via [Japan Search](https://jpsearch.go.jp/)), National Institutes for Cultural Heritage, Japan. Each work carries `CC-BY-4.0` and `attribution: "Source: ColBase (<item URL>)"`.

- `colbase-tnm-a-10569-867.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-867
- `colbase-tnm-a-10569-3001.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-3001
- `colbase-tnm-a-10569-3025.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-3025
- `colbase-tnm-a-10569-856.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-856
- `colbase-tnm-a-10569-855.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-855
- `colbase-tnm-a-10569-7593.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-7593
- `colbase-tnm-a-10569-7605.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-7605
- `colbase-tnm-a-10569-7609.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-7609
- `colbase-tnm-a-10569-7616.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-7616
- `colbase-tnm-a-10569-1882.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-1882
- `colbase-tnm-a-10569-569.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-569
- `colbase-tnm-a-10569-1923.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-10569-1923
- `colbase-tnm-f-19931.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/F-19931
- `colbase-tnm-f-130.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/F-130
- `colbase-tnm-f-147.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/F-147
- `colbase-tnm-f-20107.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/F-20107
- `colbase-tnm-f-160.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/F-160
- `colbase-tnm-f-336.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/F-336
- `colbase-tnm-f-20153.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/F-20153
- `colbase-tnm-f-19586.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/F-19586
- `colbase-tnm-f-20199.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/F-20199
- `colbase-tnm-f-19902.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/F-19902
- `colbase-tnm-j-13640.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/J-13640
- `colbase-tnm-j-10419.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/J-10419
- `colbase-tnm-j-8983.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/J-8983
- `colbase-tnm-j-829.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/J-829
- `colbase-tnm-j-9527.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/J-9527
- `colbase-tnm-e-20013.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/E-20013
- `colbase-tnm-e-19934.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/E-19934
- `colbase-tnm-e-15438.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/E-15438
- `colbase-tnm-e-14556.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/E-14556
- `colbase-tnm-e-17992.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/E-17992
- `colbase-tnm-e-18053.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/E-18053
- `colbase-tnm-j-5391.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/J-5391

### The Cleveland Museum of Art · 克利夫兰艺术博物馆 (Open Access API, CC0 1.0)

Images `cma-*.webp` below (`ukiyo-e`: 11, `ancient-bronzes`: 11, `arms-and-armor`: 11) are resized conversions of CC0-1.0 works from the [Cleveland Museum of Art Open Access API](https://openaccess-api.clevelandart.org/).

- `cma-1930-189.webp` · CC0-1.0 · https://clevelandart.org/art/1930.189
- `cma-1985-325.webp` · CC0-1.0 · https://clevelandart.org/art/1985.325
- `cma-1921-318.webp` · CC0-1.0 · https://clevelandart.org/art/1921.318
- `cma-1948-306.webp` · CC0-1.0 · https://clevelandart.org/art/1948.306
- `cma-1985-317.webp` · CC0-1.0 · https://clevelandart.org/art/1985.317
- `cma-1940-986.webp` · CC0-1.0 · https://clevelandart.org/art/1940.986
- `cma-1985-312.webp` · CC0-1.0 · https://clevelandart.org/art/1985.312
- `cma-1985-320.webp` · CC0-1.0 · https://clevelandart.org/art/1985.320
- `cma-1930-183-c.webp` · CC0-1.0 · https://clevelandart.org/art/1930.183.c
- `cma-1992-73.webp` · CC0-1.0 · https://clevelandart.org/art/1992.73
- `cma-1985-322.webp` · CC0-1.0 · https://clevelandart.org/art/1985.322
- `cma-2005-54.webp` · CC0-1.0 · https://clevelandart.org/art/2005.54
- `cma-1963-103.webp` · CC0-1.0 · https://clevelandart.org/art/1963.103
- `cma-1929-984.webp` · CC0-1.0 · https://clevelandart.org/art/1929.984
- `cma-1938-13.webp` · CC0-1.0 · https://clevelandart.org/art/1938.13
- `cma-1951-151.webp` · CC0-1.0 · https://clevelandart.org/art/1951.151
- `cma-1974-73.webp` · CC0-1.0 · https://clevelandart.org/art/1974.73
- `cma-1960-42.webp` · CC0-1.0 · https://clevelandart.org/art/1960.42
- `cma-1960-288.webp` · CC0-1.0 · https://clevelandart.org/art/1960.288
- `cma-2003-2.webp` · CC0-1.0 · https://clevelandart.org/art/2003.2
- `cma-1991-58.webp` · CC0-1.0 · https://clevelandart.org/art/1991.58
- `cma-1948-458.webp` · CC0-1.0 · https://clevelandart.org/art/1948.458
- `cma-1964-88.webp` · CC0-1.0 · https://clevelandart.org/art/1964.88
- `cma-2012-38.webp` · CC0-1.0 · https://clevelandart.org/art/2012.38
- `cma-2012-37.webp` · CC0-1.0 · https://clevelandart.org/art/2012.37
- `cma-1996-299.webp` · CC0-1.0 · https://clevelandart.org/art/1996.299
- `cma-1923-1063.webp` · CC0-1.0 · https://clevelandart.org/art/1923.1063
- `cma-1916-1714.webp` · CC0-1.0 · https://clevelandart.org/art/1916.1714
- `cma-1916-684.webp` · CC0-1.0 · https://clevelandart.org/art/1916.684
- `cma-1916-1816.webp` · CC0-1.0 · https://clevelandart.org/art/1916.1816
- `cma-1916-1613.webp` · CC0-1.0 · https://clevelandart.org/art/1916.1613
- `cma-1916-1511.webp` · CC0-1.0 · https://clevelandart.org/art/1916.1511
- `cma-1916-1502.webp` · CC0-1.0 · https://clevelandart.org/art/1916.1502

### The Metropolitan Museum of Art · 大都会艺术博物馆 (Open Access API, CC0 1.0)

Images `met-*.webp` below (`ukiyo-e`: 11, `ancient-bronzes`: 11, `arms-and-armor`: 11) are resized conversions of CC0-1.0 (`isPublicDomain: true`) works from [The Metropolitan Museum of Art Open Access](https://www.metmuseum.org/hubs/open-access).

- `met-36492.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/36492
- `met-56132.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/56132
- `met-36500.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/36500
- `met-56216.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/56216
- `met-37193.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/37193
- `met-54303.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/54303
- `met-54435.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/54435
- `met-54433.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/54433
- `met-45816.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/45816
- `met-49934.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/49934
- `met-49937.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/49937
- `met-61286.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/61286
- `met-61031.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/61031
- `met-61196.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/61196
- `met-61279.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/61279
- `met-53557.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/53557
- `met-44831.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/44831
- `met-244557.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/244557
- `met-257506.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/257506
- `met-329999.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/329999
- `met-255361.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/255361
- `met-251084.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/251084
- `met-25653.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/25653
- `met-27513.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/27513
- `met-34806.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/34806
- `met-25601.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/25601
- `met-27458.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/27458
- `met-25628.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/25628
- `met-31116.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/31116
- `met-24324.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/24324
- `met-34339.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/34339
- `met-26531.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/26531
- `met-27936.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/27936

## 2026 open-access expansion: Ceramics, Bronzes & Calligraphy/Paintings (176 works)

The 176 resized WebP reproductions listed below were gathered across 8 official open-access museum APIs (`CC0-1.0` and `CC-BY-4.0`) into 18 new themed exhibitions covering ceramics/porcelain, bronzes, and calligraphy/paintings. All titles and bilingual viewing prompts are independent editorial work.

### Tokyo National Museum · 东京国立博物馆 (ColBase / Japan Search, CC BY 4.0)

- `colbase-tnm-j-37235.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/J-37235 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/tnm/J-37235)
- `colbase-tnm-g-621.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/G-621 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/tnm/G-621)
- `colbase-tnm-g-999.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/G-999 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/tnm/G-999)
- `colbase-tnm-g-3661.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/G-3661 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/tnm/G-3661)
- `colbase-tnm-a-217.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-217 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/tnm/A-217)
- `colbase-tnm-h-4471.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/H-4471 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/tnm/H-4471)
- `colbase-tnm-a-5432.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-5432 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/tnm/A-5432)
- `colbase-tnm-a-1607.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-1607 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/tnm/A-1607)
- `colbase-tnm-a-2267.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/tnm/A-2267 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/tnm/A-2267)

### Kyoto National Museum · 京都国立博物馆 (ColBase / Japan Search, CC BY 4.0)

- `colbase-kyohaku-g-103.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2103 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2103)
- `colbase-kyohaku-g-105.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2105 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2105)
- `colbase-kyohaku-g-985.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2985 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2985)
- `colbase-kyohaku-g-992.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2992 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2992)
- `colbase-kyohaku-g-655.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2655 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2655)
- `colbase-kyohaku-g-797.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2797 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2797)
- `colbase-kyohaku-g-748.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2748 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2748)
- `colbase-kyohaku-g-917.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2917 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B2917)
- `colbase-kyohaku-g-1005.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B21005 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/G%E7%94%B21005)
- `colbase-kyohaku-e-6.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/E%E4%B9%996 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/E%E4%B9%996)
- `colbase-kyohaku-j-495.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/J%E7%94%B2495 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/J%E7%94%B2495)
- `colbase-kyohaku-e-292.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/E%E7%94%B2292 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/E%E7%94%B2292)
- `colbase-kyohaku-e-7.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/E%E4%B9%997 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/E%E4%B9%997)
- `colbase-kyohaku-c-92.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/C%E7%94%B292 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/C%E7%94%B292)
- `colbase-kyohaku-a-1690.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21690 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21690)
- `colbase-kyohaku-a-1676.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21676 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21676)
- `colbase-kyohaku-a-1479.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21479 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21479)
- `colbase-kyohaku-a-1338.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21338 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21338)
- `colbase-kyohaku-a-970.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B2970 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B2970)
- `colbase-kyohaku-a-921.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B2921 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B2921)
- `colbase-kyohaku-a-656.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B2656 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B2656)
- `colbase-kyohaku-a-1478.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21478 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21478)
- `colbase-kyohaku-a-1662.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21662 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyohaku/A%E7%94%B21662)

### Nara National Museum · 奈良国立博物馆 (ColBase / Japan Search, CC BY 4.0)

- `colbase-narahaku-603-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/603-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/603-0)
- `colbase-narahaku-1161-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1161-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1161-0)
- `colbase-narahaku-1555-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1555-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1555-0)
- `colbase-narahaku-1169-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1169-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1169-0)
- `colbase-narahaku-555-1.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/555-1 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/555-1)
- `colbase-narahaku-1394-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1394-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1394-0)
- `colbase-narahaku-1218-2.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1218-2 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1218-2)
- `colbase-narahaku-1218-1.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1218-1 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1218-1)
- `colbase-narahaku-1361-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1361-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1361-0)
- `colbase-narahaku-1462-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1462-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1462-0)
- `colbase-narahaku-1262-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1262-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1262-0)
- `colbase-narahaku-871-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/871-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/871-0)
- `colbase-narahaku-726-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/726-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/726-0)
- `colbase-narahaku-797-8.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/797-8 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/797-8)
- `colbase-narahaku-1172-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1172-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1172-0)
- `colbase-narahaku-1178-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/1178-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/1178-0)
- `colbase-narahaku-813-0.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/narahaku/813-0 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/narahaku/813-0)

### Kyushu National Museum · 九州国立博物馆 (ColBase / Japan Search, CC BY 4.0)

- `colbase-kyuhaku-yg13.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/YG13 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/YG13)
- `colbase-kyuhaku-g95.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/G95 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/G95)
- `colbase-kyuhaku-g49.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/G49 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/G49)
- `colbase-kyuhaku-g24.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/G24 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/G24)
- `colbase-kyuhaku-g34.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/G34 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/G34)
- `colbase-kyuhaku-e234.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/E234 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/E234)
- `colbase-kyuhaku-k665.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/K665 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/K665)
- `colbase-kyuhaku-e200.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/E200 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/E200)
- `colbase-kyuhaku-k666.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/K666 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/K666)
- `colbase-kyuhaku-j403.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/J403 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/J403)
- `colbase-kyuhaku-j235.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/J235 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/J235)
- `colbase-kyuhaku-yj49.webp` · CC-BY-4.0 · https://colbase.nich.go.jp/collection_items/kyuhaku/YJ49 · attribution: Source: ColBase (https://colbase.nich.go.jp/collection_items/kyuhaku/YJ49)

### The Cleveland Museum of Art · 克利夫兰艺术博物馆 (Open Access API, CC0 1.0)

- `cma-1938-331.webp` · CC0-1.0 · https://clevelandart.org/art/1938.331
- `cma-1947-62.webp` · CC0-1.0 · https://clevelandart.org/art/1947.62
- `cma-1947-177.webp` · CC0-1.0 · https://clevelandart.org/art/1947.177
- `cma-1917-626.webp` · CC0-1.0 · https://clevelandart.org/art/1917.626
- `cma-1966-235.webp` · CC0-1.0 · https://clevelandart.org/art/1966.235
- `cma-1944-225.webp` · CC0-1.0 · https://clevelandart.org/art/1944.225
- `cma-1966-233.webp` · CC0-1.0 · https://clevelandart.org/art/1966.233
- `cma-1947-63.webp` · CC0-1.0 · https://clevelandart.org/art/1947.63
- `cma-1984-58.webp` · CC0-1.0 · https://clevelandart.org/art/1984.58
- `cma-1945-37.webp` · CC0-1.0 · https://clevelandart.org/art/1945.37
- `cma-2020-188.webp` · CC0-1.0 · https://clevelandart.org/art/2020.188
- `cma-1961-92.webp` · CC0-1.0 · https://clevelandart.org/art/1961.92
- `cma-1985-109.webp` · CC0-1.0 · https://clevelandart.org/art/1985.109
- `cma-1989-117.webp` · CC0-1.0 · https://clevelandart.org/art/1989.117
- `cma-2018-293.webp` · CC0-1.0 · https://clevelandart.org/art/2018.293
- `cma-1972-189.webp` · CC0-1.0 · https://clevelandart.org/art/1972.189
- `cma-1978-7.webp` · CC0-1.0 · https://clevelandart.org/art/1978.7
- `cma-1975-75.webp` · CC0-1.0 · https://clevelandart.org/art/1975.75
- `cma-1982-68-10.webp` · CC0-1.0 · https://clevelandart.org/art/1982.68.10
- `cma-1979-71.webp` · CC0-1.0 · https://clevelandart.org/art/1979.71
- `cma-1959-348.webp` · CC0-1.0 · https://clevelandart.org/art/1959.348
- `cma-2015-517.webp` · CC0-1.0 · https://clevelandart.org/art/2015.517
- `cma-1985-18.webp` · CC0-1.0 · https://clevelandart.org/art/1985.18
- `cma-1987-187.webp` · CC0-1.0 · https://clevelandart.org/art/1987.187
- `cma-1954-582.webp` · CC0-1.0 · https://clevelandart.org/art/1954.582
- `cma-1964-371-1.webp` · CC0-1.0 · https://clevelandart.org/art/1964.371.1
- `cma-1997-101.webp` · CC0-1.0 · https://clevelandart.org/art/1997.101
- `cma-1964-371-8.webp` · CC0-1.0 · https://clevelandart.org/art/1964.371.8

### The Metropolitan Museum of Art · 大都会艺术博物馆 (Open Access API, CC0 1.0)

- `met-451833.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/451833
- `met-460669.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/460669
- `met-207886.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/207886
- `met-203344.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/203344
- `met-659124.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/659124
- `met-7662.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/7662
- `met-239989.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/239989
- `met-254315.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/254315
- `met-251469.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/251469
- `met-254944.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/254944
- `met-40001.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/40001
- `met-199761.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/199761
- `met-198704.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/198704
- `met-707887.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/707887
- `met-447269.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/447269
- `met-57415.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/57415
- `met-37818.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/37818
- `met-45329.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/45329
- `met-60002.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/60002
- `met-816206.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/816206
- `met-45639.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/45639
- `met-733689.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/733689
- `met-816217.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/816217
- `met-826899.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/826899
- `met-48953.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/48953
- `met-48949.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/48949
- `met-41480.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/41480
- `met-48954.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/48954
- `met-48950.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/48950
- `met-40507.webp` · CC0-1.0 · https://www.metmuseum.org/art/collection/search/40507

### Rijksmuseum · 荷兰国立博物馆 (Data Services & IIIF, CC0 1.0)

- `rijks-ak-rbk-15621.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/AK-RBK-15621--5a73bc2f66bc47932373d317b977280b
- `rijks-ak-rbk-14726.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/AK-RBK-14726--0806233f6137a3ba5bb98a1ac2ec17f1
- `rijks-ak-nm-6417-a.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/AK-NM-6417-A--c9739fe494431195fa0279a04aa7a120
- `rijks-bk-br-316.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/BK-BR-316--96ecbdcdfac65b0a7a0c1421864a127d
- `rijks-bk-kog-2409.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/BK-KOG-2409--b68f947e52823f62750c1bdd8fb7ad3c
- `rijks-bk-kog-2410.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/BK-KOG-2410--84fa088a114de8db30a721d20ef850b0
- `rijks-bk-nm-4247.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/BK-NM-4247--a624516fa0d365c77b12592ba75b1697
- `rijks-bk-nm-4248.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/BK-NM-4248--d7ad25ace04f9fbc306a69688f0bdc7e
- `rijks-ak-nm-6465-a.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/AK-NM-6465-A--d41192ea89afe439c5ff15c5e2028bbe
- `rijks-sk-c-1598.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-C-1598--e8ad3074fb4a615c3661ab30c76996f9
- `rijks-sk-c-216.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-C-216--019c1265e6dbf108d4587ab2b7c02c66
- `rijks-sk-a-4050.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-4050--4faa97ed774e6e3f81b76cf3aed6226d
- `rijks-sk-a-1718.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-1718--918895dc18da94e357c6763adda8882f
- `rijks-sk-a-1505.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-1505--3e97d6f21dd17609968549d9d3b76922
- `rijks-sk-a-3262.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-3262--72f97ac66c33f86b161cd51d62f7d365
- `rijks-sk-a-4.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-4--22040f90565e730131983a44a85b989f
- `rijks-sk-a-133.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-133--29d98c79eda4e9d954f80ce0bb0c8b17
- `rijks-sk-a-358.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-358--db2af2053d26fc2ba77654011ab57254
- `rijks-sk-a-384.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-384--4e7e83f2ca92a1a3dba02fce8728d83f
- `rijks-sk-a-180.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-180--5443ebda5154f908c56c0b357db9f53e
- `rijks-sk-a-404.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-404--c7e6ee5e46db1ef891d311eff9f9b27e
- `rijks-sk-c-1368.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-C-1368--85096e3de680b6501c44275b90dd97b7
- `rijks-sk-a-334.webp` · CC0-1.0 · https://www.rijksmuseum.nl/nl/collectie/object/SK-A-334--bba555d6d346b5ebf8213f4adcbccf76

### The J. Paul Getty Museum · 保罗·盖蒂博物馆 (Open Content & IIIF, CC0 1.0)

- `getty-103t3q.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103T3Q
- `getty-103tqt.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103TQT
- `getty-103vhr.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103VHR
- `getty-10408x.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/10408X
- `getty-1060va.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/1060VA
- `getty-10653q.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/10653Q
- `getty-10653s.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/10653S
- `getty-107vw9.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/107VW9
- `getty-105ztf.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/105ZTF
- `getty-103v8p.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103V8P
- `getty-103tf2.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103TF2
- `getty-105zw0.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/105ZW0
- `getty-107vs9.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/107VS9
- `getty-103tkz.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103TKZ
- `getty-103va7.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103VA7
- `getty-103va8.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103VA8
- `getty-103v34.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103V34
- `getty-10962y.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/10962Y
- `getty-10408r.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/10408R
- `getty-105xcb.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/105XCB
- `getty-10a1ws.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/10A1WS
- `getty-103srt.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103SRT
- `getty-103qtm.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103QTM
- `getty-103rdc.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103RDC
- `getty-109c60.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/109C60
- `getty-103rer.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103RER
- `getty-107rjn.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/107RJN
- `getty-103rca.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103RCA
- `getty-10987s.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/10987S
- `getty-103rfj.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103RFJ
- `getty-103rdk.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103RDK
- `getty-103rjr.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103RJR
- `getty-103rc3.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103RC3
- `getty-103rc1.webp` · CC0-1.0 · https://www.getty.edu/art/collection/object/103RC1

## 34 provincial historical galleries (PUBLIC-DOMAIN)

The 34 `pd-*.jpg` / `pd-*.png` files in `public/art` are original public-domain photographs, postcards and historical illustrations, preserved byte-for-byte without resizing or transcoding. Each was downloaded from its Wikimedia Commons file page, where the license is marked Public domain; the linked file page records the original source, author, date and public-domain rationale. The named museums do not endorse this project and these historical images are independent thematic selections, not official museum collection records. Selections, titles and viewing prompts are independent editorial work.

- `pd-capital-museum.jpg` · 1870年代的北京 · 北京孔庙 · [https://commons.wikimedia.org/wiki/File:Thomas_Child_-_Temple_of_Confucius%2C_Peking_NA01-63.jpg](https://commons.wikimedia.org/wiki/File:Thomas_Child_-_Temple_of_Confucius%2C_Peking_NA01-63.jpg) · `PUBLIC-DOMAIN`
- `pd-tianjin-museum.jpg` · 海河旧影 · 海河与奥匈桥 · [https://commons.wikimedia.org/wiki/File:Tientsin._Peiho_River_and_Austrian_Bridge%2C_c._1910.jpg](https://commons.wikimedia.org/wiki/File:Tientsin._Peiho_River_and_Austrian_Bridge%2C_c._1910.jpg) · `PUBLIC-DOMAIN`
- `pd-hebei-museum.jpg` · 热河旧影 · 热河明信片 · [https://commons.wikimedia.org/wiki/File:Jehol_postcard_from_1906_%28ChinaZeug.de%29_01.jpg](https://commons.wikimedia.org/wiki/File:Jehol_postcard_from_1906_%28ChinaZeug.de%29_01.jpg) · `PUBLIC-DOMAIN`
- `pd-shanxi-museum.jpg` · 九龙壁 · 大同九龙壁 · [https://commons.wikimedia.org/wiki/File:Nine-Dragon_Wall_on_Heyang_Street%2C_Datong.jpg](https://commons.wikimedia.org/wiki/File:Nine-Dragon_Wall_on_Heyang_Street%2C_Datong.jpg) · `PUBLIC-DOMAIN`
- `pd-inner-mongolia-museum.jpg` · 百灵庙旧影 · 百灵庙经轮 · [https://commons.wikimedia.org/wiki/File:PaiLingMiao_%E7%99%BE%E7%81%B5%E5%BA%99_prayerwheel_1934.jpg](https://commons.wikimedia.org/wiki/File:PaiLingMiao_%E7%99%BE%E7%81%B5%E5%BA%99_prayerwheel_1934.jpg) · `PUBLIC-DOMAIN`
- `pd-liaoning-provincial-museum.jpg` · 盛京宫殿鸟瞰 · 盛京宫殿鸟瞰图 · [https://commons.wikimedia.org/wiki/File:Bird%27s-eye_view_of_the_Mukden_Palace_LCCN2011660567.jpg](https://commons.wikimedia.org/wiki/File:Bird%27s-eye_view_of_the_Mukden_Palace_LCCN2011660567.jpg) · `PUBLIC-DOMAIN`
- `pd-jilin-provincial-museum.png` · 长春旧影 · 长春般若寺 · [https://commons.wikimedia.org/wiki/File:Banruo_Temple%2C_Changchun.png](https://commons.wikimedia.org/wiki/File:Banruo_Temple%2C_Changchun.png) · `PUBLIC-DOMAIN`
- `pd-heilongjiang-museum.jpg` · 松花江畔 · 松花江上的船只 · [https://commons.wikimedia.org/wiki/File:Boats_on_the_river%2C_Harbin_%281904%29.jpg](https://commons.wikimedia.org/wiki/File:Boats_on_the_river%2C_Harbin_%281904%29.jpg) · `PUBLIC-DOMAIN`
- `pd-shanghai-museum.jpg` · 上海老城厢 · 湖心亭 · [https://commons.wikimedia.org/wiki/File:Huxinting_or_Woo_Sing_Ding_%28%E6%B9%96%E5%BF%83%E4%BA%AD%29%2C_Old_City%2C_Shanghai.jpg](https://commons.wikimedia.org/wiki/File:Huxinting_or_Woo_Sing_Ding_%28%E6%B9%96%E5%BF%83%E4%BA%AD%29%2C_Old_City%2C_Shanghai.jpg) · `PUBLIC-DOMAIN`
- `pd-nanjing-museum.jpg` · 江山如画·金山 · 金山寺与慈寿塔 · [https://commons.wikimedia.org/wiki/File:The_temple_of_Golden_Hill_with_pagoda%2C_Chinkiang_%281910%29.jpg](https://commons.wikimedia.org/wiki/File:The_temple_of_Golden_Hill_with_pagoda%2C_Chinkiang_%281910%29.jpg) · `PUBLIC-DOMAIN`
- `pd-zhejiang-provincial-museum.jpg` · 西湖与六和塔 · 杭州六和塔 · [https://commons.wikimedia.org/wiki/File:Liuhe_Pagoda_taken_by_Erwoxuan_Photo_Studio.jpg](https://commons.wikimedia.org/wiki/File:Liuhe_Pagoda_taken_by_Erwoxuan_Photo_Studio.jpg) · `PUBLIC-DOMAIN`
- `pd-anhui-museum.jpg` · 芜湖江岸 · 从长江看芜湖 · [https://commons.wikimedia.org/wiki/File:K%C3%ADna%2C_Wuhu_l%C3%A1tk%C3%A9pe_a_Jangce_foly%C3%B3r%C3%B3l._Fortepan_95279.jpg](https://commons.wikimedia.org/wiki/File:K%C3%ADna%2C_Wuhu_l%C3%A1tk%C3%A9pe_a_Jangce_foly%C3%B3r%C3%B3l._Fortepan_95279.jpg) · `PUBLIC-DOMAIN`
- `pd-fujian-museum.jpg` · 泉州旧影 · 泉州牌坊 · [https://commons.wikimedia.org/wiki/File:Quanzhou_Gate%2C_Lai_Afong%2C_c1870.jpg](https://commons.wikimedia.org/wiki/File:Quanzhou_Gate%2C_Lai_Afong%2C_c1870.jpg) · `PUBLIC-DOMAIN`
- `pd-jiangxi-provincial-museum.jpg` · 九江码头旧影 · 九江码头 · [https://commons.wikimedia.org/wiki/File:KIU-KIANG_WHARF.jpg](https://commons.wikimedia.org/wiki/File:KIU-KIANG_WHARF.jpg) · `PUBLIC-DOMAIN`
- `pd-shandong-museum.jpg` · 青岛街景 · 中山路与湖北路路口 · [https://commons.wikimedia.org/wiki/File:%E9%9D%92%E5%B2%9B%E4%B8%AD%E5%B1%B1%E8%B7%AF%E6%B9%96%E5%8C%97%E8%B7%AF%E8%B7%AF%E5%8F%A31920%E5%B9%B4%E4%BB%A3.jpg](https://commons.wikimedia.org/wiki/File:%E9%9D%92%E5%B2%9B%E4%B8%AD%E5%B1%B1%E8%B7%AF%E6%B9%96%E5%8C%97%E8%B7%AF%E8%B7%AF%E5%8F%A31920%E5%B9%B4%E4%BB%A3.jpg) · `PUBLIC-DOMAIN`
- `pd-henan-museum.jpg` · 河南旧影（1908） · 河南寺庙与运河 · [https://commons.wikimedia.org/wiki/File:Tcitp_d078_temple_and_canal_of_honan.jpg](https://commons.wikimedia.org/wiki/File:Tcitp_d078_temple_and_canal_of_honan.jpg) · `PUBLIC-DOMAIN`
- `pd-hubei-provincial-museum.jpg` · 武昌旧影 · 武昌城楼 · [https://commons.wikimedia.org/wiki/File:THE_WU-CHANG_TOWER.jpg](https://commons.wikimedia.org/wiki/File:THE_WU-CHANG_TOWER.jpg) · `PUBLIC-DOMAIN`
- `pd-hunan-museum.jpg` · 湖南梯田 · 湖南山谷梯田 · [https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Valley_of_terraced_rice_fields_-_Hunan_province_-_China.jpg](https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Valley_of_terraced_rice_fields_-_Hunan_province_-_China.jpg) · `PUBLIC-DOMAIN`
- `pd-guangdong-museum.jpg` · 珠江与广州 · 珠江帆船 · [https://commons.wikimedia.org/wiki/File:Junks_and_Sampans_on_the_Pearl_River%2C_with_the_Dutch_Folly_Fort_and_Canton_beyond_CSK_2011.jpg](https://commons.wikimedia.org/wiki/File:Junks_and_Sampans_on_the_Pearl_River%2C_with_the_Dutch_Folly_Fort_and_Canton_beyond_CSK_2011.jpg) · `PUBLIC-DOMAIN`
- `pd-guangxi-museum.jpg` · 镇南关旧影 · 镇南关 · [https://commons.wikimedia.org/wiki/File:%E9%8E%AE%E5%8D%97%E9%97%9C.jpg](https://commons.wikimedia.org/wiki/File:%E9%8E%AE%E5%8D%97%E9%97%9C.jpg) · `PUBLIC-DOMAIN`
- `pd-hainan-museum.jpg` · 海口旧影 · 海口门户 · [https://commons.wikimedia.org/wiki/File:HOI-HOW%2C_THE_PROPOSED_NEW_TREATY_PORT%2C_ISLAND_OF_HAINAN.jpg](https://commons.wikimedia.org/wiki/File:HOI-HOW%2C_THE_PROPOSED_NEW_TREATY_PORT%2C_ISLAND_OF_HAINAN.jpg) · `PUBLIC-DOMAIN`
- `pd-chongqing-three-gorges-museum.jpg` · 万州与三峡 · 万州孟尼桥 · [https://commons.wikimedia.org/wiki/File:Mennie_Bridge_at_Wan-Hsien.jpg](https://commons.wikimedia.org/wiki/File:Mennie_Bridge_at_Wan-Hsien.jpg) · `PUBLIC-DOMAIN`
- `pd-sichuan-museum.jpg` · 成都东门旧影 · 成都东门 · [https://commons.wikimedia.org/wiki/File:East_Gate_of_Chengdu%27s_City_Wall.jpg](https://commons.wikimedia.org/wiki/File:East_Gate_of_Chengdu%27s_City_Wall.jpg) · `PUBLIC-DOMAIN`
- `pd-guizhou-museum.jpg` · 贵州旧影（1853） · 镇宁布依族 · [https://commons.wikimedia.org/wiki/File:Members_of_the_Bouyei_ethnic_group_in_Zhenning%2C_Guizhou_%281853%29.jpg](https://commons.wikimedia.org/wiki/File:Members_of_the_Bouyei_ethnic_group_in_Zhenning%2C_Guizhou_%281853%29.jpg) · `PUBLIC-DOMAIN`
- `pd-yunnan-provincial-museum.jpg` · 昆明金殿 · 昆明金殿 · [https://commons.wikimedia.org/wiki/File:The_Golden_Temple%2C_Kunming%2C_1911.jpg](https://commons.wikimedia.org/wiki/File:The_Golden_Temple%2C_Kunming%2C_1911.jpg) · `PUBLIC-DOMAIN`
- `pd-tibet-museum.jpg` · 1900年的拉萨 · 拉萨布达拉宫 · [https://commons.wikimedia.org/wiki/File:Potala_Palace_from_the_West-Northwest_side%2C_Tsybikov-Smithsonian-1905-Plate-5.jpg](https://commons.wikimedia.org/wiki/File:Potala_Palace_from_the_West-Northwest_side%2C_Tsybikov-Smithsonian-1905-Plate-5.jpg) · `PUBLIC-DOMAIN`
- `pd-shaanxi-history-official.jpg` · 西安旧影（1911） · 大雁塔 · [https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E5%AE%89%E5%BA%9C%E5%A4%A7%E9%9B%81%E5%A1%94.jpg](https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E5%AE%89%E5%BA%9C%E5%A4%A7%E9%9B%81%E5%A1%94.jpg) · `PUBLIC-DOMAIN`
- `pd-gansu-provincial-museum.png` · 兰州旧影（1875） · 兰州西门 · [https://commons.wikimedia.org/wiki/File:West_Gate_of_City_Wall_of_Lanzhou%2C_Gansu_Province%2C_China%2C_1875_WDL2082.png](https://commons.wikimedia.org/wiki/File:West_Gate_of_City_Wall_of_Lanzhou%2C_Gansu_Province%2C_China%2C_1875_WDL2082.png) · `PUBLIC-DOMAIN`
- `pd-qinghai-provincial-museum.jpg` · 循化旧影（1933） · 循化清真寺礼拜堂 · [https://commons.wikimedia.org/wiki/File:Gai_zi_mosque_prayer_hall_in_Salar_Xunhua_county_in_Qinghai.jpg](https://commons.wikimedia.org/wiki/File:Gai_zi_mosque_prayer_hall_in_Salar_Xunhua_county_in_Qinghai.jpg) · `PUBLIC-DOMAIN`
- `pd-ningxia-museum.jpg` · 民国时期的宁夏 · 中阿学校门楼 · [https://commons.wikimedia.org/wiki/File:Gatehouse_of_a_Sino_Arabic_school_near_Ningxia.jpg](https://commons.wikimedia.org/wiki/File:Gatehouse_of_a_Sino_Arabic_school_near_Ningxia.jpg) · `PUBLIC-DOMAIN`
- `pd-xinjiang-regional-museum.jpg` · 喀什旧影（1915） · 喀什城墙 · [https://commons.wikimedia.org/wiki/File:The_City_Wall_of_Kashgar.jpg](https://commons.wikimedia.org/wiki/File:The_City_Wall_of_Kashgar.jpg) · `PUBLIC-DOMAIN`
- `pd-hk-palace-museum.jpg` · 九龙旧影（1910年代） · 从白鹤山俯瞰九龙寨城 · [https://commons.wikimedia.org/wiki/File:%E7%99%BD%E9%B6%B4%E5%B1%B1%E4%BF%AF%E7%9E%B0%E4%B9%9D%E9%BE%8D%E5%AF%A8%E5%9F%8E_Looking_down_Kowloon_Walled_City_from_Pak_Hok_San_%E4%B9%9D%E9%BE%8D%E8%A1%97_Kowloon_Street%2C_1910s.jpg](https://commons.wikimedia.org/wiki/File:%E7%99%BD%E9%B6%B4%E5%B1%B1%E4%BF%AF%E7%9E%B0%E4%B9%9D%E9%BE%8D%E5%AF%A8%E5%9F%8E_Looking_down_Kowloon_Walled_City_from_Pak_Hok_San_%E4%B9%9D%E9%BE%8D%E8%A1%97_Kowloon_Street%2C_1910s.jpg) · `PUBLIC-DOMAIN`
- `pd-macau-museum.jpg` · 澳门旧影 · 澳门妈阁庙 · [https://commons.wikimedia.org/wiki/File:Macok_Temple_at_Macao.jpg](https://commons.wikimedia.org/wiki/File:Macok_Temple_at_Macao.jpg) · `PUBLIC-DOMAIN`
- `pd-national-palace-museum.jpg` · 台南旧影 · 台南大南门 · [https://commons.wikimedia.org/wiki/File:City_Gate_Tainan.jpg](https://commons.wikimedia.org/wiki/File:City_Gate_Tainan.jpg) · `PUBLIC-DOMAIN`

## Pilot batch: 10 museums (PUBLIC-DOMAIN WebP thumbnails)

The following `pd-*-NN.webp` files are compressed WebP thumbnails (max width 1200px) derived from Wikimedia Commons files whose license is marked Public domain. Each source field points to the Commons file page with author, date and public-domain rationale. Historical images are independent thematic selections, not official museum collection records.

- 首都博物馆 (`capital-museum`):
  - `pd-capital-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:VIEW_OF_THE_CENTRAL_STREET_IN_THE_CHINESE_QUARTER_OF_PEKING.jpg](https://commons.wikimedia.org/wiki/File:VIEW_OF_THE_CENTRAL_STREET_IN_THE_CHINESE_QUARTER_OF_PEKING.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Breach_in_a_city_wall%2C_with_rickshaws_and_Sikh_trooper%2C_Beijing%2C_ca.1900.jpg](https://commons.wikimedia.org/wiki/File:Breach_in_a_city_wall%2C_with_rickshaws_and_Sikh_trooper%2C_Beijing%2C_ca.1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Thomas_Child_-_Gate_tower_of_Qianmen_and_city_walls%2C_Peking_NA01-65.jpg](https://commons.wikimedia.org/wiki/File:Thomas_Child_-_Gate_tower_of_Qianmen_and_city_walls%2C_Peking_NA01-65.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Thomas_Child_-_Market_by_Dongsi_Pailou%2C_Peking_NA01-73.jpg](https://commons.wikimedia.org/wiki/File:Thomas_Child_-_Market_by_Dongsi_Pailou%2C_Peking_NA01-73.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Thomas_Child%2C_Stone_Junk%2C_Summer_Palace.jpg](https://commons.wikimedia.org/wiki/File:Thomas_Child%2C_Stone_Junk%2C_Summer_Palace.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Peking_-_inside_view_of_gateway_leading_toward_the_Emperor%27s_Palace_LCCN2004707501.jpg](https://commons.wikimedia.org/wiki/File:Peking_-_inside_view_of_gateway_leading_toward_the_Emperor%27s_Palace_LCCN2004707501.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:ANCIENT_BUDDHIST_ARCH_AT_KEW-YUNG-KWAN%2C_NANKOW_PASS.jpg](https://commons.wikimedia.org/wiki/File:ANCIENT_BUDDHIST_ARCH_AT_KEW-YUNG-KWAN%2C_NANKOW_PASS.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Belvedere_of_the_God_of_Literature%2C_Summer_Palace%2C_Beijing%2C_6%E2%80%9318_October%2C_1860_%28cropped%29.jpg](https://commons.wikimedia.org/wiki/File:Belvedere_of_the_God_of_Literature%2C_Summer_Palace%2C_Beijing%2C_6%E2%80%9318_October%2C_1860_%28cropped%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Belvedere_of_the_God_of_Literature%2C_Summer_Palace%2C_Beijing%2C_6%E2%80%9318_October%2C_1860.jpg](https://commons.wikimedia.org/wiki/File:Belvedere_of_the_God_of_Literature%2C_Summer_Palace%2C_Beijing%2C_6%E2%80%9318_October%2C_1860.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:737_Peking_scenes%2C_ca_1900_%28CHANDLESS_4%29.jpeg](https://commons.wikimedia.org/wiki/File:737_Peking_scenes%2C_ca_1900_%28CHANDLESS_4%29.jpeg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Thomas_Child%2C_Pe-Yun-Tze%2C_Azure_Cloud_Temple.jpg](https://commons.wikimedia.org/wiki/File:Thomas_Child%2C_Pe-Yun-Tze%2C_Azure_Cloud_Temple.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Bird%27s-eye_view_of_the_residential_compound_of_a_nobleman_in_Beijing%3B_includes_Chinese_language_characters_identifying_features_of_the_residence_LCCN2011660682.jpg](https://commons.wikimedia.org/wiki/File:Bird%27s-eye_view_of_the_residential_compound_of_a_nobleman_in_Beijing%3B_includes_Chinese_language_characters_identifying_features_of_the_residence_LCCN2011660682.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Deutsche_Parade_anl%C3%A4sslich_des_Geburtstages_Sr._Majest%C3%A4t_1901_1.jpg](https://commons.wikimedia.org/wiki/File:Deutsche_Parade_anl%C3%A4sslich_des_Geburtstages_Sr._Majest%C3%A4t_1901_1.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Top_of_the_Wall_from_Anting_Gate%2C_Peking.jpg](https://commons.wikimedia.org/wiki/File:Top_of_the_Wall_from_Anting_Gate%2C_Peking.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:Meridian_Gate_Beijing_Pre_1900.jpg](https://commons.wikimedia.org/wiki/File:Meridian_Gate_Beijing_Pre_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Die_Kaiserstadt_in_den_H%C3%A4nden_der_Verb%C3%BCndeten._Trauergottesdienst_anl%C3%A4sslich_des_Todes_der_K%C3%B6nigin_Victoria_von_England_am_2._Februar_1901.jpg](https://commons.wikimedia.org/wiki/File:Die_Kaiserstadt_in_den_H%C3%A4nden_der_Verb%C3%BCndeten._Trauergottesdienst_anl%C3%A4sslich_des_Todes_der_K%C3%B6nigin_Victoria_von_England_am_2._Februar_1901.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:River_View_with_Seventeen_Arch_Bridge%2C_Yuan_Ming_Yuan%2C_Peking_LACMA_M.83.302.34.jpg](https://commons.wikimedia.org/wiki/File:River_View_with_Seventeen_Arch_Bridge%2C_Yuan_Ming_Yuan%2C_Peking_LACMA_M.83.302.34.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Pagoda_at_Old_Summer_Palace%2C_Yu-chuan_Shan%2C_Jade_Spring_Hill_LACMA_M.83.302.36.jpg](https://commons.wikimedia.org/wiki/File:Pagoda_at_Old_Summer_Palace%2C_Yu-chuan_Shan%2C_Jade_Spring_Hill_LACMA_M.83.302.36.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Literary_agent.jpg](https://commons.wikimedia.org/wiki/File:Literary_agent.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Wo-foh-sze_Monastery%2C_Yuen_Ming_Yuen.jpg](https://commons.wikimedia.org/wiki/File:Wo-foh-sze_Monastery%2C_Yuen_Ming_Yuen.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Old_Wang.jpg](https://commons.wikimedia.org/wiki/File:Old_Wang.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Yuan_Shih-Kai%2C_from_Portraits_of_unidentified_Asians%2C_ca._1900-1920_%28cropped%29.jpg](https://commons.wikimedia.org/wiki/File:Yuan_Shih-Kai%2C_from_Portraits_of_unidentified_Asians%2C_ca._1900-1920_%28cropped%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Tsenyi_Khempo%2C_Tibetan_Buddhist_monk%2C_c._1900.jpg](https://commons.wikimedia.org/wiki/File:Tsenyi_Khempo%2C_Tibetan_Buddhist_monk%2C_c._1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Peking%2C_gate_of_Lama_temple_LCCN2006689694.jpg](https://commons.wikimedia.org/wiki/File:Peking%2C_gate_of_Lama_temple_LCCN2006689694.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Yuan_Shih-Kai%2C_from_Portraits_of_unidentified_Asians%2C_ca._1900-1920.jpg](https://commons.wikimedia.org/wiki/File:Yuan_Shih-Kai%2C_from_Portraits_of_unidentified_Asians%2C_ca._1900-1920.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:CENOTAPH_ERECTED_TO_THE_BANJIN_LAMA_OF_THIBET.jpg](https://commons.wikimedia.org/wiki/File:CENOTAPH_ERECTED_TO_THE_BANJIN_LAMA_OF_THIBET.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-28.webp` · [https://commons.wikimedia.org/wiki/File:Foot_binding-_wealthy_Chinese_women.jpg](https://commons.wikimedia.org/wiki/File:Foot_binding-_wealthy_Chinese_women.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-29.webp` · [https://commons.wikimedia.org/wiki/File:Dalai_Lama%2C_Calcutta%2C_1910_from_the_George_Ernest_Morrison_collection_-_photograph_by_Johnston_and_Hoffmann%2C_Calcutta_%284168377970%29.jpg](https://commons.wikimedia.org/wiki/File:Dalai_Lama%2C_Calcutta%2C_1910_from_the_George_Ernest_Morrison_collection_-_photograph_by_Johnston_and_Hoffmann%2C_Calcutta_%284168377970%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-capital-museum-30.webp` · [https://commons.wikimedia.org/wiki/File:P%C3%89KIN._Sc%C3%A8ne_de_rue_-_PEKING_Street_Life_-_1905_%28ChinaZeug.de%29.jpg](https://commons.wikimedia.org/wiki/File:P%C3%89KIN._Sc%C3%A8ne_de_rue_-_PEKING_Street_Life_-_1905_%28ChinaZeug.de%29.jpg) · `PUBLIC-DOMAIN`


- 福建博物院 (`fujian-museum`):
  - `pd-fujian-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Bridge_across_harbor%2C_Fujian%2C_China%2C_ca._1910_%28impa-m14125%29.jpg](https://commons.wikimedia.org/wiki/File:Bridge_across_harbor%2C_Fujian%2C_China%2C_ca._1910_%28impa-m14125%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Bridge_over_river%2C_Fuzhou%2C_Fujian%2C_China%2C_ca.1911-1913_%28impa-m5769%29.jpg](https://commons.wikimedia.org/wiki/File:Bridge_over_river%2C_Fuzhou%2C_Fujian%2C_China%2C_ca.1911-1913_%28impa-m5769%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Chin-Chew.jpg](https://commons.wikimedia.org/wiki/File:Chin-Chew.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Loewentheil-JohnThomson-Island_Pagoda.jpg](https://commons.wikimedia.org/wiki/File:Loewentheil-JohnThomson-Island_Pagoda.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Ging-sang-se_Hokchew.jpg](https://commons.wikimedia.org/wiki/File:Ging-sang-se_Hokchew.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Photograph_of_The_Hongkong_and_Shanghai_Banking_Corporation_branch_in_Amoy_%28Xiamen%29%2C_China.jpg](https://commons.wikimedia.org/wiki/File:Photograph_of_The_Hongkong_and_Shanghai_Banking_Corporation_branch_in_Amoy_%28Xiamen%29%2C_China.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Rapids_near_Yen-Ping_City%2C_River_Min.jpg](https://commons.wikimedia.org/wiki/File:Rapids_near_Yen-Ping_City%2C_River_Min.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Yuen-fu_Monastery%2C_Fukien_Province.jpg](https://commons.wikimedia.org/wiki/File:Yuen-fu_Monastery%2C_Fukien_Province.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Bridge_of_cloudy_hills.JPG](https://commons.wikimedia.org/wiki/File:Bridge_of_cloudy_hills.JPG) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Tcitp_d034_city_of_amoy_from_the_tombs.jpg](https://commons.wikimedia.org/wiki/File:Tcitp_d034_city_of_amoy_from_the_tombs.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Tcitp_d032_entrance_into_the_city_of_amoy.jpg](https://commons.wikimedia.org/wiki/File:Tcitp_d032_entrance_into_the_city_of_amoy.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Tcitp_d825_old_spanish_silver_coins_found_in_amoy.jpg](https://commons.wikimedia.org/wiki/File:Tcitp_d825_old_spanish_silver_coins_found_in_amoy.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:City_of_fuhchau.JPG](https://commons.wikimedia.org/wiki/File:City_of_fuhchau.JPG) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Zhenhai_tower_morrison.jpg](https://commons.wikimedia.org/wiki/File:Zhenhai_tower_morrison.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:THE_MORNING_BELL-YUEN-FU_MONASTERY.jpg](https://commons.wikimedia.org/wiki/File:THE_MORNING_BELL-YUEN-FU_MONASTERY.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:NATIVES-FUKIEN_PROVINCE.jpg](https://commons.wikimedia.org/wiki/File:NATIVES-FUKIEN_PROVINCE.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Overlooking_the_Wanshou_Bridge_by_Lai_Afong%2C_c1870.jpg](https://commons.wikimedia.org/wiki/File:Overlooking_the_Wanshou_Bridge_by_Lai_Afong%2C_c1870.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Up_country_Farm%2C_Fu_kien_Province.jpg](https://commons.wikimedia.org/wiki/File:Up_country_Farm%2C_Fu_kien_Province.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Buddhist_Temple%2C_Amoy.jpg](https://commons.wikimedia.org/wiki/File:Buddhist_Temple%2C_Amoy.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:YUENFU_MONASTERY.jpg](https://commons.wikimedia.org/wiki/File:YUENFU_MONASTERY.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:River_cargo%2C_Chiang_Chin%2C_Amoy_Interiour_%28NYPL_Hades-2359223-4043579%29.jpg](https://commons.wikimedia.org/wiki/File:River_cargo%2C_Chiang_Chin%2C_Amoy_Interiour_%28NYPL_Hades-2359223-4043579%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:AMOY_HARBOUR.jpg](https://commons.wikimedia.org/wiki/File:AMOY_HARBOUR.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:18th_Royal_Irish_at_Amoy.jpg](https://commons.wikimedia.org/wiki/File:18th_Royal_Irish_at_Amoy.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:18th_Royal_Irish_at_Amoy_%28cropped%29.jpg](https://commons.wikimedia.org/wiki/File:18th_Royal_Irish_at_Amoy_%28cropped%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Amoy%2C_China_a_temple_by_John_Thomson%2C_1870-1871.jpg](https://commons.wikimedia.org/wiki/File:Amoy%2C_China_a_temple_by_John_Thomson%2C_1870-1871.jpg) · `PUBLIC-DOMAIN`
  - `pd-fujian-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:William_Spooner_-_The_18th_%28Royal_Irish%29_Regiment_of_Foot.jpg](https://commons.wikimedia.org/wiki/File:William_Spooner_-_The_18th_%28Royal_Irish%29_Regiment_of_Foot.jpg) · `PUBLIC-DOMAIN`


- 河北博物院 (`hebei-museum`):
  - `pd-hebei-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Beijing_1900_Vicinity_FR.jpg](https://commons.wikimedia.org/wiki/File:Beijing_1900_Vicinity_FR.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Matteo_Ripa001_-_Morning_Glow_on_the_Western_Ridge.jpg](https://commons.wikimedia.org/wiki/File:Matteo_Ripa001_-_Morning_Glow_on_the_Western_Ridge.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:33._Pont_de_marbre_aux_Tombeaux_Si-Ling%2C_pres_Pekin.jpg](https://commons.wikimedia.org/wiki/File:33._Pont_de_marbre_aux_Tombeaux_Si-Ling%2C_pres_Pekin.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Morning_Mist_on_West_Ridge%2C_from_the_%22Imperial_Poems_on_the_Mountain_Estate_for_Escaping_the_Heat%22.jpg](https://commons.wikimedia.org/wiki/File:Morning_Mist_on_West_Ridge%2C_from_the_%22Imperial_Poems_on_the_Mountain_Estate_for_Escaping_the_Heat%22.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Banquet_in_Wanshuyuan_Garden.jpg](https://commons.wikimedia.org/wiki/File:Banquet_in_Wanshuyuan_Garden.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Sentry_at_Chajianling_Great_Wall%2C_autumn_1937.jpg](https://commons.wikimedia.org/wiki/File:Sentry_at_Chajianling_Great_Wall%2C_autumn_1937.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Peking_and_Nanking_Ancient_and_Modern_%28I%29.jpg](https://commons.wikimedia.org/wiki/File:Peking_and_Nanking_Ancient_and_Modern_%28I%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Im_Schlosspark_von_Jehol_%E2%85%A1.jpg](https://commons.wikimedia.org/wiki/File:Im_Schlosspark_von_Jehol_%E2%85%A1.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Eingang_in%27s_Grab_2.jpg](https://commons.wikimedia.org/wiki/File:Eingang_in%27s_Grab_2.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Gesamtansicht_von_der_gegen%C3%BCberliegenden_Nordmauer_des_Kaiserlichen_Schlossparks_aufgenommen.jpg](https://commons.wikimedia.org/wiki/File:Gesamtansicht_von_der_gegen%C3%BCberliegenden_Nordmauer_des_Kaiserlichen_Schlossparks_aufgenommen.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Das_Hauptgeb%C3%A4ude.jpg](https://commons.wikimedia.org/wiki/File:Das_Hauptgeb%C3%A4ude.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Im_Schlosspark_von_Jehol_%E2%85%A0.jpg](https://commons.wikimedia.org/wiki/File:Im_Schlosspark_von_Jehol_%E2%85%A0.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Tempel_am_Meere%2C_von_den_deutschen_Truppen_besetzt._4_km_von_Shanhaikuan.jpg](https://commons.wikimedia.org/wiki/File:Tempel_am_Meere%2C_von_den_deutschen_Truppen_besetzt._4_km_von_Shanhaikuan.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Marmorbr%C3%BCcken_und_Pavillon_mit_Gedenkstein_vor_dem_Tailing.jpg](https://commons.wikimedia.org/wiki/File:Marmorbr%C3%BCcken_und_Pavillon_mit_Gedenkstein_vor_dem_Tailing.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:Karte_der_Umgebung_von_Peking%2C_Scobel_1900.jpg](https://commons.wikimedia.org/wiki/File:Karte_der_Umgebung_von_Peking%2C_Scobel_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Der_Schlosspark_und_die_Tempel_von_Jehol_nach_einer_alten_chinesischen_Handzeichnung.jpg](https://commons.wikimedia.org/wiki/File:Der_Schlosspark_und_die_Tempel_von_Jehol_nach_einer_alten_chinesischen_Handzeichnung.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Erster_Hof_des_Tailing.jpg](https://commons.wikimedia.org/wiki/File:Erster_Hof_des_Tailing.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Zweiter_Hof_und_Hauptopferhalle_im_Tailing.jpg](https://commons.wikimedia.org/wiki/File:Zweiter_Hof_und_Hauptopferhalle_im_Tailing.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Aufgang_zum_dritten_Hof.jpg](https://commons.wikimedia.org/wiki/File:Aufgang_zum_dritten_Hof.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Tumulus_mit_Altar_f%C3%BCr_die_Opfer_des_Kaisers.jpg](https://commons.wikimedia.org/wiki/File:Tumulus_mit_Altar_f%C3%BCr_die_Opfer_des_Kaisers.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Kaiserlicher_Reisepalast_bei_Changshany%C3%BC_%E2%85%A1.jpg](https://commons.wikimedia.org/wiki/File:Kaiserlicher_Reisepalast_bei_Changshany%C3%BC_%E2%85%A1.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Kaiserlicher_Reisepalast_bei_Changshany%C3%BC_%E2%85%A3.jpg](https://commons.wikimedia.org/wiki/File:Kaiserlicher_Reisepalast_bei_Changshany%C3%BC_%E2%85%A3.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Kaiserlicher_Reisepalast_bei_Changshany%C3%BC_%E2%85%A2.jpg](https://commons.wikimedia.org/wiki/File:Kaiserlicher_Reisepalast_bei_Changshany%C3%BC_%E2%85%A2.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Aeusserer_Anstieg_des_Passes_von_Tzekingkuan.jpg](https://commons.wikimedia.org/wiki/File:Aeusserer_Anstieg_des_Passes_von_Tzekingkuan.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:LordMacartneyEmbassyToChina1793.jpg](https://commons.wikimedia.org/wiki/File:LordMacartneyEmbassyToChina1793.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:Le_Tour_du_monde-10-p317.jpg](https://commons.wikimedia.org/wiki/File:Le_Tour_du_monde-10-p317.jpg) · `PUBLIC-DOMAIN`
  - `pd-hebei-museum-28.webp` · [https://commons.wikimedia.org/wiki/File:S%C3%A9minaristes_chinois.JPG](https://commons.wikimedia.org/wiki/File:S%C3%A9minaristes_chinois.JPG) · `PUBLIC-DOMAIN`


- 河南博物院 (`henan-museum`):
  - `pd-henan-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Broomhall-The-baptism-of-a-Chinese-Moslem.png](https://commons.wikimedia.org/wiki/File:Broomhall-The-baptism-of-a-Chinese-Moslem.png) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Description_de_la_Chine_-_par_Lu-Ying-Yang%2C_r%C3%A9dig%C3%A9e_en_1686_-_btv1b53170136z_%280068_of_1602%29.jpg](https://commons.wikimedia.org/wiki/File:Description_de_la_Chine_-_par_Lu-Ying-Yang%2C_r%C3%A9dig%C3%A9e_en_1686_-_btv1b53170136z_%280068_of_1602%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Description_de_la_Chine_-_par_Lu-Ying-Yang%2C_r%C3%A9dig%C3%A9e_en_1686_-_btv1b53170136z_%280069_of_1602%29.jpg](https://commons.wikimedia.org/wiki/File:Description_de_la_Chine_-_par_Lu-Ying-Yang%2C_r%C3%A9dig%C3%A9e_en_1686_-_btv1b53170136z_%280069_of_1602%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Honan_-Henan-_-_Costumes_des_quatre_parties_du_monde%2C_grav%C3%A9s_dans_la_mani%C3%A8re_de_Luycken_%281670%29.jpg](https://commons.wikimedia.org/wiki/File:Honan_-Henan-_-_Costumes_des_quatre_parties_du_monde%2C_grav%C3%A9s_dans_la_mani%C3%A8re_de_Luycken_%281670%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2803_of_13%29.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2803_of_13%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2806_of_13%29.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2806_of_13%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2804_of_13%29.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2804_of_13%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2813_of_13%29.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2813_of_13%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2801_of_13%29.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2801_of_13%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2811_of_13%29.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2811_of_13%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2812_of_13%29.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2812_of_13%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2808_of_13%29.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2808_of_13%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2809_of_13%29.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2809_of_13%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2810_of_13%29.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_treize_feuilles_de_cartes_particuli%C3%A8res_formant_2_grandes_feuilles_-_btv1b55004481b_%2810_of_13%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:East_Market_street%2C_Kaifeng-1-.JPG](https://commons.wikimedia.org/wiki/File:East_Market_street%2C_Kaifeng-1-.JPG) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_%28tir%C3%A9e_du_P._Duhalde%29_%3B_grav%C3%A9_par_F._Baillieul_l%27ain%C3%A9_-_btv1b59630482.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_%28tir%C3%A9e_du_P._Duhalde%29_%3B_grav%C3%A9_par_F._Baillieul_l%27ain%C3%A9_-_btv1b59630482.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_%28tir%C3%A9e_du_P._Duhalde%29_-_btv1b5963049g.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_%28tir%C3%A9e_du_P._Duhalde%29_-_btv1b5963049g.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_%28par%29_J.-B._d%27Anville_-_btv1b530326579.jpg](https://commons.wikimedia.org/wiki/File:Province_de_Ho-nan_-_%28par%29_J.-B._d%27Anville_-_btv1b530326579.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Ho-nan_-_par_Jean-Baptiste_d%27Anville_-_btv1b53009107t.jpg](https://commons.wikimedia.org/wiki/File:Ho-nan_-_par_Jean-Baptiste_d%27Anville_-_btv1b53009107t.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Anville_Nouvel_atlas_de_la_Chine_-_Page33_ho_nan.jpg](https://commons.wikimedia.org/wiki/File:Anville_Nouvel_atlas_de_la_Chine_-_Page33_ho_nan.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Map_of_Henan_Province_by_T%C5%8Dj%C5%8D_Kindai.jpg](https://commons.wikimedia.org/wiki/File:Map_of_Henan_Province_by_T%C5%8Dj%C5%8D_Kindai.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Henan_quan_tu_LOC_96685909.jpg](https://commons.wikimedia.org/wiki/File:Henan_quan_tu_LOC_96685909.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:%E9%82%93%E5%B7%9E%E5%B7%9E%E6%B2%BB.jpg](https://commons.wikimedia.org/wiki/File:%E9%82%93%E5%B7%9E%E5%B7%9E%E6%B2%BB.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Territories_of_relief_during_the_famine_in_China_around_1880.jpg](https://commons.wikimedia.org/wiki/File:Territories_of_relief_during_the_famine_in_China_around_1880.jpg) · `PUBLIC-DOMAIN`
  - `pd-henan-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--20%E6%B2%B3%E5%8D%97%E7%9C%81.jpg](https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--20%E6%B2%B3%E5%8D%97%E7%9C%81.jpg) · `PUBLIC-DOMAIN`


- 山东博物馆 (`shandong-museum`):
  - `pd-shandong-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:USS_Hart_%28DM-8%29_in_the_harbour_of_Chefoo%2C_China%2C_on_9_September_1928_%28NH_64571%29.jpg](https://commons.wikimedia.org/wiki/File:USS_Hart_%28DM-8%29_in_the_harbour_of_Chefoo%2C_China%2C_on_9_September_1928_%28NH_64571%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:1899_manuscript_view_of_Qingdao.jpg](https://commons.wikimedia.org/wiki/File:1899_manuscript_view_of_Qingdao.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Postkarten_ca_1900_Holz.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Postkarten_ca_1900_Holz.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Postkarten_ca_1900_Bismarckkasernen.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Postkarten_ca_1900_Bismarckkasernen.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Postkarten_ca_1900_Kiautschou.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Postkarten_ca_1900_Kiautschou.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Postkarten_ca_1900_Gouverneurswohnhaus.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Postkarten_ca_1900_Gouverneurswohnhaus.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Postkarten_ca_1900_Gouverneurshaus.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Postkarten_ca_1900_Gouverneurshaus.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Tsintau_Kiautshou_Die_Chinesen_Kompanie_1902.jpg](https://commons.wikimedia.org/wiki/File:Tsintau_Kiautshou_Die_Chinesen_Kompanie_1902.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Partie_aus_der_Tsingtauer_Schweiz_1906.jpg](https://commons.wikimedia.org/wiki/File:Partie_aus_der_Tsingtauer_Schweiz_1906.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Signalstation_auf_dem_Signalberg_1901.jpg](https://commons.wikimedia.org/wiki/File:Signalstation_auf_dem_Signalberg_1901.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Kiautschou_Princess_Irenen_Strasse_1903.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Kiautschou_Princess_Irenen_Strasse_1903.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Z._Province_Shantung_showing_markets%2C_towns_and_district_for_strawbraid_and_silk_produce%2C_places_where_the_poppy_is_grewn_and_opium_produced%2C_coal_mines_that_have_seen_and_are_new_worked%2C_the_gold_mines_at_Minghai..._-_btv1b53058772z.jpg](https://commons.wikimedia.org/wiki/File:Z._Province_Shantung_showing_markets%2C_towns_and_district_for_strawbraid_and_silk_produce%2C_places_where_the_poppy_is_grewn_and_opium_produced%2C_coal_mines_that_have_seen_and_are_new_worked%2C_the_gold_mines_at_Minghai..._-_btv1b53058772z.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:SMS_Torpedoboot_1903.jpg](https://commons.wikimedia.org/wiki/File:SMS_Torpedoboot_1903.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Gouvernements_Lazarett_1909.jpg](https://commons.wikimedia.org/wiki/File:Gouvernements_Lazarett_1909.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:A_Street_in_Chefoo%2C_China_%281910%29_02.jpg](https://commons.wikimedia.org/wiki/File:A_Street_in_Chefoo%2C_China_%281910%29_02.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Gouvernements-Lazarett_%281910%29.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Gouvernements-Lazarett_%281910%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Badestrand_ca_1900.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Badestrand_ca_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Mecklenburghaus_ca_1900.jpg](https://commons.wikimedia.org/wiki/File:Mecklenburghaus_ca_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Prinz_Heinrich_Strasse_1910.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Prinz_Heinrich_Strasse_1910.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_von_S%C3%BCden_gesehen_ca_1900.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_von_S%C3%BCden_gesehen_ca_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Gouverneur_Wohnhaus_ca_1900.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Gouverneur_Wohnhaus_ca_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Kiautshou_Mecklenburghaus_1906.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Kiautshou_Mecklenburghaus_1906.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Prinz_Heinrich_Strasse_ca_1900.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Prinz_Heinrich_Strasse_ca_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Kiatschou_in_den_Bergen_1900.jpg](https://commons.wikimedia.org/wiki/File:Kiatschou_in_den_Bergen_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Tsingtau_Iltiskasernen_1911.jpg](https://commons.wikimedia.org/wiki/File:Tsingtau_Iltiskasernen_1911.jpg) · `PUBLIC-DOMAIN`
  - `pd-shandong-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Shantung_plow.jpg](https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Shantung_plow.jpg) · `PUBLIC-DOMAIN`


- 上海博物馆 (`shanghai-museum`):
  - `pd-shanghai-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:A_man_working_as_a_combination_letter-writer_and_fortune-teller_and_a_man_working_as_a_barber_in_the_same_street%2C_Shanghai%2C_Shanghai_Shi%2C_China%2C_ca.1900-1919_%28IMP-YDS-RG008-358-0008-0056%29.jpg](https://commons.wikimedia.org/wiki/File:A_man_working_as_a_combination_letter-writer_and_fortune-teller_and_a_man_working_as_a_barber_in_the_same_street%2C_Shanghai%2C_Shanghai_Shi%2C_China%2C_ca.1900-1919_%28IMP-YDS-RG008-358-0008-0056%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Portraits_of_a_Chinese_man_selling_vegetables%2C_a_woman_and_child_beggar%2C_a_woman_from_Macau%2C_and_a_bureaucrat_%28Mandarin%29_LCCN2011660101.jpg](https://commons.wikimedia.org/wiki/File:Portraits_of_a_Chinese_man_selling_vegetables%2C_a_woman_and_child_beggar%2C_a_woman_from_Macau%2C_and_a_bureaucrat_%28Mandarin%29_LCCN2011660101.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Old_man_in_spectacles_LCCN2011660123.jpg](https://commons.wikimedia.org/wiki/File:Old_man_in_spectacles_LCCN2011660123.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Foochau_woman_LCCN2011660117.jpg](https://commons.wikimedia.org/wiki/File:Foochau_woman_LCCN2011660117.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Foochau_woman_LCCN2011660115.jpg](https://commons.wikimedia.org/wiki/File:Foochau_woman_LCCN2011660115.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Metropole_Hotel_under_construction%2C_Shanghai%2C_15_September_1930.jpg](https://commons.wikimedia.org/wiki/File:Metropole_Hotel_under_construction%2C_Shanghai%2C_15_September_1930.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Busy_street_with_market_stalls%2C_Shanghai%2C_1890s.jpg](https://commons.wikimedia.org/wiki/File:Busy_street_with_market_stalls%2C_Shanghai%2C_1890s.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:1940_in_Shanghai_-_street.jpg](https://commons.wikimedia.org/wiki/File:1940_in_Shanghai_-_street.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Shanghai_Old_City_Small_Eastern_Gate.jpg](https://commons.wikimedia.org/wiki/File:Shanghai_Old_City_Small_Eastern_Gate.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Outside_moat_of_the_Old_City_of_Shanghai.jpg](https://commons.wikimedia.org/wiki/File:Outside_moat_of_the_Old_City_of_Shanghai.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Officials_of_the_Old_City_of_Shanghai.jpg](https://commons.wikimedia.org/wiki/File:Officials_of_the_Old_City_of_Shanghai.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Shanghai_Old_City_Shuimen.jpg](https://commons.wikimedia.org/wiki/File:Shanghai_Old_City_Shuimen.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Dismantlement_of_the_Shanghai_Old_City_walls.jpg](https://commons.wikimedia.org/wiki/File:Dismantlement_of_the_Shanghai_Old_City_walls.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Portraits_of_a_Chinese_beggar%2C_a_man_being_punished_with_his_head_in_a_canque%2C_a_woman_washing_her_feet_and_a_toy_seller_LCCN2011660107.jpg](https://commons.wikimedia.org/wiki/File:Portraits_of_a_Chinese_beggar%2C_a_man_being_punished_with_his_head_in_a_canque%2C_a_woman_washing_her_feet_and_a_toy_seller_LCCN2011660107.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:Portraits_of_a_Chinese_woman_holding_a_boy%2C_an_elderly_man_wearing_glasses%2C_two_women%2C_and_a_two_needlewomen_with_baskets_LCCN2011660108.jpg](https://commons.wikimedia.org/wiki/File:Portraits_of_a_Chinese_woman_holding_a_boy%2C_an_elderly_man_wearing_glasses%2C_two_women%2C_and_a_two_needlewomen_with_baskets_LCCN2011660108.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Old_city%2C_Shanghai_%28NYPL_Hades-2359399-4043755%29.jpg](https://commons.wikimedia.org/wiki/File:Old_city%2C_Shanghai_%28NYPL_Hades-2359399-4043755%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Street_scene_in_Chinese_City_%28NYPL_Hades-2359409-4043765%29.jpg](https://commons.wikimedia.org/wiki/File:Street_scene_in_Chinese_City_%28NYPL_Hades-2359409-4043765%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:China_Youth_Asia_Walking_Team_1930.jpg](https://commons.wikimedia.org/wiki/File:China_Youth_Asia_Walking_Team_1930.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:%E5%AD%99%E4%B8%AD%E5%B1%B1%E3%80%81%E9%BB%84%E5%85%B4%E4%B8%8E%E6%97%A5%E6%9C%AC%E4%BA%BA%E5%A3%AB%E5%90%88%E5%BD%B1.jpg](https://commons.wikimedia.org/wiki/File:%E5%AD%99%E4%B8%AD%E5%B1%B1%E3%80%81%E9%BB%84%E5%85%B4%E4%B8%8E%E6%97%A5%E6%9C%AC%E4%BA%BA%E5%A3%AB%E5%90%88%E5%BD%B1.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Boy_with_tray_LCCN2011660133.jpg](https://commons.wikimedia.org/wiki/File:Boy_with_tray_LCCN2011660133.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Native_of_Hong_Kong_LCCN2011660125.jpg](https://commons.wikimedia.org/wiki/File:Native_of_Hong_Kong_LCCN2011660125.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Punishment_of_the_canque%2C_1870_LCCN2011660126.jpg](https://commons.wikimedia.org/wiki/File:Punishment_of_the_canque%2C_1870_LCCN2011660126.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Guards_of_Shanghai_Old_City.jpg](https://commons.wikimedia.org/wiki/File:Guards_of_Shanghai_Old_City.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Shanghai_walls_of_the_Old_City.jpg](https://commons.wikimedia.org/wiki/File:Shanghai_walls_of_the_Old_City.jpg) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Bund_in_1930_-_Shanghai_Urban_Planning_Exhibition_Center.JPG](https://commons.wikimedia.org/wiki/File:Bund_in_1930_-_Shanghai_Urban_Planning_Exhibition_Center.JPG) · `PUBLIC-DOMAIN`
  - `pd-shanghai-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:Dongbaoxing_Road_Gurdwara%2C_Shanghai%2C_China%2C_ca.1908.jpg](https://commons.wikimedia.org/wiki/File:Dongbaoxing_Road_Gurdwara%2C_Shanghai%2C_China%2C_ca.1908.jpg) · `PUBLIC-DOMAIN`


- 四川博物院 (`sichuan-museum`):
  - `pd-sichuan-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:WU-SHAN_GORGE%2C_PROVINCE_OF_SZECHUAN.jpg](https://commons.wikimedia.org/wiki/File:WU-SHAN_GORGE%2C_PROVINCE_OF_SZECHUAN.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Market_street_in_Szechuan.jpg](https://commons.wikimedia.org/wiki/File:Market_street_in_Szechuan.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Chengdu_City_Wall_and_Moat.png](https://commons.wikimedia.org/wiki/File:Chengdu_City_Wall_and_Moat.png) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Bird%27s_eye_view_of_old_Chengdu.png](https://commons.wikimedia.org/wiki/File:Bird%27s_eye_view_of_old_Chengdu.png) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Newly_completed_West_China_Union_University_gate.jpg](https://commons.wikimedia.org/wiki/File:Newly_completed_West_China_Union_University_gate.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Mrs._Chao%2C_the_Bible-woman_at_Sin-tien-ts%C3%AF.png](https://commons.wikimedia.org/wiki/File:Mrs._Chao%2C_the_Bible-woman_at_Sin-tien-ts%C3%AF.png) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:West_China_Union_University_gate_in_1921.jpg](https://commons.wikimedia.org/wiki/File:West_China_Union_University_gate_in_1921.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2802_of_32%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2802_of_32%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Great_Imperial_Stone_Road.jpg](https://commons.wikimedia.org/wiki/File:Great_Imperial_Stone_Road.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:USS_Tutuila_%28PR-4%29_at_Chungking%2C_China%2C_during_a_bombing_raid%2C_circa_in_1938.jpg](https://commons.wikimedia.org/wiki/File:USS_Tutuila_%28PR-4%29_at_Chungking%2C_China%2C_during_a_bombing_raid%2C_circa_in_1938.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:A_wandering_student_in_the_Far_East_vol.1_-_In_the_Tartar_city_Ch%27%C3%AAngtu.jpg](https://commons.wikimedia.org/wiki/File:A_wandering_student_in_the_Far_East_vol.1_-_In_the_Tartar_city_Ch%27%C3%AAngtu.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:SZECHUAN_TRADING_BOAT_1.jpg](https://commons.wikimedia.org/wiki/File:SZECHUAN_TRADING_BOAT_1.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Mountain_Scene%2C_Szechuan.jpg](https://commons.wikimedia.org/wiki/File:Mountain_Scene%2C_Szechuan.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:SZECHUAN_TRADING_BOAT_2.jpg](https://commons.wikimedia.org/wiki/File:SZECHUAN_TRADING_BOAT_2.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._II%2C_mai-juillet_1907_-_btv1b53187467h_%2851_of_51%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._II%2C_mai-juillet_1907_-_btv1b53187467h_%2851_of_51%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2831_of_32%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2831_of_32%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2830_of_32%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2830_of_32%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._II%2C_mai-juillet_1907_-_btv1b53187467h_%2849_of_51%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._II%2C_mai-juillet_1907_-_btv1b53187467h_%2849_of_51%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2805_of_32%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2805_of_32%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2804_of_32%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2804_of_32%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._II%2C_mai-juillet_1907_-_btv1b53187467h_%2801_of_51%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._II%2C_mai-juillet_1907_-_btv1b53187467h_%2801_of_51%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2801_of_32%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2801_of_32%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._II%2C_mai-juillet_1907_-_btv1b53187467h_%2850_of_51%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._II%2C_mai-juillet_1907_-_btv1b53187467h_%2850_of_51%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2829_of_32%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2829_of_32%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2808_of_32%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._I%2C_6_mai-30_juin_1907_-_btv1b53187468z_%2808_of_32%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-sichuan-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._II%2C_mai-juillet_1907_-_btv1b53187467h_%2834_of_51%29.jpg](https://commons.wikimedia.org/wiki/File:Carnets_de_route_de_la_Mission_d%27Ollone%2C_itin%C3%A9raires_au_Yunnan_et_au_S%C3%A9tcheuan._II%2C_mai-juillet_1907_-_btv1b53187467h_%2834_of_51%29.jpg) · `PUBLIC-DOMAIN`


- 天津博物馆 (`tianjin-museum`):
  - `pd-tianjin-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Aerial_view_of_Jingang_Bridge_%28Chin_Kang_Bridge%29%2C_canal_and_rivers%2C_Tianjin.jpg](https://commons.wikimedia.org/wiki/File:Aerial_view_of_Jingang_Bridge_%28Chin_Kang_Bridge%29%2C_canal_and_rivers%2C_Tianjin.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:VIEW_OF_A_CASTLE%2C_Near_the_City_of_Tien-sin.jpg](https://commons.wikimedia.org/wiki/File:VIEW_OF_A_CASTLE%2C_Near_the_City_of_Tien-sin.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Tianjin_Jinjiayao_Mosque_Late_Qing_Dynasty.jpg](https://commons.wikimedia.org/wiki/File:Tianjin_Jinjiayao_Mosque_Late_Qing_Dynasty.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Tientsin_American_concession_1900.jpg](https://commons.wikimedia.org/wiki/File:Tientsin_American_concession_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Tcitp_d104_pontoon_bridge_in_tientsin.jpg](https://commons.wikimedia.org/wiki/File:Tcitp_d104_pontoon_bridge_in_tientsin.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Tientsin_ca_1900.jpg](https://commons.wikimedia.org/wiki/File:Tientsin_ca_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Tcitp_d081_a_view_near_tientsin.jpg](https://commons.wikimedia.org/wiki/File:Tcitp_d081_a_view_near_tientsin.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Tcitp_d085_street_scene_in_tientsin.jpg](https://commons.wikimedia.org/wiki/File:Tcitp_d085_street_scene_in_tientsin.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Ladies_of_Volunteer_Nurses_Association_assisting_at_surgical_operations_ca_1900.jpg](https://commons.wikimedia.org/wiki/File:Ladies_of_Volunteer_Nurses_Association_assisting_at_surgical_operations_ca_1900.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Boxer_tianjing.jpg](https://commons.wikimedia.org/wiki/File:Boxer_tianjing.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:TEMPORARY_BUILDING_AT_TIEN-SIN.jpg](https://commons.wikimedia.org/wiki/File:TEMPORARY_BUILDING_AT_TIEN-SIN.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Tientsin_Yamen_1900_%28ChinaZeug.de%29.jpg](https://commons.wikimedia.org/wiki/File:Tientsin_Yamen_1900_%28ChinaZeug.de%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Tientsin_Club_and_Astor_House_Hotel_Tientsin_1902.jpg](https://commons.wikimedia.org/wiki/File:Tientsin_Club_and_Astor_House_Hotel_Tientsin_1902.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Beheadingchina2.jpg](https://commons.wikimedia.org/wiki/File:Beheadingchina2.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:Russischer_Bahnhof_und_Strasse_Tientsin.jpg](https://commons.wikimedia.org/wiki/File:Russischer_Bahnhof_und_Strasse_Tientsin.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Oeffentlicher_Garten_in_Tientsin_1901.jpg](https://commons.wikimedia.org/wiki/File:Oeffentlicher_Garten_in_Tientsin_1901.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Gordon_Hall_Tientsin_1907.jpg](https://commons.wikimedia.org/wiki/File:Gordon_Hall_Tientsin_1907.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Chinesische_Jugend_Tientsin_1905.jpg](https://commons.wikimedia.org/wiki/File:Chinesische_Jugend_Tientsin_1905.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Saengerinnen_Tientsin_1905.jpg](https://commons.wikimedia.org/wiki/File:Saengerinnen_Tientsin_1905.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Ein_chinesischer_Schauspieler_Tientsin_1905.jpg](https://commons.wikimedia.org/wiki/File:Ein_chinesischer_Schauspieler_Tientsin_1905.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Tientsin_1905.jpg](https://commons.wikimedia.org/wiki/File:Tientsin_1905.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Tientsin_Victoria_Road_1920s.jpg](https://commons.wikimedia.org/wiki/File:Tientsin_Victoria_Road_1920s.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Theatherszenen_Tientsin_1905.jpg](https://commons.wikimedia.org/wiki/File:Theatherszenen_Tientsin_1905.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Theaterszenen_Tientsin_1905.jpg](https://commons.wikimedia.org/wiki/File:Theaterszenen_Tientsin_1905.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Tientsin_1901.jpg](https://commons.wikimedia.org/wiki/File:Tientsin_1901.jpg) · `PUBLIC-DOMAIN`
  - `pd-tianjin-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:Tientsin_Russische_Soldaten_1905.jpg](https://commons.wikimedia.org/wiki/File:Tientsin_Russische_Soldaten_1905.jpg) · `PUBLIC-DOMAIN`


- 云南省博物馆 (`yunnan-provincial-museum`):
  - `pd-yunnan-provincial-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:HSA_0010-02-031-AL._Sicha_River_gorge_at_the_Renzi_Bridge_construction_site%2C_km._111.850._ca.1908.jpg](https://commons.wikimedia.org/wiki/File:HSA_0010-02-031-AL._Sicha_River_gorge_at_the_Renzi_Bridge_construction_site%2C_km._111.850._ca.1908.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Yingzhou_Pavilion_at_Nanhu_Lake_during_late_Qing_dynasty_%28French_PC%29.jpg](https://commons.wikimedia.org/wiki/File:Yingzhou_Pavilion_at_Nanhu_Lake_during_late_Qing_dynasty_%28French_PC%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:View_of_Du-Tian_Pavilion_in_Mong-Tse_of_Yunnan_-_%28MeisterDrucke-946725%29.jpg](https://commons.wikimedia.org/wiki/File:View_of_Du-Tian_Pavilion_in_Mong-Tse_of_Yunnan_-_%28MeisterDrucke-946725%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:YUNNAN_-_Mong-Tzeu_-_Rue_principale_de_Sin-Gnan-Soo_c%C3%B4t%C3%A9_sud_%281910s_PC%29.jpg](https://commons.wikimedia.org/wiki/File:YUNNAN_-_Mong-Tzeu_-_Rue_principale_de_Sin-Gnan-Soo_c%C3%B4t%C3%A9_sud_%281910s_PC%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:The_Taihegong_temple_in_Kunming.jpg](https://commons.wikimedia.org/wiki/File:The_Taihegong_temple_in_Kunming.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:VILLAGE_de_MAN-HAO_sur_le_fleuve_Rouge_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._103%2C_figure_1%29.jpg](https://commons.wikimedia.org/wiki/File:VILLAGE_de_MAN-HAO_sur_le_fleuve_Rouge_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._103%2C_figure_1%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:The_Pagoda_of_the_Hongsheng_Temple_in_1930s.jpg](https://commons.wikimedia.org/wiki/File:The_Pagoda_of_the_Hongsheng_Temple_in_1930s.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:NO.20_%E2%80%94_YUNNAN_%E2%80%94_UNE_RUE_DE_MONGTZ%C3%89.jpg](https://commons.wikimedia.org/wiki/File:NO.20_%E2%80%94_YUNNAN_%E2%80%94_UNE_RUE_DE_MONGTZ%C3%89.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E5%BE%B7%E5%AF%BA%E5%8F%8C%E5%A1%94_1929_%28Fel_042795-RE%29.jpg](https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E5%BE%B7%E5%AF%BA%E5%8F%8C%E5%A1%94_1929_%28Fel_042795-RE%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Two_picture_postcards_of_Mongtze_with_CIP_1c_and_Chinese_cds.jpg](https://commons.wikimedia.org/wiki/File:Two_picture_postcards_of_Mongtze_with_CIP_1c_and_Chinese_cds.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:HSA_0010-02-040-AL._Vue_du_fond%2C_de_la_boucle_km._111._ca.1908.jpg](https://commons.wikimedia.org/wiki/File:HSA_0010-02-040-AL._Vue_du_fond%2C_de_la_boucle_km._111._ca.1908.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:HSA_0010-05-042._In_the_tunnel%2C_view_of_the_bridge_at_km_112._ca.1908.jpg](https://commons.wikimedia.org/wiki/File:HSA_0010-05-042._In_the_tunnel%2C_view_of_the_bridge_at_km_112._ca.1908.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Rapide_de_Man-Hao_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._103%2C_figure_2%29.jpg](https://commons.wikimedia.org/wiki/File:Rapide_de_Man-Hao_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._103%2C_figure_2%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Pont-canal%2C_pour_le_r%C3%A9tablissement_d%27une_irrigation%2C_au_dessus_de_la_ligne_au_Km._408.72_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._242%2C_figure_5%29.jpg](https://commons.wikimedia.org/wiki/File:Pont-canal%2C_pour_le_r%C3%A9tablissement_d%27une_irrigation%2C_au_dessus_de_la_ligne_au_Km._408.72_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._242%2C_figure_5%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:Le_village_de_Lo-Chou%C3%AF-Tang_au_Km._144.4_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._85%2C_figure_1%29.jpg](https://commons.wikimedia.org/wiki/File:Le_village_de_Lo-Chou%C3%AF-Tang_au_Km._144.4_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._85%2C_figure_1%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Le_Village_d%27Apeu%2C_au_Km._88%2C_altitude_%281.200%29_%28La_ligne_passe_dans_la_vall%C3%A9e%2C_600_m._plus_bas%29_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._49%2C_figure_1%29.jpg](https://commons.wikimedia.org/wiki/File:Le_Village_d%27Apeu%2C_au_Km._88%2C_altitude_%281.200%29_%28La_ligne_passe_dans_la_vall%C3%A9e%2C_600_m._plus_bas%29_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._49%2C_figure_1%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Village_de_Lou-Fong-Tsouen%2C_au_Km._347.5_%28si%C3%A8ge_de_la_7me_section%29_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._224%2C_figure_3%29.jpg](https://commons.wikimedia.org/wiki/File:Village_de_Lou-Fong-Tsouen%2C_au_Km._347.5_%28si%C3%A8ge_de_la_7me_section%29_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._224%2C_figure_3%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:La_navigation_sur_le_fleuve_rouge_%28Jonques_chinoises_faisant_le_transport%2C_de_Laokay_%C3%A0_Man-Hao%29_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._256%2C_figure_2%29.jpg](https://commons.wikimedia.org/wiki/File:La_navigation_sur_le_fleuve_rouge_%28Jonques_chinoises_faisant_le_transport%2C_de_Laokay_%C3%A0_Man-Hao%29_%28Le_chemin_de_fer_du_Yunnan%2C_Tome_1%2C_p._256%2C_figure_2%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Parrot%27s_Beak_Mountain%2C_1911.jpg](https://commons.wikimedia.org/wiki/File:Parrot%27s_Beak_Mountain%2C_1911.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Hiahsen-tung_is_in_the_northwestern_part_of_the_City_of_Yunnanfu._Built_in_1779_by_gentry_and_a_priest_called_U-Hong.jpg](https://commons.wikimedia.org/wiki/File:Hiahsen-tung_is_in_the_northwestern_part_of_the_City_of_Yunnanfu._Built_in_1779_by_gentry_and_a_priest_called_U-Hong.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:The_Three_Pagodas_of_the_Chongsheng_Temple_in_1930s.jpg](https://commons.wikimedia.org/wiki/File:The_Three_Pagodas_of_the_Chongsheng_Temple_in_1930s.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:HSA_0010-05-035._Environs_de_Yun-Nan-Sen%2C_Pagoda_de_Si-li_Ngan._ca.1908.jpg](https://commons.wikimedia.org/wiki/File:HSA_0010-05-035._Environs_de_Yun-Nan-Sen%2C_Pagoda_de_Si-li_Ngan._ca.1908.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:HSA_0010-02-026-AL._Bridge_at_kilometer_93.5._ca.1908.jpg](https://commons.wikimedia.org/wiki/File:HSA_0010-02-026-AL._Bridge_at_kilometer_93.5._ca.1908.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:HSA_0010-02-058-AL._Mur_%C3%A9vid%C3%A9_%28hollow_wall%29_de_3_vo%C3%BBtes_de_5m%2C_kilometer_119.83._ca.1908.jpg](https://commons.wikimedia.org/wiki/File:HSA_0010-02-058-AL._Mur_%C3%A9vid%C3%A9_%28hollow_wall%29_de_3_vo%C3%BBtes_de_5m%2C_kilometer_119.83._ca.1908.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:HSA_0010-02-035-AL._Arbal%C3%A9trier_pont_km._112_c%C3%B4t%C3%A9_Laokay%2C_Renzi_bridge._ca.1908.jpg](https://commons.wikimedia.org/wiki/File:HSA_0010-02-035-AL._Arbal%C3%A9trier_pont_km._112_c%C3%B4t%C3%A9_Laokay%2C_Renzi_bridge._ca.1908.jpg) · `PUBLIC-DOMAIN`
  - `pd-yunnan-provincial-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:HSA_0010-02-023-AL._Bridge_at_kilometer_102.35._ca.1908.jpg](https://commons.wikimedia.org/wiki/File:HSA_0010-02-023-AL._Bridge_at_kilometer_102.35._ca.1908.jpg) · `PUBLIC-DOMAIN`


- 浙江省博物馆 (`zhejiang-provincial-museum`):
  - `pd-zhejiang-provincial-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Ningbo_Tianfei_Temple%2C_colorized.png](https://commons.wikimedia.org/wiki/File:Ningbo_Tianfei_Temple%2C_colorized.png) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Tcitp_d060_city_of_ningpo_from_the_river.jpg](https://commons.wikimedia.org/wiki/File:Tcitp_d060_city_of_ningpo_from_the_river.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:%E6%B8%A9%E5%B7%9E%E5%9F%8E%E5%A2%99.jpg](https://commons.wikimedia.org/wiki/File:%E6%B8%A9%E5%B7%9E%E5%9F%8E%E5%A2%99.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Leifeng_Pagode_-_Lei_Fang_Pagoda_%281910%29.jpg](https://commons.wikimedia.org/wiki/File:Leifeng_Pagode_-_Lei_Fang_Pagoda_%281910%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Kashing_in_1910_postcard_%28ChinaZeug.de%29.jpg](https://commons.wikimedia.org/wiki/File:Kashing_in_1910_postcard_%28ChinaZeug.de%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Tcitp_d059_estuary_of_the_tahea_or_ningpo_river.jpg](https://commons.wikimedia.org/wiki/File:Tcitp_d059_estuary_of_the_tahea_or_ningpo_river.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Close_view_of_power_wheel%2C_Kashing%2C_China.jpg](https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Close_view_of_power_wheel%2C_Kashing%2C_China.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:China_-_Volume_2_-_A_Canal_in_Ningpo.jpg](https://commons.wikimedia.org/wiki/File:China_-_Volume_2_-_A_Canal_in_Ningpo.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Lingyin_Temple_taken_by_Erwoxuan_Photo_Studio.jpg](https://commons.wikimedia.org/wiki/File:Lingyin_Temple_taken_by_Erwoxuan_Photo_Studio.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Hangchow%2C_by_Harold_Stephen_Bucklin%2C_c._1923-1924%2C_from_the_Digital_Commonwealth_-_commonwealth_377237511.jpg](https://commons.wikimedia.org/wiki/File:Hangchow%2C_by_Harold_Stephen_Bucklin%2C_c._1923-1924%2C_from_the_Digital_Commonwealth_-_commonwealth_377237511.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:West_Lake%2C_Hangchow%2C_by_Harold_Stephen_Bucklin%2C_c._1923-1924%2C_from_the_Digital_Commonwealth_-_commonwealth_tx31t8857.jpg](https://commons.wikimedia.org/wiki/File:West_Lake%2C_Hangchow%2C_by_Harold_Stephen_Bucklin%2C_c._1923-1924%2C_from_the_Digital_Commonwealth_-_commonwealth_tx31t8857.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:West_Lake%2C_Hangchow%2C_by_Harold_Stephen_Bucklin%2C_c._1923-1924%2C_from_the_Digital_Commonwealth_-_commonwealth_2v23zk88w.jpg](https://commons.wikimedia.org/wiki/File:West_Lake%2C_Hangchow%2C_by_Harold_Stephen_Bucklin%2C_c._1923-1924%2C_from_the_Digital_Commonwealth_-_commonwealth_2v23zk88w.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Leper_colony_at_Hanchow_run_by_Baptist_missionaries%2C_by_Harold_Stephen_Bucklin%2C_c._1923-1924%2C_from_the_Digital_Commonwealth_-_commonwealth_gb19j013b.jpg](https://commons.wikimedia.org/wiki/File:Leper_colony_at_Hanchow_run_by_Baptist_missionaries%2C_by_Harold_Stephen_Bucklin%2C_c._1923-1924%2C_from_the_Digital_Commonwealth_-_commonwealth_gb19j013b.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:FUKIEN_TEMPLE.jpg](https://commons.wikimedia.org/wiki/File:FUKIEN_TEMPLE.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:West_Lake%2C_Hangchow_%281910%29.jpg](https://commons.wikimedia.org/wiki/File:West_Lake%2C_Hangchow_%281910%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Yutaichchaio_Sihu%2C_Hangchow.jpg](https://commons.wikimedia.org/wiki/File:Yutaichchaio_Sihu%2C_Hangchow.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Wulinmendestroyed.JPG](https://commons.wikimedia.org/wiki/File:Wulinmendestroyed.JPG) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Chusan_conference.JPG](https://commons.wikimedia.org/wiki/File:Chusan_conference.JPG) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Leifeng_Pagoda_1920s.jpg](https://commons.wikimedia.org/wiki/File:Leifeng_Pagoda_1920s.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Water_buffalo_and_calf.jpg](https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Water_buffalo_and_calf.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Jiuqu_Bridge%2C_Santanyingyue%2C_West_Lake.jpg](https://commons.wikimedia.org/wiki/File:Jiuqu_Bridge%2C_Santanyingyue%2C_West_Lake.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Training_in_the_Zhejiang_Police_Academy.jpg](https://commons.wikimedia.org/wiki/File:Training_in_the_Zhejiang_Police_Academy.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Pumping_station_on_a_farm%2C_Kashing%2C_China.jpg](https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Pumping_station_on_a_farm%2C_Kashing%2C_China.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Upper_Tianzhu_Temple_in_Hangzhou.jpg](https://commons.wikimedia.org/wiki/File:Upper_Tianzhu_Temple_in_Hangzhou.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:A_panoramic_view_of_the_West_Lake_Exposition_and_Bai_Causeway.jpg](https://commons.wikimedia.org/wiki/File:A_panoramic_view_of_the_West_Lake_Exposition_and_Bai_Causeway.jpg) · `PUBLIC-DOMAIN`
  - `pd-zhejiang-provincial-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:West_Lake%2C_Hangzhou_%28Nine-turn_bridge%29.jpg](https://commons.wikimedia.org/wiki/File:West_Lake%2C_Hangzhou_%28Nine-turn_bridge%29.jpg) · `PUBLIC-DOMAIN`

## Batch 2: 9 museums (PUBLIC-DOMAIN WebP thumbnails)

The following `pd-*-NN.webp` files are compressed WebP thumbnails derived from Wikimedia Commons files whose license is marked Public domain. Each source field points to the Commons file page with author, date and public-domain rationale. Historical images are independent thematic selections, not official museum collection records. For provinces with fewer historical photographs, later public-domain maps or contemporary public-domain photographs were used to reach the gallery size; those are labelled with their actual dates.

- 甘肃省博物馆 (`gansu-provincial-museum`):
  - `pd-gansu-provincial-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Donor_portrait%2C_Mo-Kao-Khu_Cave_17.jpg](https://commons.wikimedia.org/wiki/File:Donor_portrait%2C_Mo-Kao-Khu_Cave_17.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Buddhist_donatress_Chang%2C_Mo-kao_Caves.jpg](https://commons.wikimedia.org/wiki/File:Buddhist_donatress_Chang%2C_Mo-kao_Caves.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Stele_of_Sulaiman_%281348%29.jpg](https://commons.wikimedia.org/wiki/File:Stele_of_Sulaiman_%281348%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:British_Library_Or_12380_2581.jpg](https://commons.wikimedia.org/wiki/File:British_Library_Or_12380_2581.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:British_Library_Or_12380_3907.jpg](https://commons.wikimedia.org/wiki/File:British_Library_Or_12380_3907.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Famille_Ma.jpg](https://commons.wikimedia.org/wiki/File:Famille_Ma.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Fred_Andrews_PHOTO392_48_38.jpg](https://commons.wikimedia.org/wiki/File:Fred_Andrews_PHOTO392_48_38.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:China_Kan-Sou%2C_Tsing_Iang_Fou_Pagoda_%281905%29.jpg](https://commons.wikimedia.org/wiki/File:China_Kan-Sou%2C_Tsing_Iang_Fou_Pagoda_%281905%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Islam_Akhun_Forgery_BLY1_OR13873_58_A.jpg](https://commons.wikimedia.org/wiki/File:Islam_Akhun_Forgery_BLY1_OR13873_58_A.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Mogao_Cave_61%2C_painting_of_Mount_Wutai_monasteries.jpg](https://commons.wikimedia.org/wiki/File:Mogao_Cave_61%2C_painting_of_Mount_Wutai_monasteries.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Buddhist_donors%2C_Guiyi_era.jpg](https://commons.wikimedia.org/wiki/File:Buddhist_donors%2C_Guiyi_era.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Eleven-Headed_Guanyin_%281943.57.14%29.jpg](https://commons.wikimedia.org/wiki/File:Eleven-Headed_Guanyin_%281943.57.14%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Anti-Japanese_Muslim_guerillas_in_Northwest_China%2C_c._1939.jpg](https://commons.wikimedia.org/wiki/File:Anti-Japanese_Muslim_guerillas_in_Northwest_China%2C_c._1939.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Beginnings_of_the_Mongol_Empire_--_Boundaries_of_1234_AD.jpg](https://commons.wikimedia.org/wiki/File:Beginnings_of_the_Mongol_Empire_--_Boundaries_of_1234_AD.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:Opstanden%2C_revolutie%2C_SFA022823302.jpg](https://commons.wikimedia.org/wiki/File:Opstanden%2C_revolutie%2C_SFA022823302.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Sc%C3%A8ne_de_banquet%2C_fresque%2C_Herculanum.jpg](https://commons.wikimedia.org/wiki/File:Sc%C3%A8ne_de_banquet%2C_fresque%2C_Herculanum.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Selichot_9th_century_Dunhuang.jpg](https://commons.wikimedia.org/wiki/File:Selichot_9th_century_Dunhuang.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Tang_334_134_24.jpg](https://commons.wikimedia.org/wiki/File:Tang_334_134_24.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Wang_Yuanlu.jpg](https://commons.wikimedia.org/wiki/File:Wang_Yuanlu.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Buddhist_donor%2C_Guiyi_era%2C_983_AD.jpg](https://commons.wikimedia.org/wiki/File:Buddhist_donor%2C_Guiyi_era%2C_983_AD.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Fred_Andrews_PHOTO392_48_38_crop.jpg](https://commons.wikimedia.org/wiki/File:Fred_Andrews_PHOTO392_48_38_crop.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Sakyamuni_cuts_his_hair%2C_detail%2C_Tang_Dynasty.jpg](https://commons.wikimedia.org/wiki/File:Sakyamuni_cuts_his_hair%2C_detail%2C_Tang_Dynasty.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Detail%2C_Anonymous-Bodhisattva_Leading_the_Way_%28cropped%29.jpg](https://commons.wikimedia.org/wiki/File:Detail%2C_Anonymous-Bodhisattva_Leading_the_Way_%28cropped%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Moon-Water_Bodhisattva_Kuanyin%2C_detail_of_entertainers._China%2C_Tangut_State_of_Xi-Xia%2C_Khara_Khoto._10-13th_century._State_Hermitage_Museum.jpg](https://commons.wikimedia.org/wiki/File:Moon-Water_Bodhisattva_Kuanyin%2C_detail_of_entertainers._China%2C_Tangut_State_of_Xi-Xia%2C_Khara_Khoto._10-13th_century._State_Hermitage_Museum.jpg) · `PUBLIC-DOMAIN`
  - `pd-gansu-provincial-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Tang-4.jpg](https://commons.wikimedia.org/wiki/File:Tang-4.jpg) · `PUBLIC-DOMAIN`
- 广西壮族自治区博物馆 (`guangxi-museum`):
  - `pd-guangxi-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:1921%E5%B9%B4%E5%BB%A3%E8%A5%BF%E6%A1%82%E6%9E%97%E5%8C%97%E4%BC%90%E5%A4%A7%E6%9C%AC%E7%87%9F.jpg](https://commons.wikimedia.org/wiki/File:1921%E5%B9%B4%E5%BB%A3%E8%A5%BF%E6%A1%82%E6%9E%97%E5%8C%97%E4%BC%90%E5%A4%A7%E6%9C%AC%E7%87%9F.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Guangxi_campaign.jpg](https://commons.wikimedia.org/wiki/File:Guangxi_campaign.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:%E5%85%8B%E6%95%B5%E9%80%B1%E5%88%8A%E7%AC%AC%E5%8D%81%E6%9C%9F%E5%B0%81%E9%9D%A2.jpg](https://commons.wikimedia.org/wiki/File:%E5%85%8B%E6%95%B5%E9%80%B1%E5%88%8A%E7%AC%AC%E5%8D%81%E6%9C%9F%E5%B0%81%E9%9D%A2.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:%E5%8D%97%E5%AF%A7%E6%B0%91%E5%9C%8B%E6%97%A5%E5%A0%B1%E7%A4%BE%E9%95%B7%E6%9A%A8%E7%B7%A8%E8%BC%AF%E9%83%A8%E4%BB%9D%E4%BA%BA.jpg](https://commons.wikimedia.org/wiki/File:%E5%8D%97%E5%AF%A7%E6%B0%91%E5%9C%8B%E6%97%A5%E5%A0%B1%E7%A4%BE%E9%95%B7%E6%9A%A8%E7%B7%A8%E8%BC%AF%E9%83%A8%E4%BB%9D%E4%BA%BA.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:%E5%AD%AB%E4%B8%AD%E5%B1%B1%E5%A4%A7%E7%B8%BD%E7%B5%B1%E5%81%95%E5%A4%AB%E4%BA%BA%E5%AE%8B%E6%85%B6%E9%BD%A1%E9%A7%95%E8%87%A8%E7%8E%8B%E5%9F%8E%E5%90%8C%E7%9B%9F%E6%9C%83%E6%A1%82%E6%9E%97%E6%94%AF%E9%83%A8%E8%88%87%E5%85%A8%E9%AB%94%E5%90%8C%E5%BF%97%E5%90%88%E5%BD%B1.jpg](https://commons.wikimedia.org/wiki/File:%E5%AD%AB%E4%B8%AD%E5%B1%B1%E5%A4%A7%E7%B8%BD%E7%B5%B1%E5%81%95%E5%A4%AB%E4%BA%BA%E5%AE%8B%E6%85%B6%E9%BD%A1%E9%A7%95%E8%87%A8%E7%8E%8B%E5%9F%8E%E5%90%8C%E7%9B%9F%E6%9C%83%E6%A1%82%E6%9E%97%E6%94%AF%E9%83%A8%E8%88%87%E5%85%A8%E9%AB%94%E5%90%8C%E5%BF%97%E5%90%88%E5%BD%B1.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:%E5%BB%A3%E8%A5%BF%E5%8D%97%E5%AF%A7%E5%8D%80%E6%B0%91%E5%9C%98%E6%8C%87%E6%8F%AE%E9%83%A8%E7%89%B9%E5%8B%99%E9%9A%8A%E5%87%BA%E6%93%8D%E6%AD%A6%E9%B3%B4%E7%B8%A3%E6%B0%91%E5%9C%98%E5%B8%B8%E5%82%99%E9%9A%8A%E5%87%BA%E7%99%BC%E5%81%9A%E5%B7%A5.jpg](https://commons.wikimedia.org/wiki/File:%E5%BB%A3%E8%A5%BF%E5%8D%97%E5%AF%A7%E5%8D%80%E6%B0%91%E5%9C%98%E6%8C%87%E6%8F%AE%E9%83%A8%E7%89%B9%E5%8B%99%E9%9A%8A%E5%87%BA%E6%93%8D%E6%AD%A6%E9%B3%B4%E7%B8%A3%E6%B0%91%E5%9C%98%E5%B8%B8%E5%82%99%E9%9A%8A%E5%87%BA%E7%99%BC%E5%81%9A%E5%B7%A5.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:%E6%9D%8E%E5%AE%97%E4%BB%81%E7%99%BD%E5%B4%87%E7%A6%A7%E8%91%89%E7%90%AA%E7%8E%8B%E5%85%AC%E5%BA%A6.jpg](https://commons.wikimedia.org/wiki/File:%E6%9D%8E%E5%AE%97%E4%BB%81%E7%99%BD%E5%B4%87%E7%A6%A7%E8%91%89%E7%90%AA%E7%8E%8B%E5%85%AC%E5%BA%A6.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:%E6%A1%82%E5%B9%B3%E7%8C%BA%E9%A0%AD%E6%9D%8E%E6%A6%AE%E4%BF%9D%E5%8F%8A%E5%85%B6%E5%A6%BB.jpg](https://commons.wikimedia.org/wiki/File:%E6%A1%82%E5%B9%B3%E7%8C%BA%E9%A0%AD%E6%9D%8E%E6%A6%AE%E4%BF%9D%E5%8F%8A%E5%85%B6%E5%A6%BB.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:%E9%82%95%E5%AF%A7%E7%B8%A3%E6%B0%91%E5%9C%98%E8%AA%B2%E9%A4%98%E9%96%B1%E8%AE%80%E6%9B%B8%E5%A0%B1.jpg](https://commons.wikimedia.org/wiki/File:%E9%82%95%E5%AF%A7%E7%B8%A3%E6%B0%91%E5%9C%98%E8%AA%B2%E9%A4%98%E9%96%B1%E8%AE%80%E6%9B%B8%E5%A0%B1.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:%E9%9F%8B%E6%B0%B8%E6%88%902.jpg](https://commons.wikimedia.org/wiki/File:%E9%9F%8B%E6%B0%B8%E6%88%902.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Kwang-Si.JPG](https://commons.wikimedia.org/wiki/File:Kwang-Si.JPG) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:%E5%BC%B5%E4%BB%BB%E6%B0%91.jpg](https://commons.wikimedia.org/wiki/File:%E5%BC%B5%E4%BB%BB%E6%B0%91.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:%E6%A1%82%E6%9E%97%E6%B0%91%E4%BC%97%E4%B8%BE%E8%A1%8C%E2%80%9C%E8%AE%A8%E6%B1%AA%E5%A4%A7%E4%BC%9A%E2%80%9D.jpg](https://commons.wikimedia.org/wiki/File:%E6%A1%82%E6%9E%97%E6%B0%91%E4%BC%97%E4%B8%BE%E8%A1%8C%E2%80%9C%E8%AE%A8%E6%B1%AA%E5%A4%A7%E4%BC%9A%E2%80%9D.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:%E9%BB%83%E6%97%AD%E5%88%9D.jpg](https://commons.wikimedia.org/wiki/File:%E9%BB%83%E6%97%AD%E5%88%9D.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:%E9%BB%83%E6%A6%AE%E8%8F%AF.jpg](https://commons.wikimedia.org/wiki/File:%E9%BB%83%E6%A6%AE%E8%8F%AF.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:%E9%BB%83%E8%96%8A.jpg](https://commons.wikimedia.org/wiki/File:%E9%BB%83%E8%96%8A.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Modern_Southeastern_China_--_Political.jpg](https://commons.wikimedia.org/wiki/File:Modern_Southeastern_China_--_Political.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:%E6%A1%82%E6%9E%97%E8%81%94%E6%8C%87%E6%8A%A5%E5%BA%86%E7%A5%9D%E6%A1%82%E6%9E%97%E5%B8%82%E9%9D%A9%E5%91%BD%E5%A7%94%E5%91%98%E4%BC%9A%E6%88%90%E7%AB%8B%E4%B8%93%E5%88%8A%E5%A4%B4%E7%89%88.jpg](https://commons.wikimedia.org/wiki/File:%E6%A1%82%E6%9E%97%E8%81%94%E6%8C%87%E6%8A%A5%E5%BA%86%E7%A5%9D%E6%A1%82%E6%9E%97%E5%B8%82%E9%9D%A9%E5%91%BD%E5%A7%94%E5%91%98%E4%BC%9A%E6%88%90%E7%AB%8B%E4%B8%93%E5%88%8A%E5%A4%B4%E7%89%88.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:%E7%83%AD%E7%83%88%E5%BA%86%E8%B3%80%E6%A1%82%E6%9E%97%E5%B8%82%E9%9D%A9%E5%91%BD%E5%A7%94%E5%93%A1%E4%BC%9A%E8%AA%95%E7%94%9F.jpg](https://commons.wikimedia.org/wiki/File:%E7%83%AD%E7%83%88%E5%BA%86%E8%B3%80%E6%A1%82%E6%9E%97%E5%B8%82%E9%9D%A9%E5%91%BD%E5%A7%94%E5%93%A1%E4%BC%9A%E8%AA%95%E7%94%9F.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:%E8%91%89%E7%90%AA.jpg](https://commons.wikimedia.org/wiki/File:%E8%91%89%E7%90%AA.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:China_10th_Anniversary_Parade_in_Nanning.jpg](https://commons.wikimedia.org/wiki/File:China_10th_Anniversary_Parade_in_Nanning.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Da_Ming_yu_di_tu_LOC_2002626776-16.jpg](https://commons.wikimedia.org/wiki/File:Da_Ming_yu_di_tu_LOC_2002626776-16.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Txu-oclc-6654394-ng-49-7th-ed.jpg](https://commons.wikimedia.org/wiki/File:Txu-oclc-6654394-ng-49-7th-ed.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_50_Guangxi_1.jpg](https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_50_Guangxi_1.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_51_Guangxi_2.jpg](https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_51_Guangxi_2.jpg) · `PUBLIC-DOMAIN`
  - `pd-guangxi-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_52_Guangxi_3.jpg](https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_52_Guangxi_3.jpg) · `PUBLIC-DOMAIN`
- 贵州省博物馆 (`guizhou-museum`):
  - `pd-guizhou-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Zhi_li_ge_sheng_yu_di_quan_tu_-_Zhang_zong_jing_-_btv1b55009450c_%2819_of_22%29.jpg](https://commons.wikimedia.org/wiki/File:Zhi_li_ge_sheng_yu_di_quan_tu_-_Zhang_zong_jing_-_btv1b55009450c_%2819_of_22%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Bouyei_woman_in_Anshun.jpg](https://commons.wikimedia.org/wiki/File:Bouyei_woman_in_Anshun.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Bouyei_woman_in_Guanling%2C_Anshun_%281852%29.jpg](https://commons.wikimedia.org/wiki/File:Bouyei_woman_in_Guanling%2C_Anshun_%281852%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:KouyTcheou_Mission_1876.jpg](https://commons.wikimedia.org/wiki/File:KouyTcheou_Mission_1876.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--18%E8%B4%B5%E5%B7%9E%E7%9C%81.jpg](https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--18%E8%B4%B5%E5%B7%9E%E7%9C%81.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Map_of_Guizhou_Province_by_T%C5%8Dj%C5%8D_Kindai.jpg](https://commons.wikimedia.org/wiki/File:Map_of_Guizhou_Province_by_T%C5%8Dj%C5%8D_Kindai.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Guizhou_quan_tu_LOC_gm71005121.jpg](https://commons.wikimedia.org/wiki/File:Guizhou_quan_tu_LOC_gm71005121.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1939%E5%B9%B4%E3%80%8A%E4%BA%91%E8%B4%B5%E4%B8%A4%E7%9C%81%E6%98%8E%E7%BB%86%E5%9C%B0%E5%9B%BE%E3%80%8B.jpg](https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1939%E5%B9%B4%E3%80%8A%E4%BA%91%E8%B4%B5%E4%B8%A4%E7%9C%81%E6%98%8E%E7%BB%86%E5%9C%B0%E5%9B%BE%E3%80%8B.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Description_de_la_Chine_-_par_Lu-Ying-Yang%2C_r%C3%A9dig%C3%A9e_en_1686_-_btv1b53170136z_%280086_of_1602%29.jpg](https://commons.wikimedia.org/wiki/File:Description_de_la_Chine_-_par_Lu-Ying-Yang%2C_r%C3%A9dig%C3%A9e_en_1686_-_btv1b53170136z_%280086_of_1602%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Description_de_la_Chine_-_par_Lu-Ying-Yang%2C_r%C3%A9dig%C3%A9e_en_1686_-_btv1b53170136z_%280087_of_1602%29.jpg](https://commons.wikimedia.org/wiki/File:Description_de_la_Chine_-_par_Lu-Ying-Yang%2C_r%C3%A9dig%C3%A9e_en_1686_-_btv1b53170136z_%280087_of_1602%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Gallica_bnf_fr_btv1b53187476g_f398_Lucas_Auger.jpg](https://commons.wikimedia.org/wiki/File:Gallica_bnf_fr_btv1b53187476g_f398_Lucas_Auger.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Du_Halde_-_Description_de_la_Chine_-_Villes_de_la_province_de_Koei_Tcheou.jpg](https://commons.wikimedia.org/wiki/File:Du_Halde_-_Description_de_la_Chine_-_Villes_de_la_province_de_Koei_Tcheou.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Zhi_li_ge_sheng_yu_di_quan_tu_-_Zhang_Zongjing_-_btv1b53103898v_%2853_of_69%29.jpg](https://commons.wikimedia.org/wiki/File:Zhi_li_ge_sheng_yu_di_quan_tu_-_Zhang_Zongjing_-_btv1b53103898v_%2853_of_69%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Atlas_de_la_Chine%2C_en_japonais_-_btv1b531701399_%2816_of_95%29.jpg](https://commons.wikimedia.org/wiki/File:Atlas_de_la_Chine%2C_en_japonais_-_btv1b531701399_%2816_of_95%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:Bi%C3%AAnGi%E1%BB%9BiVi%E1%BB%87tTrung1896.jpg](https://commons.wikimedia.org/wiki/File:Bi%C3%AAnGi%E1%BB%9BiVi%E1%BB%87tTrung1896.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Da_qing_di_guo_quan_tu_-_btv1b531099163_%2828_of_37%29.jpg](https://commons.wikimedia.org/wiki/File:Da_qing_di_guo_quan_tu_-_btv1b531099163_%2828_of_37%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Du_Halde%2C_map_of_Guiyang.jpg](https://commons.wikimedia.org/wiki/File:Du_Halde%2C_map_of_Guiyang.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Huang_chao_zhi_sheng_di_yu_quan_tu_-_btv1b531099218_%2824_of_38%29.jpg](https://commons.wikimedia.org/wiki/File:Huang_chao_zhi_sheng_di_yu_quan_tu_-_btv1b531099218_%2824_of_38%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Mission_du_Kouy-tcheou.jpg](https://commons.wikimedia.org/wiki/File:Mission_du_Kouy-tcheou.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:STANFORD%281917%29_p57_PLATE17._KWEICHOW_%2814597174929%29.jpg](https://commons.wikimedia.org/wiki/File:STANFORD%281917%29_p57_PLATE17._KWEICHOW_%2814597174929%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_175.jpg](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_175.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_176.jpg](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_176.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_177.jpg](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_177.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_178.jpg](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_178.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_179.jpg](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_179.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_180.jpg](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_180.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-28.webp` · [https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_181.jpg](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_181.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-29.webp` · [https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_182.jpg](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_182.jpg) · `PUBLIC-DOMAIN`
  - `pd-guizhou-museum-30.webp` · [https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_183.jpg](https://commons.wikimedia.org/wiki/File:%E6%96%B0%E5%88%8A%E6%A0%A1%E6%AD%A3%E5%8F%A4%E6%9C%AC%E5%A4%A7%E5%AD%97%E9%9F%B3%E9%87%8A%E4%B8%89%E5%9B%BD%E5%BF%97%E9%80%9A%E4%BF%97%E6%BC%94%E4%B9%89_%E6%98%8E%E4%B8%87%E5%8E%86%E5%8D%81%E4%B9%9D%E5%B9%B4%E4%B9%A6%E6%9E%97%E5%91%A8%E6%9B%B0%E6%A0%A1%E5%88%8A%E6%9C%AC_183.jpg) · `PUBLIC-DOMAIN`
- 海南省博物馆 (`hainan-museum`):
  - `pd-hainan-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Ma-Niao-Chiang_%28Maniu_Harbour%29_-_China_south_coast%2C_Ha%C3%AFnan_Island_-_btv1b53160740n.jpg](https://commons.wikimedia.org/wiki/File:Ma-Niao-Chiang_%28Maniu_Harbour%29_-_China_south_coast%2C_Ha%C3%AFnan_Island_-_btv1b53160740n.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Admiralty_Chart_No_1018_South_Coast_of_Hainan%2C_Published_1786.jpg](https://commons.wikimedia.org/wiki/File:Admiralty_Chart_No_1018_South_Coast_of_Hainan%2C_Published_1786.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Chart_of_the_south_coast_of_Hainan_from_Tinhoza_to_the_bay_of_Naytiou_from_Tinhoza_to_the_Bay_of_Naytiou._From_a_Swedish_MS._laid_down_from_observations_in_1785_%3B_Chart_of_the_south_coast_of_Hainan._From..._-_btv1b53133366r.jpg](https://commons.wikimedia.org/wiki/File:Chart_of_the_south_coast_of_Hainan_from_Tinhoza_to_the_bay_of_Naytiou_from_Tinhoza_to_the_Bay_of_Naytiou._From_a_Swedish_MS._laid_down_from_observations_in_1785_%3B_Chart_of_the_south_coast_of_Hainan._From..._-_btv1b53133366r.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Costas_da_Cochinchina%2C_do_Tonquim_e_da_China%2C_Leipzig%2C_1748%2C_vol._I%2C_n.%C2%BA_36.jpg](https://commons.wikimedia.org/wiki/File:Costas_da_Cochinchina%2C_do_Tonquim_e_da_China%2C_Leipzig%2C_1748%2C_vol._I%2C_n.%C2%BA_36.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Ha%C3%AFnan._Division_administrative_-_btv1b53167079p.jpg](https://commons.wikimedia.org/wiki/File:Ha%C3%AFnan._Division_administrative_-_btv1b53167079p.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Ha%C3%AFnan._Division_administrative_-_btv1b53195595v.jpg](https://commons.wikimedia.org/wiki/File:Ha%C3%AFnan._Division_administrative_-_btv1b53195595v.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Oostkust_van_China_-_van_Hongkong_tot_den_Zo._Hoek_van_Hainan_-_door_H._Dyserinck_%3B_M.L._Huart_lith._-_btv1b531611504.jpg](https://commons.wikimedia.org/wiki/File:Oostkust_van_China_-_van_Hongkong_tot_den_Zo._Hoek_van_Hainan_-_door_H._Dyserinck_%3B_M.L._Huart_lith._-_btv1b531611504.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Gong_jun_Si_ye_1949s.png](https://commons.wikimedia.org/wiki/File:Gong_jun_Si_ye_1949s.png) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:AnNamGiang1735-1740-1839.jpg](https://commons.wikimedia.org/wiki/File:AnNamGiang1735-1740-1839.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Description_de_la_Chine_-_par_Lu-Ying-Yang%2C_r%C3%A9dig%C3%A9e_en_1686_-_btv1b53170136z_%280079_of_1602%29.jpg](https://commons.wikimedia.org/wiki/File:Description_de_la_Chine_-_par_Lu-Ying-Yang%2C_r%C3%A9dig%C3%A9e_en_1686_-_btv1b53170136z_%280079_of_1602%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:1967-08_1967%E5%B9%B4_%E7%BA%A2%E8%89%B2%E5%A8%98%E5%AD%90%E5%86%9B.jpg](https://commons.wikimedia.org/wiki/File:1967-08_1967%E5%B9%B4_%E7%BA%A2%E8%89%B2%E5%A8%98%E5%AD%90%E5%86%9B.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:1967-08_1967%E5%B9%B4_%E7%BA%A2%E8%89%B2%E5%A8%98%E5%AD%90%E5%86%9B2.jpg](https://commons.wikimedia.org/wiki/File:1967-08_1967%E5%B9%B4_%E7%BA%A2%E8%89%B2%E5%A8%98%E5%AD%90%E5%86%9B2.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:1967-08_1967%E5%B9%B4_%E7%BA%A2%E8%89%B2%E5%A8%98%E5%AD%90%E5%86%9B3.jpg](https://commons.wikimedia.org/wiki/File:1967-08_1967%E5%B9%B4_%E7%BA%A2%E8%89%B2%E5%A8%98%E5%AD%90%E5%86%9B3.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:1967-08_1967%E5%B9%B4_%E7%BA%A2%E8%89%B2%E5%A8%98%E5%AD%90%E5%86%9B4.jpg](https://commons.wikimedia.org/wiki/File:1967-08_1967%E5%B9%B4_%E7%BA%A2%E8%89%B2%E5%A8%98%E5%AD%90%E5%86%9B4.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:A_scene_from_the_Red_Detachment_of_Women-_%281972_production%29%2C_from-_Revolutionary_opera_%28cropped%29.jpg](https://commons.wikimedia.org/wiki/File:A_scene_from_the_Red_Detachment_of_Women-_%281972_production%29%2C_from-_Revolutionary_opera_%28cropped%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Carte_r%C3%A9duite_de_la_partie_de_l%27%C3%AEle_d%27Hainan_-_parcourue_par_la_fr%C3%A9gate_du_Roi_la_Cyb%C3%A8le_-_A._de_Kergariou%2C_Capitaine_des_vaisseaux_du_Roi_-_btv1b53160729v.jpg](https://commons.wikimedia.org/wiki/File:Carte_r%C3%A9duite_de_la_partie_de_l%27%C3%AEle_d%27Hainan_-_parcourue_par_la_fr%C3%A9gate_du_Roi_la_Cyb%C3%A8le_-_A._de_Kergariou%2C_Capitaine_des_vaisseaux_du_Roi_-_btv1b53160729v.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Hai-nan.jpg](https://commons.wikimedia.org/wiki/File:Hai-nan.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_12b54f706c6a1b6af5eb287a8ee806ea.jpg](https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_12b54f706c6a1b6af5eb287a8ee806ea.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_19a06e56a17a50d27acf5c5a9630c1b5.jpg](https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_19a06e56a17a50d27acf5c5a9630c1b5.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_7c2665aca2998bbed33f4fb4208f3601.jpg](https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_7c2665aca2998bbed33f4fb4208f3601.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_95d208e4c521197c5e8052050b3e59b9.jpg](https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_95d208e4c521197c5e8052050b3e59b9.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_ae327cbfec3b76334665ffbf9d942bbe.jpg](https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_ae327cbfec3b76334665ffbf9d942bbe.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_bb0f103a6c8258772e7200dca68fdaf7.jpg](https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_bb0f103a6c8258772e7200dca68fdaf7.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_d77895d61d8662effca459e3160d8420.jpg](https://commons.wikimedia.org/wiki/File:Revolutionary_Opera_Performance_of_The_Red_Detachment_of_Women_-_DPLA_-_d77895d61d8662effca459e3160d8420.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Revolutionary_opera.jpg](https://commons.wikimedia.org/wiki/File:Revolutionary_opera.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:Sketch_Plan_of_Hoi-How_Harbour_-_Island_of_Hainan._China_Sea_-_btv1b53160731p.jpg](https://commons.wikimedia.org/wiki/File:Sketch_Plan_of_Hoi-How_Harbour_-_Island_of_Hainan._China_Sea_-_btv1b53160731p.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-28.webp` · [https://commons.wikimedia.org/wiki/File:South_Asia%2C_1744.jpg](https://commons.wikimedia.org/wiki/File:South_Asia%2C_1744.jpg) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-29.webp` · [https://commons.wikimedia.org/wiki/File:1935_Hainan.png](https://commons.wikimedia.org/wiki/File:1935_Hainan.png) · `PUBLIC-DOMAIN`
  - `pd-hainan-museum-30.webp` · [https://commons.wikimedia.org/wiki/File:AMH-6815-KB_Map_of_part_of_the_Chinese_coast.jpg](https://commons.wikimedia.org/wiki/File:AMH-6815-KB_Map_of_part_of_the_Chinese_coast.jpg) · `PUBLIC-DOMAIN`
- 湖南博物院 (`hunan-museum`):
  - `pd-hunan-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Zhi_li_ge_sheng_yu_di_quan_tu_-_Zhang_zong_jing_-_btv1b55009450c_%2812_of_22%29.jpg](https://commons.wikimedia.org/wiki/File:Zhi_li_ge_sheng_yu_di_quan_tu_-_Zhang_zong_jing_-_btv1b55009450c_%2812_of_22%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Mountain_Village_after_Storm.jpg](https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Mountain_Village_after_Storm.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:China%2C_Changsha%3B_mass_of_people_at_waterfront%2C_view_across_boat_LCCN2016651061.jpg](https://commons.wikimedia.org/wiki/File:China%2C_Changsha%3B_mass_of_people_at_waterfront%2C_view_across_boat_LCCN2016651061.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Temple_in_Central_China%2C_Located_on_the_Bank_of_the_Yuen_River_near_Shenchowfu%2C_China_%281900-1905%29_01.jpg](https://commons.wikimedia.org/wiki/File:Temple_in_Central_China%2C_Located_on_the_Bank_of_the_Yuen_River_near_Shenchowfu%2C_China_%281900-1905%29_01.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Temple_in_Central_China%2C_Located_on_the_Bank_of_the_Yuen_River_near_Shenchowfu%2C_China_%281900-1905%29_02.jpg](https://commons.wikimedia.org/wiki/File:Temple_in_Central_China%2C_Located_on_the_Bank_of_the_Yuen_River_near_Shenchowfu%2C_China_%281900-1905%29_02.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:A_peep_show%2C_Changde%2C_Hunan%2C_China%2C_ca.1900-1919_%28IMP-YDS-RG008-358-0008-0013%29.jpg](https://commons.wikimedia.org/wiki/File:A_peep_show%2C_Changde%2C_Hunan%2C_China%2C_ca.1900-1919_%28IMP-YDS-RG008-358-0008-0013%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Fishing_Village_in_Sunset_Glow.jpg](https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Fishing_Village_in_Sunset_Glow.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_River_Sky_in_Evening_Snow.jpg](https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_River_Sky_in_Evening_Snow.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Changshadragon.jpg](https://commons.wikimedia.org/wiki/File:Changshadragon.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:China%2C_Changsha%3B_mass_of_people_at_waterfront%2C_near_view_of_crowd_LCCN2016651060.jpg](https://commons.wikimedia.org/wiki/File:China%2C_Changsha%3B_mass_of_people_at_waterfront%2C_near_view_of_crowd_LCCN2016651060.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Evening_Bell_Distant_Temple.jpg](https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Evening_Bell_Distant_Temple.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Opstanden%2C_revolutie%2C_SFA022823413.jpg](https://commons.wikimedia.org/wiki/File:Opstanden%2C_revolutie%2C_SFA022823413.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Opstanden%2C_revolutie%2C_SFA022823414.jpg](https://commons.wikimedia.org/wiki/File:Opstanden%2C_revolutie%2C_SFA022823414.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Autumn_Moon_over_Lake_Dongting.jpg](https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Autumn_Moon_over_Lake_Dongting.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Clouds_and_Sails_Off_Distant_Shore.jpg](https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Clouds_and_Sails_Off_Distant_Shore.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Night_Rain_over_Xiao_%26_Xiang.jpg](https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Night_Rain_over_Xiao_%26_Xiang.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Wild_Geese_Descending_to_Sandbar.jpg](https://commons.wikimedia.org/wiki/File:8_Famous_Sights_of_Xiao_%26_Xiang_Rivers_by_Yokoyama_Taikan_%28TNM%29_-_Wild_Geese_Descending_to_Sandbar.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:%E6%96%87%E5%A4%95%E5%A4%A7%E7%81%AB.jpg](https://commons.wikimedia.org/wiki/File:%E6%96%87%E5%A4%95%E5%A4%A7%E7%81%AB.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Memorial_Temple_of_Zuo_Zongtang_in_Changsha.png](https://commons.wikimedia.org/wiki/File:Memorial_Temple_of_Zuo_Zongtang_in_Changsha.png) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:The_main_altar_in_the_Temple_of_Confucius_of_Changsha.png](https://commons.wikimedia.org/wiki/File:The_main_altar_in_the_Temple_of_Confucius_of_Changsha.png) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--11%E6%B9%96%E5%8D%97%E7%9C%81.jpg](https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--11%E6%B9%96%E5%8D%97%E7%9C%81.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:%E6%88%90%E9%9B%B2%E7%92%88_%E6%B0%91%E5%9C%8B30%E5%B9%B4%E6%B9%96%E5%8D%97%E5%A4%A7%E5%AD%B8_%E9%81%B8%E8%AA%B2%E5%96%AE_%E6%AD%A3%E9%9D%A2.jpg](https://commons.wikimedia.org/wiki/File:%E6%88%90%E9%9B%B2%E7%92%88_%E6%B0%91%E5%9C%8B30%E5%B9%B4%E6%B9%96%E5%8D%97%E5%A4%A7%E5%AD%B8_%E9%81%B8%E8%AA%B2%E5%96%AE_%E6%AD%A3%E9%9D%A2.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Chou_Dynasty%2C_11th-9th_Centuries_BC.jpg](https://commons.wikimedia.org/wiki/File:Chou_Dynasty%2C_11th-9th_Centuries_BC.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Dong_Yuan_rivers_detail.jpg](https://commons.wikimedia.org/wiki/File:Dong_Yuan_rivers_detail.jpg) · `PUBLIC-DOMAIN`
  - `pd-hunan-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Map_of_Hunan_Province_by_T%C5%8Dj%C5%8D_Kindai.jpg](https://commons.wikimedia.org/wiki/File:Map_of_Hunan_Province_by_T%C5%8Dj%C5%8D_Kindai.jpg) · `PUBLIC-DOMAIN`
- 内蒙古博物院 (`inner-mongolia-museum`):
  - `pd-inner-mongolia-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:A_young_Buriat_woman.jpg](https://commons.wikimedia.org/wiki/File:A_young_Buriat_woman.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Empress_Gobele_Wan-Rong_%2804%29.JPG](https://commons.wikimedia.org/wiki/File:Empress_Gobele_Wan-Rong_%2804%29.JPG) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Japanese_light_tanks_moving_forward_the_front_of_the_Khalkha_River.jpg](https://commons.wikimedia.org/wiki/File:Japanese_light_tanks_moving_forward_the_front_of_the_Khalkha_River.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Mongolian_Affairs_Conference_Closing_Ceremony.jpg](https://commons.wikimedia.org/wiki/File:Mongolian_Affairs_Conference_Closing_Ceremony.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:%D0%93%D0%B5%D0%B4%D1%96%D0%BD_%D0%A1%D0%B2%D0%B5%D0%BD._%D0%9A%D1%80%D1%96%D0%B7%D1%8C_%D0%BF%D1%83%D1%81%D1%82%D0%B8%D0%BD%D1%97_%D0%90%D0%B7%D0%B8%D1%97._IV._%D0%9D%D0%B0%D0%B9%D0%B2%D0%B8%D1%81%D1%88%D0%B0_%D0%B3%D1%96%D1%80%D1%81%D0%BA%D0%B0_%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D0%B0_%D0%BD%D0%B0_%D0%97%D0%B5%D0%BC%D0%BB%D1%97._1907_-_p43_-_page_43_plate.png](https://commons.wikimedia.org/wiki/File:%D0%93%D0%B5%D0%B4%D1%96%D0%BD_%D0%A1%D0%B2%D0%B5%D0%BD._%D0%9A%D1%80%D1%96%D0%B7%D1%8C_%D0%BF%D1%83%D1%81%D1%82%D0%B8%D0%BD%D1%97_%D0%90%D0%B7%D0%B8%D1%97._IV._%D0%9D%D0%B0%D0%B9%D0%B2%D0%B8%D1%81%D1%88%D0%B0_%D0%B3%D1%96%D1%80%D1%81%D0%BA%D0%B0_%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D0%B0_%D0%BD%D0%B0_%D0%97%D0%B5%D0%BC%D0%BB%D1%97._1907_-_p43_-_page_43_plate.png) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:A_Mongolian_lady_sits_for_her_portrait_before_a_Chinese_photographer.png](https://commons.wikimedia.org/wiki/File:A_Mongolian_lady_sits_for_her_portrait_before_a_Chinese_photographer.png) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Annushka_by_I.Argunov_%281767%2C_Kuskovo%29.jpg](https://commons.wikimedia.org/wiki/File:Annushka_by_I.Argunov_%281767%2C_Kuskovo%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Bukar%27%2C_Michail_-_Ehepaar_aus_dem_Volksstamm_der_Kalmyken_in_ihrer_Nationaltracht_%28Zeno_Fotografie%29.jpg](https://commons.wikimedia.org/wiki/File:Bukar%27%2C_Michail_-_Ehepaar_aus_dem_Volksstamm_der_Kalmyken_in_ihrer_Nationaltracht_%28Zeno_Fotografie%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Buriat_Man%2C_from_Peoples_of_Russia_series_Figure%2C_1907%E2%80%9319_%28CH_18650955%29.jpg](https://commons.wikimedia.org/wiki/File:Buriat_Man%2C_from_Peoples_of_Russia_series_Figure%2C_1907%E2%80%9319_%28CH_18650955%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Hambo_Lama.jpg](https://commons.wikimedia.org/wiki/File:Hambo_Lama.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Hedin_in_Tibet.jpg](https://commons.wikimedia.org/wiki/File:Hedin_in_Tibet.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Kalmyk_Wrestle.jpg](https://commons.wikimedia.org/wiki/File:Kalmyk_Wrestle.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Kalmyk_princes_Tyumenevy_%28by_K._Hampeln%29.jpg](https://commons.wikimedia.org/wiki/File:Kalmyk_princes_Tyumenevy_%28by_K._Hampeln%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Modern_Manchuria_and_Mongolia_--_Economic.jpg](https://commons.wikimedia.org/wiki/File:Modern_Manchuria_and_Mongolia_--_Economic.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:TTTC_Vol_I_050_Interior_of_Tartar_Tent.png](https://commons.wikimedia.org/wiki/File:TTTC_Vol_I_050_Interior_of_Tartar_Tent.png) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:TTTC_Vol_I_079_Lamasery_of_the_5_Towers.png](https://commons.wikimedia.org/wiki/File:TTTC_Vol_I_079_Lamasery_of_the_5_Towers.png) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:TTTC_Vol_I_121_Camel_Market.png](https://commons.wikimedia.org/wiki/File:TTTC_Vol_I_121_Camel_Market.png) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Tchagan-Kouren.png](https://commons.wikimedia.org/wiki/File:Tchagan-Kouren.png) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Torghut_women_of_Xinjiang.jpg](https://commons.wikimedia.org/wiki/File:Torghut_women_of_Xinjiang.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Women_of_southern_mogolia.jpg](https://commons.wikimedia.org/wiki/File:Women_of_southern_mogolia.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BE%D0%BB%D0%BA%D0%BE%D0%B2%D0%BD%D0%B8%D0%BA_%D0%90._%D0%93%D1%83%D1%81%D0%B5%D0%B2_%D0%BD%D0%B0_%D0%BA%D0%BE%D0%BC%D0%B0%D0%BD%D0%B4%D0%BD%D0%BE%D0%BC_%D0%BF%D1%83%D0%BD%D0%BA%D1%82%D0%B5_%D1%81%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%B8%D1%85_%D0%92%D0%92%D0%A1_%D0%BD%D0%B0_%D0%B3%D0%BE%D1%80%D0%B5_%D0%A5%D0%B0%D0%BC%D0%B0%D1%80-%D0%94%D0%B0%D0%B1%D0%B0.jpg](https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BE%D0%BB%D0%BA%D0%BE%D0%B2%D0%BD%D0%B8%D0%BA_%D0%90._%D0%93%D1%83%D1%81%D0%B5%D0%B2_%D0%BD%D0%B0_%D0%BA%D0%BE%D0%BC%D0%B0%D0%BD%D0%B4%D0%BD%D0%BE%D0%BC_%D0%BF%D1%83%D0%BD%D0%BA%D1%82%D0%B5_%D1%81%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%B8%D1%85_%D0%92%D0%92%D0%A1_%D0%BD%D0%B0_%D0%B3%D0%BE%D1%80%D0%B5_%D0%A5%D0%B0%D0%BC%D0%B0%D1%80-%D0%94%D0%B0%D0%B1%D0%B0.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%B8%D0%B5_%D0%B0%D1%80%D1%82%D0%B8%D0%BB%D0%BB%D0%B5%D1%80%D0%B8%D1%81%D1%82%D1%8B_%D1%83_122-%D0%BC%D0%BC_%D0%B3%D0%B0%D1%83%D0%B1%D0%B8%D1%86%D1%8B_%D0%BD%D0%B0_%D0%A5%D0%B0%D0%BB%D1%85%D0%B8%D0%BD-%D0%93%D0%BE%D0%BB%D0%B5.jpg](https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%B8%D0%B5_%D0%B0%D1%80%D1%82%D0%B8%D0%BB%D0%BB%D0%B5%D1%80%D0%B8%D1%81%D1%82%D1%8B_%D1%83_122-%D0%BC%D0%BC_%D0%B3%D0%B0%D1%83%D0%B1%D0%B8%D1%86%D1%8B_%D0%BD%D0%B0_%D0%A5%D0%B0%D0%BB%D1%85%D0%B8%D0%BD-%D0%93%D0%BE%D0%BB%D0%B5.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:%E6%B0%91%E5%9C%8B%E4%B9%9D%E5%B9%B4%E5%85%AB%E6%9C%88%E8%92%99%E8%97%8F%E9%99%A2%E6%8B%9B%E5%BE%85%E5%A4%96%E8%92%99%E7%8E%8B%E5%85%AC%E5%85%A8%E9%AB%94%E6%94%9D%E5%BD%B1.jpg](https://commons.wikimedia.org/wiki/File:%E6%B0%91%E5%9C%8B%E4%B9%9D%E5%B9%B4%E5%85%AB%E6%9C%88%E8%92%99%E8%97%8F%E9%99%A2%E6%8B%9B%E5%BE%85%E5%A4%96%E8%92%99%E7%8E%8B%E5%85%AC%E5%85%A8%E9%AB%94%E6%94%9D%E5%BD%B1.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:%E6%BA%80%E5%B7%9E%E9%BA%A6%E9%85%92%E7%AC%AC%E4%BA%8C%E5%B7%A5%E5%A0%B4_%28cropped%29.jpg](https://commons.wikimedia.org/wiki/File:%E6%BA%80%E5%B7%9E%E9%BA%A6%E9%85%92%E7%AC%AC%E4%BA%8C%E5%B7%A5%E5%A0%B4_%28cropped%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:Contemporary_portrait_of_Shah_Rukh%2C_painted_in_his_lifetime_in_1435-36%2C_by_commission_of_his_son_Ibrahim_Sultan.jpg](https://commons.wikimedia.org/wiki/File:Contemporary_portrait_of_Shah_Rukh%2C_painted_in_his_lifetime_in_1435-36%2C_by_commission_of_his_son_Ibrahim_Sultan.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:German_illustration_of_the_Dzungars.jpg](https://commons.wikimedia.org/wiki/File:German_illustration_of_the_Dzungars.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-28.webp` · [https://commons.wikimedia.org/wiki/File:Old_Manzhouli_Station_02.jpg](https://commons.wikimedia.org/wiki/File:Old_Manzhouli_Station_02.jpg) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-29.webp` · [https://commons.wikimedia.org/wiki/File:%E2%80%9CMongolian_Self-determination%E2%80%9D_lecture%2C_Waseda_University%2C_October_1940.png](https://commons.wikimedia.org/wiki/File:%E2%80%9CMongolian_Self-determination%E2%80%9D_lecture%2C_Waseda_University%2C_October_1940.png) · `PUBLIC-DOMAIN`
  - `pd-inner-mongolia-museum-30.webp` · [https://commons.wikimedia.org/wiki/File:%E4%BA%9C%E6%9D%B1%E5%8D%B0%E7%94%BB%E8%BC%AF_06_144_%22%E7%99%BD%E5%A1%94%E5%AD%90%EF%BC%BB%E3%83%91%E3%82%A4%E3%82%BF%E3%83%BC%E3%83%84%EF%BC%BD%EF%BC%88%E7%86%B1%E6%B2%B3%E7%9C%81%EF%BC%89%22.jpg](https://commons.wikimedia.org/wiki/File:%E4%BA%9C%E6%9D%B1%E5%8D%B0%E7%94%BB%E8%BC%AF_06_144_%22%E7%99%BD%E5%A1%94%E5%AD%90%EF%BC%BB%E3%83%91%E3%82%A4%E3%82%BF%E3%83%BC%E3%83%84%EF%BC%BD%EF%BC%88%E7%86%B1%E6%B2%B3%E7%9C%81%EF%BC%89%22.jpg) · `PUBLIC-DOMAIN`
- 江西省博物馆 (`jiangxi-provincial-museum`):
  - `pd-jiangxi-provincial-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Zhi_li_ge_sheng_yu_di_quan_tu_-_Zhang_zong_jing_-_btv1b55009450c_%2807_of_22%29.jpg](https://commons.wikimedia.org/wiki/File:Zhi_li_ge_sheng_yu_di_quan_tu_-_Zhang_zong_jing_-_btv1b55009450c_%2807_of_22%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:KIU-KIANG.jpg](https://commons.wikimedia.org/wiki/File:KIU-KIANG.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:STREET_GROUPS%2C_KIU-KIANG.jpg](https://commons.wikimedia.org/wiki/File:STREET_GROUPS%2C_KIU-KIANG.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Intelligence_for_children_in_Jiangxi_province%2C_1930.png](https://commons.wikimedia.org/wiki/File:Intelligence_for_children_in_Jiangxi_province%2C_1930.png) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:PSM_V67_D532_A_view_of_the_college_halls.png](https://commons.wikimedia.org/wiki/File:PSM_V67_D532_A_view_of_the_college_halls.png) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:PSM_V67_D525_View_on_ascending_kuling_pass.png](https://commons.wikimedia.org/wiki/File:PSM_V67_D525_View_on_ascending_kuling_pass.png) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Streets_in_Nanchang%2C_Jiangxi%2C_Postcard%2C_1920s.jpg](https://commons.wikimedia.org/wiki/File:Streets_in_Nanchang%2C_Jiangxi%2C_Postcard%2C_1920s.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Tcitp_d707_landmark_at_kiukiang.jpg](https://commons.wikimedia.org/wiki/File:Tcitp_d707_landmark_at_kiukiang.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Tai-ping-koong.jpg](https://commons.wikimedia.org/wiki/File:Tai-ping-koong.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--09%E6%B1%9F%E8%A5%BF%E7%9C%81.jpg](https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--09%E6%B1%9F%E8%A5%BF%E7%9C%81.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:%E5%85%89%E7%BB%AA%E6%B3%B0%E5%92%8C%E5%9F%8E%E6%B1%A0.jpg](https://commons.wikimedia.org/wiki/File:%E5%85%89%E7%BB%AA%E6%B3%B0%E5%92%8C%E5%9F%8E%E6%B1%A0.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:%E6%B1%9F%E8%A5%BF%E4%B8%80%E5%8D%81%E4%B8%89%E5%BA%9C%E4%B8%80%E5%B7%9E%E7%B8%BD%E5%9C%96_%E6%B1%9F%E8%A5%BF%E9%80%9A%E5%BF%97_1683.jpg](https://commons.wikimedia.org/wiki/File:%E6%B1%9F%E8%A5%BF%E4%B8%80%E5%8D%81%E4%B8%89%E5%BA%9C%E4%B8%80%E5%B7%9E%E7%B8%BD%E5%9C%96_%E6%B1%9F%E8%A5%BF%E9%80%9A%E5%BF%97_1683.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Valley_of_rice_fields_-_Kiangsi_province_-_China.jpg](https://commons.wikimedia.org/wiki/File:Farmers_of_forty_centuries_-_Valley_of_rice_fields_-_Kiangsi_province_-_China.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:PSM_V67_D520_White_deer_college.png](https://commons.wikimedia.org/wiki/File:PSM_V67_D520_White_deer_college.png) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2801_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2801_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2822_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2822_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2827_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2827_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2823_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2823_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2829_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2829_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2816_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2816_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2814_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2814_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2821_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2821_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2825_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2825_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2815_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2815_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2818_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2818_of_40%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-jiangxi-provincial-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2824_of_40%29.jpg](https://commons.wikimedia.org/wiki/File:36_phot._de_Kiou-kiang_%28Kiangsi%29_et_de_Canton%2C_par_Aug._Mouillesaux_de_Berni%C3%A8res%2C_directeur_aux_Douanes_imp%C3%A9riales_chinoises._Don_de_Mme_Berni%C3%A8res-Henraux_en_1930_-_btv1b532161479_%2824_of_40%29.jpg) · `PUBLIC-DOMAIN`
- 宁夏博物馆 (`ningxia-museum`):
  - `pd-ningxia-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--26%E5%AE%81%E5%A4%8F%E7%9C%81.jpg](https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--26%E5%AE%81%E5%A4%8F%E7%9C%81.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Da_qing_di_guo_quan_tu_-_btv1b531099163_%2822_of_37%29.jpg](https://commons.wikimedia.org/wiki/File:Da_qing_di_guo_quan_tu_-_btv1b531099163_%2822_of_37%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Yinchuan_106.27246E_38.46797N.jpg](https://commons.wikimedia.org/wiki/File:Yinchuan_106.27246E_38.46797N.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Missions_catholiques_au_Ningsia.png](https://commons.wikimedia.org/wiki/File:Missions_catholiques_au_Ningsia.png) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Da_Ming_yu_di_tu_LOC_2002626776-9.jpg](https://commons.wikimedia.org/wiki/File:Da_Ming_yu_di_tu_LOC_2002626776-9.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Txu-oclc-6654394-nj-48-3rd-ed.jpg](https://commons.wikimedia.org/wiki/File:Txu-oclc-6654394-nj-48-3rd-ed.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Guang_yu_tu_-_er_juan_LOC_2008623187-17.jpg](https://commons.wikimedia.org/wiki/File:Guang_yu_tu_-_er_juan_LOC_2008623187-17.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:Guang_yu_tu_-_er_juan_LOC_2008623187-18.jpg](https://commons.wikimedia.org/wiki/File:Guang_yu_tu_-_er_juan_LOC_2008623187-18.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:ISS066-E-83124_-_View_of_Earth.jpg](https://commons.wikimedia.org/wiki/File:ISS066-E-83124_-_View_of_Earth.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:ISS066-E-83125_-_View_of_Earth.jpg](https://commons.wikimedia.org/wiki/File:ISS066-E-83125_-_View_of_Earth.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:The_helan_mountain_peaks.JPG](https://commons.wikimedia.org/wiki/File:The_helan_mountain_peaks.JPG) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Yinchuan_square.JPG](https://commons.wikimedia.org/wiki/File:Yinchuan_square.JPG) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:YinChuan_airport.jpg](https://commons.wikimedia.org/wiki/File:YinChuan_airport.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Yinchuan_fountain.JPG](https://commons.wikimedia.org/wiki/File:Yinchuan_fountain.JPG) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:%E8%B4%BA%E5%85%B0%E5%B1%B1_%E5%A4%A7%E6%B0%B4%E6%B2%9F.JPG](https://commons.wikimedia.org/wiki/File:%E8%B4%BA%E5%85%B0%E5%B1%B1_%E5%A4%A7%E6%B0%B4%E6%B2%9F.JPG) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:%E8%B4%BA%E5%85%B0%E5%B1%B1_%E5%B1%B1%E4%B8%B9%E4%B8%B9.JPG](https://commons.wikimedia.org/wiki/File:%E8%B4%BA%E5%85%B0%E5%B1%B1_%E5%B1%B1%E4%B8%B9%E4%B8%B9.JPG) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Yinchuan_in_China.png](https://commons.wikimedia.org/wiki/File:Yinchuan_in_China.png) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:%E5%AE%81%E5%A4%8F%E9%93%B6%E5%B7%9D%E5%B8%82%E7%AC%AC%E4%BA%8C%E4%B8%AD%E5%AD%A6%E5%9B%BE%E4%B9%A6%E9%A6%86%E5%8F%8A%E4%B8%AD%E5%BF%83%E5%B9%BF%E5%9C%BA.jpg](https://commons.wikimedia.org/wiki/File:%E5%AE%81%E5%A4%8F%E9%93%B6%E5%B7%9D%E5%B8%82%E7%AC%AC%E4%BA%8C%E4%B8%AD%E5%AD%A6%E5%9B%BE%E4%B9%A6%E9%A6%86%E5%8F%8A%E4%B8%AD%E5%BF%83%E5%B9%BF%E5%9C%BA.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:Folio_from_the_Auspicious_Tantra_of_All-Reaching_Union.jpg](https://commons.wikimedia.org/wiki/File:Folio_from_the_Auspicious_Tantra_of_All-Reaching_Union.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Txu-oclc-6654394-nk-48-1st-ed.jpg](https://commons.wikimedia.org/wiki/File:Txu-oclc-6654394-nk-48-1st-ed.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Yin_chuan-map.png](https://commons.wikimedia.org/wiki/File:Yin_chuan-map.png) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Yongning_Xian_he_tu._LOC_gm71005162.jpg](https://commons.wikimedia.org/wiki/File:Yongning_Xian_he_tu._LOC_gm71005162.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Guang_yu_tu_-_er_juan_LOC_2008623187-34.jpg](https://commons.wikimedia.org/wiki/File:Guang_yu_tu_-_er_juan_LOC_2008623187-34.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Modern_Northwestern_China_--_Political.jpg](https://commons.wikimedia.org/wiki/File:Modern_Northwestern_China_--_Political.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:China%2C_administrative_divisions_LOC_80691717-10.jpg](https://commons.wikimedia.org/wiki/File:China%2C_administrative_divisions_LOC_80691717-10.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:Guang_yu_tu_-_er_juan_LOC_2008623187-16.jpg](https://commons.wikimedia.org/wiki/File:Guang_yu_tu_-_er_juan_LOC_2008623187-16.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-28.webp` · [https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_19_Shaanxi_1.jpg](https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_19_Shaanxi_1.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-29.webp` · [https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_20_Shaanxi_2.jpg](https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_20_Shaanxi_2.jpg) · `PUBLIC-DOMAIN`
  - `pd-ningxia-museum-30.webp` · [https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_21_Shaanxi_3.jpg](https://commons.wikimedia.org/wiki/File:Guang_Yutu_1558_Vol_1_Pg_21_Shaanxi_3.jpg) · `PUBLIC-DOMAIN`
- 青海省博物馆 (`qinghai-provincial-museum`):
  - `pd-qinghai-provincial-museum-02.webp` · [https://commons.wikimedia.org/wiki/File:Minaret_and_tower_of_Salar_mosque_shrine_in_Kehtsikung.jpg](https://commons.wikimedia.org/wiki/File:Minaret_and_tower_of_Salar_mosque_shrine_in_Kehtsikung.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-03.webp` · [https://commons.wikimedia.org/wiki/File:Salar_mosque_in_Kehtsikung.jpg](https://commons.wikimedia.org/wiki/File:Salar_mosque_in_Kehtsikung.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-04.webp` · [https://commons.wikimedia.org/wiki/File:Minaret_of_Gai_zi_mosque_in_Kehtsikung.jpg](https://commons.wikimedia.org/wiki/File:Minaret_of_Gai_zi_mosque_in_Kehtsikung.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-05.webp` · [https://commons.wikimedia.org/wiki/File:Dalai_Lama_and_A.T._Steele.jpg](https://commons.wikimedia.org/wiki/File:Dalai_Lama_and_A.T._Steele.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-06.webp` · [https://commons.wikimedia.org/wiki/File:Three_muslim_student_ahongs_in_Xining.jpg](https://commons.wikimedia.org/wiki/File:Three_muslim_student_ahongs_in_Xining.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-07.webp` · [https://commons.wikimedia.org/wiki/File:Dalai_Lama_and_A.T._Steele_%28cropped%29.jpg](https://commons.wikimedia.org/wiki/File:Dalai_Lama_and_A.T._Steele_%28cropped%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-08.webp` · [https://commons.wikimedia.org/wiki/File:Lhamo_Dhondup%2C_Dalai_Lama_and_A.T._Steele_%28cropped%29.jpg](https://commons.wikimedia.org/wiki/File:Lhamo_Dhondup%2C_Dalai_Lama_and_A.T._Steele_%28cropped%29.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-09.webp` · [https://commons.wikimedia.org/wiki/File:T.V._Soong_at_Mosque_in_Xining_Qinghai_May_1934.png](https://commons.wikimedia.org/wiki/File:T.V._Soong_at_Mosque_in_Xining_Qinghai_May_1934.png) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-10.webp` · [https://commons.wikimedia.org/wiki/File:Salar_Quran_in_Kehtsikung_Qinghai_brought_in_1371_from_Samarkand.jpg](https://commons.wikimedia.org/wiki/File:Salar_Quran_in_Kehtsikung_Qinghai_brought_in_1371_from_Samarkand.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-11.webp` · [https://commons.wikimedia.org/wiki/File:Volumes_%21_and_II_of_Salar_Quran_in_Kehtsikung_Qinghai_brought_in_1371_from_Samarkand.jpg](https://commons.wikimedia.org/wiki/File:Volumes_%21_and_II_of_Salar_Quran_in_Kehtsikung_Qinghai_brought_in_1371_from_Samarkand.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-12.webp` · [https://commons.wikimedia.org/wiki/File:Stone_camel_in_Kehtsikung.jpg](https://commons.wikimedia.org/wiki/File:Stone_camel_in_Kehtsikung.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-13.webp` · [https://commons.wikimedia.org/wiki/File:Salar_saint%27s_tomb_in_kehtsikung.jpg](https://commons.wikimedia.org/wiki/File:Salar_saint%27s_tomb_in_kehtsikung.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-14.webp` · [https://commons.wikimedia.org/wiki/File:Childhood_home_of_Lhamo_Dhondup.jpg](https://commons.wikimedia.org/wiki/File:Childhood_home_of_Lhamo_Dhondup.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-15.webp` · [https://commons.wikimedia.org/wiki/File:Salar_woman_in_Qinghai.jpg](https://commons.wikimedia.org/wiki/File:Salar_woman_in_Qinghai.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-16.webp` · [https://commons.wikimedia.org/wiki/File:Muslim_man_and_Salar_minaret_in_Kehtsikung.jpg](https://commons.wikimedia.org/wiki/File:Muslim_man_and_Salar_minaret_in_Kehtsikung.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-17.webp` · [https://commons.wikimedia.org/wiki/File:Salar_man_from_Kehtsikung.jpg](https://commons.wikimedia.org/wiki/File:Salar_man_from_Kehtsikung.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-18.webp` · [https://commons.wikimedia.org/wiki/File:Students_at_an_Ikhwan_School_in_Xining.jpg](https://commons.wikimedia.org/wiki/File:Students_at_an_Ikhwan_School_in_Xining.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-19.webp` · [https://commons.wikimedia.org/wiki/File:Nan-%C5%A0an%CA%B9_1893_-_1895_-_po_s%CA%BAemkam%CA%BA_V.I.Rodorovskago_i_P.K.Kozlova_-_btv1b53198471w.jpg](https://commons.wikimedia.org/wiki/File:Nan-%C5%A0an%CA%B9_1893_-_1895_-_po_s%CA%BAemkam%CA%BA_V.I.Rodorovskago_i_P.K.Kozlova_-_btv1b53198471w.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-20.webp` · [https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--25%E9%9D%92%E6%B5%B7%E7%9C%81.jpg](https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E6%96%B0%E5%9C%B0%E5%AD%A6%E7%A4%BE1936%E5%B9%B4%E3%80%8A%E8%A2%96%E7%8F%8D%E4%B8%AD%E5%8D%8E%E5%85%A8%E5%9B%BE%E3%80%8B--25%E9%9D%92%E6%B5%B7%E7%9C%81.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-21.webp` · [https://commons.wikimedia.org/wiki/File:Annales_du_mus%C3%A9e_Guimet%2C_Bod-Youl_ou_Tibet_%281906%29_Ghiantse.jpg](https://commons.wikimedia.org/wiki/File:Annales_du_mus%C3%A9e_Guimet%2C_Bod-Youl_ou_Tibet_%281906%29_Ghiantse.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-22.webp` · [https://commons.wikimedia.org/wiki/File:Salar_grave_in_Kehtsikung_Tsinghai.jpg](https://commons.wikimedia.org/wiki/File:Salar_grave_in_Kehtsikung_Tsinghai.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-23.webp` · [https://commons.wikimedia.org/wiki/File:Der_Jesuiten-Atlas_der_Kanghsi-Zeit_-_China_und_die_Aussenlaender_LOC_74650033-16.jpg](https://commons.wikimedia.org/wiki/File:Der_Jesuiten-Atlas_der_Kanghsi-Zeit_-_China_und_die_Aussenlaender_LOC_74650033-16.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-24.webp` · [https://commons.wikimedia.org/wiki/File:Der_Jesuiten-Atlas_der_Kanghsi-Zeit_-_China_und_die_Aussenlaender_LOC_74650033-9.jpg](https://commons.wikimedia.org/wiki/File:Der_Jesuiten-Atlas_der_Kanghsi-Zeit_-_China_und_die_Aussenlaender_LOC_74650033-9.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-25.webp` · [https://commons.wikimedia.org/wiki/File:Family_of_Lhamo_Dhondup_in_1939.jpg](https://commons.wikimedia.org/wiki/File:Family_of_Lhamo_Dhondup_in_1939.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-26.webp` · [https://commons.wikimedia.org/wiki/File:XiningChengqiang.jpg](https://commons.wikimedia.org/wiki/File:XiningChengqiang.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-27.webp` · [https://commons.wikimedia.org/wiki/File:1864_Mitchell_Map_of_India%2C_Tibet%2C_China_and_Southeast_Asia_-_Geographicus_-_India-mitchell-1864.jpg](https://commons.wikimedia.org/wiki/File:1864_Mitchell_Map_of_India%2C_Tibet%2C_China_and_Southeast_Asia_-_Geographicus_-_India-mitchell-1864.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-28.webp` · [https://commons.wikimedia.org/wiki/File:Der_Jesuiten-Atlas_der_Kanghsi-Zeit_-_China_und_die_Aussenlaender_LOC_74650033-18.jpg](https://commons.wikimedia.org/wiki/File:Der_Jesuiten-Atlas_der_Kanghsi-Zeit_-_China_und_die_Aussenlaender_LOC_74650033-18.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-29.webp` · [https://commons.wikimedia.org/wiki/File:The_16_States_352-384_AD.jpg](https://commons.wikimedia.org/wiki/File:The_16_States_352-384_AD.jpg) · `PUBLIC-DOMAIN`
  - `pd-qinghai-provincial-museum-30.webp` · [https://commons.wikimedia.org/wiki/File:Tibet_map_detail%2C_1864_Mitchell_Map_of_India%2C_Tibet%2C_China_and_Southeast_Asia_-_Geographicus_-_India-mitchell-1864_%28cropped%29.jpg](https://commons.wikimedia.org/wiki/File:Tibet_map_detail%2C_1864_Mitchell_Map_of_India%2C_Tibet%2C_China_and_Southeast_Asia_-_Geographicus_-_India-mitchell-1864_%28cropped%29.jpg) · `PUBLIC-DOMAIN`
