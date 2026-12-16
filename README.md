# open-tao

This repository hosts the TAO model project homepage and will also contain TAO model code and checkpoints.

- **Project homepage:** <https://cmcc-tao.github.io/open-tao/>
- **Current release:** TAO-0.5 Dual
- **Site source:** [`site/`](site/)
- **Site runtime:** Node.js ≥ 22.19.0 and npm ≥ 9.6.5 (see [`site/.nvmrc`](site/.nvmrc))
- **Site documentation:** [`site/README.md`](site/README.md) · [`site/README.zh-CN.md`](site/README.zh-CN.md)

The project homepage is a static Astro site published with GitHub Pages. Pushes to `main` that change `site/` trigger the [`Deploy site`](.github/workflows/deploy-site.yml) workflow, which builds `site/` and deploys `site/dist` to `https://cmcc-tao.github.io/open-tao/`.

TAO model code will be added alongside `site/` at the repository root. The homepage supports versioned model pages: the root URL always shows the latest release, while each release also has a permanent version page.

The project page design draws on Open-RAIL and is licensed under Apache License 2.0. See [`site/LICENSE-Open-TAO`](site/LICENSE-Open-TAO).
