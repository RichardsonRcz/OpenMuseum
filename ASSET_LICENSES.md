# Image provenance

The fourteen numerically named WebP reproductions in public/art are resized conversions of images marked public domain by [The Metropolitan Museum of Art Open Access](https://www.metmuseum.org/hubs/open-access). CC0-1.0 applies to these images. Each filename is the Met object ID. Find the original record at https://www.metmuseum.org/art/collection/search/ followed by that ID, or use the source field in the exhibition JSON.

The selections, short titles and viewing prompts are independent editorial work. No museum endorsement is implied. CC0 for images does not extend to the site code or original text. A project license is pending maintainer approval.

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
  - [龙形觥](https://www.shanximuseum.com.cn/index.php/cms/a/744.html) · `shanxi-dragon-guang.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Shang_Bronze_Dragon-shaped_Guang_(State_Treasure)_01.jpg) · CC0 1.0
  - [兽形觥](https://www.shanximuseum.com.cn/index.php/cms/a/743.html) · `shanxi-beast-guang.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Shang_Bronze_Guang_01a.jpg) · CC0 1.0
  - [晋侯鸟尊](https://www.shanximuseum.com.cn/cms/a/5424.html) · `shanxi-bird-zun.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Western_Zhou_Bronze_Bird-shaped_Zun_a.jpg) · CC0 1.0
- Hebei Museum:
  - [刘胜金缕玉衣](https://apiwenwu.hebeimuseum.org.cn/news/show/id/151.html) · `hebei-jade-suit.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Western_Han_Jade_Burial_Suit_of_Liu_Sheng_-_a.jpg) · CC0 1.0
  - [错金铜博山炉](https://hebeimuseum.org.cn/shida/shanlu.html) · `hebei-boshan-burner.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Han_Gilt_Inlay_Bronze_Incense_Burner_(11867462003).jpg) · CC0 1.0
- Zhejiang Provincial Museum:
  - [河姆渡猪纹陶钵](https://www.zhejiangmuseum.com/topic/ydbz/education02.html) · `zhejiang-hemudu-pig.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Hemudu_Culture_Pottery_with_Pig_(16457841673).jpg) · CC0 1.0
  - [良渚玉琮王](https://www.zhejiangmuseum.com/topic/ydbz/education03.html) · `zhejiang-jade-cong.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Liangzhu_Culture_Jade_Ornament_(Jade_Cong)_Zhejiang_Provincial_Museum,_Wulin_Branch,_West_Lake_Cultural_Square,_Hangzhou,_China.jpg) · CC0 1.0
  - [越王者旨於睗剑](https://www.zhejiangmuseum.com/topic/ywsd/collection2-1-3.html) · `zhejiang-yue-sword.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Yuyue_People-_Warring_States_Bronze_Sword_of_Zhu_Ji_Yu_Shi,_King_of_the_Yue_越王者旨於睗剑_浙江博物馆.jpg) · CC0 1.0

## Liaoning, Tianjin, Hubei and Hunan museums

The `liaoning-*.webp`, `tianjin-*.webp`, `hubei-*.webp` and `hunan-*.webp` files are resized conversions of photographs from Wikimedia Commons. Most are CC0 (Gary Todd / Gary Lee Todd, Ph.D.; Huangdan2060; Yoohhee1982; 子燮); `hubei-sword-goujian.webp` is CC BY 4.0 by Xiedada05 and carries the attribution "Xiedada05, CC BY 4.0". CC0 requires no attribution; photographers and Commons file pages are listed here for provenance. `liaoning-duck-glass.webp` is cropped to remove a display label, `liaoning-auspicious-cranes.webp` is cropped to the painting portion of the scroll, and `tianjin-lake-mountains-spring.webp` and `tianjin-plum-bamboo.webp` are detail crops from long handscrolls; other files are resized only. Selections and viewing prompts are independent editorial work; the museums do not endorse this project.

- Liaoning Provincial Museum:
  - [玉猪龙](https://lnmuseum.com.cn/#/collect) · `liaoning-jade-pig-dragon.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Hongshan_Culture_Jade_Pig_Dragon_02.jpg) · Gary Todd · CC0 1.0
  - [鸭形玻璃注](https://www.lnww.com.cn/cl_detail/1039531196788031488.html) · `liaoning-duck-glass.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Xianbei_Glass_(14177509113).jpg) · Gary Todd · CC0 1.0
  - [瑞鹤图](https://zhuanti.mct.gov.cn/lnsbwg2022/detail/7363.html) · `liaoning-auspicious-cranes.webp` · [Commons](https://commons.wikimedia.org/wiki/File:瑞鹤图·宋·赵佶·绢本设色·于辽宁省博物馆藏.jpg) · Yoohhee1982 · CC0 1.0
- Tianjin Museum:
  - [湖山春暖图](https://commons.wikimedia.org/wiki/File:湖山春暖图全图·清·恽寿平·绢本设色·天津博物馆藏.jpg) · `tianjin-lake-mountains-spring.webp` · Yoohhee1982 · CC0 1.0
  - [梅竹双清图](https://commons.wikimedia.org/wiki/File:梅竹双清图卷·清·罗聘·纸本水墨·天津博物馆藏.jpg) · `tianjin-plum-bamboo.webp` · Yoohhee1982 · CC0 1.0
  - [张明山作彩塑](https://commons.wikimedia.org/wiki/File:張明山作棋彩塑.jpg) · `tianjin-clay-figures.webp` · 子燮 · CC0 1.0
- Hubei Provincial Museum:
  - [越王勾践剑](https://www.hbww.org.cn/xwdt/p/12838.html) · `hubei-sword-goujian.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Goujian%27s_Sword_2024-06-21.jpg) · Xiedada05 · CC BY 4.0
  - [曾侯乙编钟](https://m-www.hbww.org.cn/p/7534.html) · `hubei-bells-marquis-yi.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Two_Tone_Set-bells_of_Marquis_Yi_of_Zeng_(10166095374).jpg) · Gary Todd · CC0 1.0
  - [曾侯乙尊盘](https://www.hbww.org.cn/p/11355.html) · `hubei-zun-pan.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Two_Tone_Set-bells_of_Marquis_Yi_of_Zeng_(10166420833).jpg) · Gary Todd · CC0 1.0
  - [彩漆木雕鸳鸯形盒](https://m-www.hbww.org.cn/p/5004.html) · `hubei-mandarin-duck-box.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Painted_Lacquered_Wood_Mandarin_Duck-shaped_Case,_Tomb_of_Marquis_Yi_of_Zeng_(10167097453).jpg) · Gary Todd · CC0 1.0
- Hunan Museum:
  - [素纱襌衣](https://www.hnmuseum.com/en/node/1450) · `hunan-gauze-gown.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Plain_Unlined_Silk_Gauze_Gown,_Hunan_Museum,_picture2.jpg) · Huangdan2060 · CC0 1.0
  - [T形帛画](https://www.hnmuseum.com/en/node/7369) · `hunan-t-silk-painting.webp` · [Commons](https://commons.wikimedia.org/wiki/File:T-shaped_Painting_on_Silk_from_Xin_Zhui%27s_Tomb,_Hunan_Museum,_picture1.jpg) · Huangdan2060 · CC0 1.0
  - [皿方罍](https://web.hnmuseum.com/gallery/node/9984/4) · `hunan-min-fanglei.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Min_Er_Quan_Bronze_Square_Lei,_Shang_dynasty,_Hunan_Museum,_picture4.jpg) · Huangdan2060 · CC0 1.0
  - [象尊](https://www.hnmuseum.com/fr/node/1424) · `hunan-elephant-zun.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Bronze_Zun_with_Elephant_Pattern,_Shang_dynasty,_Hunan_Museum.jpg) · Huangdan2060 · CC0 1.0

## Yunnan, Sichuan and Guangxi museums

The `yunnan-*.webp`, `sichuan-*.webp` and `guangxi-*.webp` files are resized conversions of CC0 photographs by Gary Todd from Wikimedia Commons. CC0 requires no attribution; the photographer and Commons file pages are listed here for provenance. `sichuan-shu-brocade.webp` and `sichuan-song-qin.webp` are cropped to remove display labels or background; other files are resized only. Selections and viewing prompts are independent editorial work; the museums do not endorse this project.

- Yunnan Provincial Museum:
  - [牛虎铜案](https://www.ynmuseum.org/detail/922.html) · `yunnan-ox-tiger-table.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Warring_States_Dian_Bronze_Table_with_Tiger_%26_Oxen_(9965215306).jpg) · Gary Todd · CC0 1.0
  - [四牛鎏金骑士铜贮贝器](https://ynmuseum.org/detail/1260.html) · `yunnan-cowrie-container.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Western_Han_Dian_Bronze_Cowrie_Container_(9965283143).jpg) · Gary Todd · CC0 1.0
  - [古滇铜鼓](https://commons.wikimedia.org/wiki/File:Warring_States_Dian_Bronze_Drum_(9965069574).jpg) · `yunnan-bronze-drum.webp` · Gary Todd · CC0 1.0
- Sichuan Museum:
  - [东汉陶舞俑](https://www.scmuseum.cn/Visit/Exhibition/ExhibitiomReview/06f19873f9bccc77a9d62f1ca606e051) · `sichuan-pottery-dancer.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Eastern_Han_Pottery_Dancer_(9958336273).jpg) · Gary Todd · CC0 1.0
  - [蜀锦（茂花锦）](https://commons.wikimedia.org/wiki/File:Sichuan_(Shu)_Brocade_(9958396875).jpg) · `sichuan-shu-brocade.webp` · Gary Todd · CC0 1.0
  - [宋琴](https://www.scmuseum.cn/About/News/Common/6479?titlesearch=undefined) · `sichuan-song-qin.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Song_Dynasty_Qin_(9958538023).jpg) · Gary Todd · CC0 1.0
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
  - [东平汉墓壁画](https://www.sdmuseum.com/art/2022/8/22/art_271703_286.html) · `shandong-dongping-mural.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Dong_Ping_Han_Tomb_Mural_(10130137136).jpg) · Gary Todd · CC0 1.0
  - [商代甲骨](https://www.sdmuseum.com/col/col271703/index.html) · `shandong-oracle-bone.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Shang_Oracle_Bone_(10127432215).jpg) · Gary Todd · CC0 1.0
  - [明鲁王朱檀墓木俑](https://www.sdmuseum.com/art/2022/8/29/art_283022_164.html) · `shandong-ming-prince-figurine.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Pageantry_Figurine,_Tomb_of_Ming_Prince_Zhu_Tan_(10144367464).jpg) · Gary Todd · CC0 1.0
- Nanjing Museum:
  - [竹林七贤与荣启期砖画](https://www.njmuseum.org.cn/zh/newsDetails?id=337869) · `nanjing-seven-sages-brick.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Southern_Dynasty_Brick_Mural_(10152446165).jpg) · Gary Todd · CC0 1.0
  - [唐三彩双鱼瓶](https://www.njmuseum.org.cn/en/collectionDetails?id=433) · `nanjing-sancai-fish-vase.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Tang_Sancai_Fish_Vase_(10152527493).jpg) · Gary Todd · CC0 1.0
  - [清嘉庆十八年赐和硕智亲王金册](https://www.njmuseum.com/zh/collectionDetails?id=211) · `nanjing-gold-book.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Qing_Gold_Book_to_Wife_of_Prince_(10152023774).jpg) · Gary Todd · CC0 1.0
- Fujian Museum:
  - [新石器时代磨光细泥灰陶簋](https://www.fjbwy.com/collect/detail?id=8352) · `fujian-neolithic-gui.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Fujian_Neolithic_Pottery_Gui_(33674429775).jpg) · Gary Todd · CC0 1.0
  - [五代闽国刘华墓陶俑](https://commons.wikimedia.org/wiki/File:Min_Kingdom_Pottery_Figure,_Liuhua_Tomb,_930_AD_(33294121210).jpg) · `fujian-min-figurine.webp` · Gary Todd · CC0 1.0
  - [五代闽国铜鎏金王延翰狮子炉](https://www.fjbwy.com/collect/detail?id=8388) · `fujian-lion-incense-burner.webp` · [Commons](https://commons.wikimedia.org/wiki/File:“闽王王延翰”铭铜鎏金狮形香炉.png) · CC0 1.0

## Jiangxi, Guangdong, Bangkok and Malaysia museums

The `jiangxi-*.webp`, `guangdong-*.webp`, `bangkok-*.webp` and `malaysia-*.webp` files are resized conversions of photographs from Wikimedia Commons. Most are CC0 (Gary Todd / Gary Lee Todd, Ph.D.; Augusthaiho; Iudexvivorum; Index Librorum Permissorum; Wiki Farazi); `bangkok-buddha-sihing.webp` is CC BY 4.0 by Supanut Arunoprayote and carries the attribution "Supanut Arunoprayote, CC BY 4.0". CC0 requires no attribution; photographers and Commons file pages are listed here for provenance. `guangdong-inkstone.webp` is cropped to remove the white foreground; other files are resized only. Selections and viewing prompts are independent editorial work; the museums do not endorse this project.

For Bangkok National Museum, the official Fine Arts Department site does not expose stable object pages, so the `source` fields point to the Commons file pages. For National Museum (Malaysia), permanent-collection photographs on Commons are CC BY-SA or CC BY 2.0/3.0 (not allowed by this project), so the three works come from the 2024 Raja Kita special exhibition at the Department of Museums Malaysia; the official exhibition page is https://www.muziumnegara.gov.my/index.php/en/node/682. Guangdong Museum has only two CC0 object photographs available (the 千金猴王砚 and 金漆木雕大神龛); 信宜铜盉 and other treasures are only CC BY-SA 4.0, so they were not added.

- Jiangxi Provincial Museum:
  - [伏鸟双尾青铜虎](https://www.jxmuseum.cn/collection/ztsc/qtq/12dae6435192788a8cf3799a557337a3/35aa3682eff5494aa24fd5b56518e24f) · `jiangxi-two-tail-tiger.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Shang_Bronze_2-Tail_Tiger_(31604454555).jpg) · Gary Todd · CC0 1.0
  - [双面神人青铜头像](https://www.jxmuseum.cn/Collection/Details/66e42b29-6d72-46aa-b26d-23d87e83a6d8) · `jiangxi-double-faced-head.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Shang_Bronze_Head_of_Immortal_(31604342975).jpg) · Gary Todd · CC0 1.0
  - [雁鱼青铜釭灯](https://www.jxmuseum.cn/news/snews/8fb677ad94ab46ad84bb6ee0d9116623) · `jiangxi-goose-fish-lamp.webp` · [Commons](https://commons.wikimedia.org/wiki/File:Western_Han_Bronze_Goose_Lamp_(31611278175).jpg) · Gary Todd · CC0 1.0
- Guangdong Museum:
  - [千金猴王砚](https://www.gdmuseum.org.cn/cn/col49/148231) · `guangdong-inkstone.webp` · [Commons](https://commons.wikimedia.org/wiki/File:千金猴王砚04898.jpg) · Augusthaiho · CC0 1.0
  - [金漆木雕大神龛](https://www.gdmuseum.com/wwzscb/col717/index) · `guangdong-shrine.webp` · [Commons](https://commons.wikimedia.org/wiki/File:永庆堂04897.jpg) · Augusthaiho · CC0 1.0
- Bangkok National Museum:
  - [帕佛钦佛像（Phra Phuttha Sihing）](https://commons.wikimedia.org/wiki/File:Phra_Phuttha_Sihing,_Bangkok.jpg) · `bangkok-buddha-sihing.webp` · Supanut Arunoprayote · CC BY 4.0
  - [兰甘亨碑铭](https://commons.wikimedia.org/wiki/File:Bangkok_National_Museum_-_2017-04-22_(006).jpg) · `bangkok-ram-khamhaeng.webp` · Iudexvivorum · CC0 1.0
  - [泰国王家葬礼车](https://commons.wikimedia.org/wiki/File:Bangkok_National_Museum_2018-12-21_(30).jpg) · `bangkok-funeral-chariot.webp` · Index Librorum Permissorum · CC0 1.0
- National Museum (Malaysia):
  - [诺巴特宫廷铜锣](https://commons.wikimedia.org/wiki/File:Gong_(for_nobat)_at_Pameran_Raja_Kita_in_conjunction_with_the_coronation_of_Ibrahim_Iskandar_of_Johor_as_Yang_di-Pertuan_Agong_XVII_20240901_124223.jpg) · `malaysia-nobat-gong.webp` · Wiki Farazi · CC0 1.0
  - [宇宙权杖（Cogan Alam）](https://commons.wikimedia.org/wiki/File:Sceptre_of_The_Universe_(cogan_alam)_of_Yang_di-Pertuan_Agong_at_Pameran_Raja_Kita_in_conjunction_with_the_coronation_of_Ibrahim_Iskandar_of_Johor_as_Yang_di-Pertuan_Agong_XVII_20240901_124042.jpg) · `malaysia-cogan-alam.webp` · Wiki Farazi · CC0 1.0
  - [仪仗权杖（Cokmar）](https://commons.wikimedia.org/wiki/File:Maces_(cokmar)_of_Yang_di-Pertuan_Agong_at_Pameran_Raja_Kita_in_conjunction_with_the_coronation_of_Ibrahim_Iskandar_of_Johor_as_Yang_di-Pertuan_Agong_XVII_20240901_124145.jpg) · `malaysia-cokmar.webp` · Wiki Farazi · CC0 1.0

## Gansu, Xinjiang and Tibet museums

The `gansu-*.webp`, `xinjiang-*.webp` and `tibet-*.webp` files are resized conversions of CC0 photographs from Wikimedia Commons, all by Gary Todd (Gary Lee Todd, Ph.D.) except `xinjiang-dayuan-warrior.webp` (Commons file page, CC0 1.0). CC0 requires no attribution; photographers and Commons file pages are listed here for provenance. Selections and viewing prompts are independent editorial work; the museums do not endorse this project. Official museum sites do not expose stable public object pages for these works, so the `source` fields point to the Commons file pages. The 人头形器口彩陶瓶 and other iconic Gansu works were not added because only CC BY-SA 4.0 photographs were available.

- Gansu Provincial Museum:
  - [铜奔马](https://commons.wikimedia.org/wiki/File:Eastern_Han_Bronze_Galloping_Horse_(10095294965).jpg) · `gansu-galloping-horse.webp` · Gary Todd · CC0 1.0
  - [铜车马仪仗队](https://commons.wikimedia.org/wiki/File:Eastern_Han_Bronze_Wagons_%26_Guard_(10094540144).jpg) · `gansu-chariot-procession.webp` · Gary Todd · CC0 1.0
  - [马家窑文化彩陶罐](https://commons.wikimedia.org/wiki/File:Majiayao_Period_Pottery_(10096709006).jpg) · `gansu-majiayao-pottery.webp` · Gary Todd · CC0 1.0
  - [西域使者计簿木简](https://commons.wikimedia.org/wiki/File:Western_Han_Wood_Slip_(10095427235).jpg) · `gansu-han-wood-slip.webp` · Gary Todd · CC0 1.0
- Xinjiang Uygur Autonomous Region Museum:
  - [山普鲁饰毯：大宛武士（局部）](https://commons.wikimedia.org/wiki/File:Dayuan_Warrior.jpg) · `xinjiang-dayuan-warrior.webp` · CC0 1.0
- Tibet Museum:
  - [大元帝师统领诸国僧尼中兴释教之印](https://commons.wikimedia.org/wiki/File:Yuan_Jade_Seal_00.jpg) · `tibet-yuan-jade-seal.webp` · Gary Todd · CC0 1.0
  - [明代玉印](https://commons.wikimedia.org/wiki/File:Ming_Jade_Seal_04.jpg) · `tibet-ming-jade-seal.webp` · Gary Todd · CC0 1.0
  - [明永乐青花执壶](https://commons.wikimedia.org/wiki/File:Ming_Porcelain,_Yongle_Reign_09.jpg) · `tibet-yongle-ewer.webp` · Gary Todd · CC0 1.0
  - [清乾隆黄地青花缠枝花卉碗](https://commons.wikimedia.org/wiki/File:Qing_Porcelain,_Qianlong_Reign_78.jpg) · `tibet-qianlong-bowl.webp` · Gary Todd · CC0 1.0

## Imagined interiors

The jade, Nile and salon backdrops in public/rooms are original AI-generated settings made using OpenAI image generation for OpenMuseum. They do not document actual galleries. The museum CC0 notices do not apply to the backdrops.
