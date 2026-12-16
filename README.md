# OpenMuseum

[简体中文](README.zh-CN.md) · [Contribute](CONTRIBUTING.md)

For every exhibition you missed, and every museum you have yet to visit.

Live site: https://richardsonrcz.github.io/OpenMuseum/

I missed an exhibition of ancient Egyptian civilization in Shanghai. What if exhibitions could stay open after the objects go home?

Explore exhibitions across 113 museums and 146 digital galleries—from the Louvre, Musée d’Orsay, British Museum, Prado, Uffizi, Van Gogh Museum and Hermitage to The Met, MoMA, the Smithsonian museums, Tokyo, Kyoto, Nara and Kyushu National Museums, the Palace Museum, Shanghai Museum, National Museum of China, Taipei’s National Palace Museum and dozens of institutions across Europe, the Americas, Asia, Africa and Oceania. Official open APIs are used where they release open images (The Met, Rijksmuseum, National Gallery of Art, Getty, Cleveland Museum of Art, Smithsonian Open Access, ColBase for Japan’s national museums and the National Palace Museum Open Data API); elsewhere the collection relies on verified CC0 / CC BY 4.0 photographs from Wikimedia Commons. See how the Smithsonian’s bronze ewer fits together, inspect Vermeer and Rembrandt in Amsterdam, trace Northern Song mountains and calligraphy, or follow Song-dynasty clouds alongside Turner and Monet.

![The Great Wave, Katsushika Hokusai, The Metropolitan Museum of Art, CC0](public/art/45434.webp)

## Visit locally

Use Node.js 22.12+ and npm.

    npm ci
    npm run dev

Open http://localhost:4321/OpenMuseum/ or append #random for a surprise. Switch languages with the header button and use arrow keys to move between works. Copy a work's URL to share it.

## Visit and curate

- [Stories in Relief](http://localhost:4321/OpenMuseum/#/smithsonian/relief/0) uses three Smithsonian scans. Select Body or Lid for the two bronzes. Drag to rotate, scroll or pinch to zoom. Use the room selector to try three imagined settings. Other galleries present framed reproductions.
- AR overlays the object on a camera feed over HTTPS or localhost. It does not perform spatial tracking or headset VR. Denying camera permission leaves the still image available.
- [Create](http://localhost:4321/OpenMuseum/#studio) a show without code. Choose a museum, select works, reorder them, then preview or export a contribution ZIP. Drafts are local to the browser. See [the studio guide](CONTRIBUTING.md).

## Test

Run `npm run check` and `npm run build`. For the browser smoke test, install Chromium once with `npx playwright install chromium` and run `npm test`. The test starts its own preview server for the latest build and uses a simulated camera.

## Publish

Run `npm run build` and `npm run preview` to check the static site. For GitHub Pages select GitHub Actions under Settings → Pages, then run the Museum workflow on main. Forks should adjust site and base in astro.config.mjs and the contribution link.

## Credits

Independent community project. Image credits and reuse terms are in [ASSET_LICENSES.md](ASSET_LICENSES.md). To suggest an object, open an issue in any language with a museum link and one detail you noticed.
