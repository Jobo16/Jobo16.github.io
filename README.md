# JOBO 个人主页

部署在 [jobo.ink](https://jobo.ink) 的个人站。视觉保持黑白灰、窄栏和留白。信息分成几个稳定页面：首页、关于、项目、文章。对外只用 JOBO 这个名字。

## 本地预览

在仓库目录运行：

```sh
python3 -m http.server 8000
```

然后访问 `http://localhost:8000/`。

## 页面

| 路径 | 说明 |
| --- | --- |
| `/` | 身份、联系方式、社媒渠道和项目入口 |
| `/about/` | 关于 JOBO |
| `/projects/` | 项目列表 |
| `/projects/<slug>/` | 单个项目说明，并链到 GitHub 或产品站 |
| `/writing/` | 文章列表 |
| `/writing/<slug>/` | 单篇思考或实践记录 |

共享样式在 `site.css`，主题、语言和二维码脚本在 `site.js`。正文直接写在 HTML 里。

设计、页面写法和搜索约定见 [docs/](docs/README.md)。这些文档留在仓库里，不发布到 jobo.ink。

## 搜索与 AI 收录

- 每页有独立标题、描述和 canonical。
- 首页声明 `WebSite` 与 `Person`；关于页声明 `ProfilePage`。
- `sitemap.xml` 列出全部正式页面。
- `llms.txt` 保留站点定义、Key facts 和页面清单，供会读取该文件的系统使用。
- 页面上没有 FAQ 板块，因此不输出 `FAQPage`。

改身份、联系方式或项目事实时，同步改对应页面、首页摘要和 `llms.txt`。

## 发布

推送到 `main` 后，GitHub Actions 把静态文件同步到首尔服务器 `/srv/sites/jobo-ink`。`jobo.ink` 和 `www.jobo.ink` 使用灰云 A 记录指向 `119.28.238.248`，由 Caddy 直接提供 HTTPS。工作流使用仓库密钥 `JOBO_INK_DEPLOY_KEY` 和专用的 `jobo-ink-deploy` SSH 用户。

`workflow_dispatch` 可手动重发当前 `main`。
