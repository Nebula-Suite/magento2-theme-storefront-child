# NFT child theme (fixture & starter)
![Nebula Theme](https://img.shields.io/badge/Nebula-Theme-0E6B68) ![Free](https://img.shields.io/badge/Edition-Free-1C6B45)

The child of `Nebula/Nft`, kept in the repository for two jobs.

First, it is the inheritance fixture for T-06. Every stack behaviour that resolves "from the
theme" (the layout strip, the Vite manifest, the skin and variant registries, the CMS-JIT
compile input) must treat a child of NFT as NFT, and this package is what the smoke suite
activates to prove that: one shell and no stock markers with the child active, the parent's
bundle served when the child ships no `web/dist`, and the header variant below listed without
the parent having been touched.

Second, it is the template for building a real child theme. Copy the package, rename the theme
in `registration.php`, `theme.xml` and `composer.json`, and delete the fixture variant.

## What the pieces demonstrate

* `theme.xml` declares `<parent>Nebula/Nft</parent>`, which is ALL a child needs for the
  stack to apply. The layout strip, skins, variants and the parent's built assets follow
  from the parent declaration; nothing is registered anywhere else.
* `Magento_Theme/templates/variants/header/child-fixture.json` adds a header variant from the
  child (it appears in the admin variant selection alongside the parent's). It reuses the
  parent's `compact.phtml` to stay small; a real child ships its own template beside the manifest
  and names it in `template`, or omits `template` and lets the `<type>/<key>.phtml` convention
  fill it in.
* **Inheritance vs Custom Build**:
  - **Zero-build (Default)**: A child that ships no `web/dist` automatically serves the parent's
    Vite bundle.
  - **Custom build**: When building custom styles or adding child templates, the child includes
    `web/package.json`, `web/vite.config.ts`, and `web/css/source/app.css`. The Tailwind `@source`
    directives in `app.css` scan both child and parent templates so that inherited parent variants
    (megamenu, footers, headers) retain their utility classes in the compiled bundle.

## Building Custom Styles in a Child Theme

```bash
cd web/
npm install
npm run build
```

The output is written to `web/dist/` with a Vite manifest that Magento automatically resolves
child-first through the theme fallback chain.

## License

Free and open source under the dual [OSL 3.0](https://opensource.org/license/osl-3-0) and [AFL 3.0](https://opensource.org/license/afl-3-0) licenses. Copyright (c) 2026 Siteation. See [LICENSE](LICENSE).
