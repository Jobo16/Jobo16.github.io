# JOBO 个人主页

部署在 [jobo.ink](https://jobo.ink) 的单页个人站，只有三块：头像 + 名字 + 三行自我介绍、联系方式、五个产品（logone、IELTS Buddy、zjut-tennis-booking、Lingo Vlog、Cloud Puffer）。页面是一个 `index.html`，CSS 和 JS 内联，没有依赖、没有构建步骤。对外只用 JOBO 这个名字。

视觉是一套黑白灰规范：只用黑、白、灰，主按钮接近黑色，靠留白和字号层次区分内容，不加载网络字体，浅色深色都可读。唯一带颜色的是头像照片。

## 本地预览

直接打开 `index.html`，或在仓库目录运行：

```sh
python3 -m http.server 8000
```

然后访问 `http://localhost:8000/`。产品、链接、文案都直接改 `index.html`。

## 文件

| 文件 | 说明 |
| --- | --- |
| `index.html` | 整站，内联样式与脚本 |
| `llms.txt` | 给 AI 读的站点说明：一句话定义、Key facts、页面与产品清单 |
| `robots.txt` / `sitemap.xml` | 全站放行，sitemap 只含首页 |
| `site.webmanifest` | 站点名、主题色、图标 |
| `avatar-128.webp` | 名字旁的 64px 方形头像，整张原图，不裁切 |
| `favicon-16/32.png`、`icon-192/512.png`、`apple-touch-icon.png` | 图标集 |
| `og-image.png` | 1200×630 社交分享图 |
| `*-qr.webp` | 微信、小红书、抖音二维码，点开弹窗时才请求 |
| `*-qr.jpg` | 二维码原图，仅本地留存，不发布 |

头像与图标由 `Pictures` 里的原图裁切生成（脸部居中），整张原图缩到 64px 方形显示，不裁中间、不放大小图；二维码压成 WebP、高度上限 900px。

## 搜索与 AI 收录

- 正文直接写在 HTML 里，不靠前端渲染；标题、描述、canonical、Open Graph 齐全。
- 结构化数据用 `@graph` 一次声明 `WebPage`、`WebSite`、`Person`、`ItemList`。
- 页面上没有 FAQ 板块，所以不输出 `FAQPage`，避免结构化数据与可见内容不一致。
- `llms.txt` 写清了一句定义、Key facts 和全部产品信息。
- sitemap 里只有首页，工具页、二维码弹窗这类页面不进索引。

改产品名或链接时，同步改页面上的产品行、`<head>` 里的 `ItemList` 和 `llms.txt` 三处。

## 性能

- 单文件，无框架、无构建、无外部字体、无第三方脚本。
- 首屏前用小段内联脚本定主题，深色用户不会看到白闪。
- 首屏头像 preload，所有 `img` 带 `width`/`height`，不产生布局跳动。
- 二维码不预加载，点击时按需取 WebP（单张 24–35 KB）。
- 整页 HTML 未压缩约 20 KB、gzip 后约 5.8 KB；服务器侧建议对 `html/css/js` 开 brotli，图片加长缓存。

## 发布

推送到 `main` 后，GitHub Actions 把静态文件同步到首尔服务器 `/srv/sites/jobo-ink`。`jobo.ink` 和 `www.jobo.ink` 使用灰云 A 记录指向 `119.28.238.248`，由 Caddy 直接提供 HTTPS。工作流使用仓库密钥 `JOBO_INK_DEPLOY_KEY` 和专用的 `jobo-ink-deploy` SSH 用户。

工作流只上传网页文件，不发布仓库文档或 CI 配置。新增静态资源时，记得把它加进 `deploy.yml` 的 `cp` 列表，否则线上会 404。`workflow_dispatch` 可手动重发当前 `main`。
