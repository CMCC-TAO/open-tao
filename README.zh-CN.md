# open-tao

本仓库用于托管 TAO 模型项目主页，后续也会包含 TAO 模型代码和权重。

- **项目主页：** <https://cmcc-tao.github.io/open-tao/>
- **当前版本：** TAO-0.5 Dual
- **主页源码：** [`site/`](site/)
- **主页运行环境：** Node.js ≥ 22.19.0、npm ≥ 9.6.5（见 [`site/.nvmrc`](site/.nvmrc)）
- **主页文档：** [`site/README.md`](site/README.md) · [`site/README.zh-CN.md`](site/README.zh-CN.md)

项目主页是基于 Astro 的静态站点，通过 GitHub Pages 发布。向 `main` 推送且变更了 `site/` 时，会触发 [`Deploy site`](.github/workflows/deploy-site.yml) 工作流，构建 `site/` 并将 `site/dist` 发布到 `https://cmcc-tao.github.io/open-tao/`。

TAO 模型代码将添加到仓库根目录，与 `site/` 并列。主页支持多版本模型页面：根路径始终展示最新版本，同时每个版本都有独立的永久页面。

项目主页设计参考 Open-RAIL，并采用 Apache License 2.0 许可证，见 [`site/LICENSE-Open-TAO`](site/LICENSE-Open-TAO)。
