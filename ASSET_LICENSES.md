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

The `henan-museum`, `shandong-museum` and `shaanxi-history-museum` directories are independent digital galleries themed around Zhengzhou, Jinan and Xi'an. They reuse the CC0 images and models documented above. The named institutions do not hold, endorse or curate these objects; each work's `source` field and viewing text point to the actual Smithsonian record.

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

## Imagined interiors

The jade, Nile and salon backdrops in public/rooms are original AI-generated settings made using OpenAI image generation for OpenMuseum. They do not document actual galleries. The museum CC0 notices do not apply to the backdrops.
