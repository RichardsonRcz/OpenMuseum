# OpenMuseum

[简体中文](README.zh-CN.md) · [Contribute](CONTRIBUTING.md)

For every exhibition you missed, and every museum you have yet to visit.

I missed an exhibition of ancient Egyptian civilization in Shanghai. What if exhibitions could stay open after the objects go home?

Explore eight works from The Met in three community-curated exhibitions. Follow a wave into the wheat fields of Provence, meet a blue hippo or study two very different portraits.

![The Great Wave, Katsushika Hokusai, The Metropolitan Museum of Art, CC0](public/art/45434.webp)

## Visit locally

Use Node.js 22.12+ and npm.

    npm ci
    npm run dev

Open http://localhost:4321/OpenMuseum/ or append #random for a surprise. Switch languages with the header button and use arrow keys to move between works. Copy a work's URL to share it.

3D displays a framed reproduction. AR overlays the frame on a local camera feed over HTTPS or localhost. No image upload, spatial tracking or VR headset is required. Sculpture scans and VR rooms are future work.

## Publish

Run `npm run build` and `npm run preview` to check the static site. For GitHub Pages select GitHub Actions under Settings → Pages, then run the Museum workflow on main. Forks should adjust site and base in astro.config.mjs and the contribution link.

## Credits

Independent community project. Image credits and reuse terms are in [ASSET_LICENSES.md](ASSET_LICENSES.md). To suggest an object, open an issue in any language with a museum link and one detail you noticed.
