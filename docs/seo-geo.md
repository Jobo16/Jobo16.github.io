# 搜索与 AI 引用

这个站做 SEO 和 GEO，是为了让人和检索系统都能读到同一套事实。视觉继续极简，增加的是稳定页面和可核对的正文。

Google 的立场是：面向 AI Overviews 和 AI Mode 的优化，本质上仍是 SEO。页面要先能被索引，并具备摘要展示资格。

来源：[Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)、[Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## 这个站采用的做法

- 一个意图对应一个 URL。首页、关于、项目列表、每个项目页、文章列表、每篇文章分开。
- 正文直接写在 HTML 里。
- 每页有自己的 `title`、description、canonical。
- 首页声明 `WebSite` 与 `Person`。关于页声明 `ProfilePage`。项目页声明对应的软件或网页应用。
- 结构化数据只描述页面上看得见的内容。没有 FAQ 板块，就不输出 `FAQPage`。
- `sitemap.xml` 列出全部正式页面。
- `robots.txt` 放行抓取，并指向 sitemap。
- `www.jobo.ink` 应跳到 `https://jobo.ink/`。
- 关键页第一段给出可核对的定义。
- 全站统一名字、定位和项目描述。首页、关于页、项目页、`llms.txt` 互相能对上。

来源：[SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)、[Title links](https://developers.google.com/search/docs/appearance/title-link)、[ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)、[Intro to structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)

## 英文

现在中英文写在同一页，靠按钮切换。默认 HTML 是中文。这对阅读够用。如果以后要让英文页被单独收录，应做成独立 URL，并加 `hreflang`。Google 不会只靠 `lang` 属性判断语言版本。

来源：[Localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)

## llms.txt

`llms.txt` 保留站点定义、Key facts 和页面清单，给会读取该文件的系统使用。Google 写明它不使用 `llms.txt` 作为排名或 AI 展示条件。所以它是补充说明，不替代可抓取的 HTML 页面。

## 从哥飞那套里只取适合个人站的部分

可以吸收的：

- 独立 URL
- 第一段定义
- 实体信息一致
- 可抓取正文
- 真实截图

不照搬的：

- 长首页堆关键词
- 一个词组一篇指南
- 站群互链
- 为了检索单独做 FAQ 海

个人站的检索入口是 `jobo.ink`。产品继续用自己的域名或仓库。

## 改内容时同步这些地方

改身份、联系方式或项目事实时，一起改：

1. 对应页面正文
2. 该页 `title` 和 description
3. 首页或项目列表摘要
4. `llms.txt`
5. 必要时更新 `sitemap.xml` 的 `lastmod`

发布后用线上地址核对页面、截图和 sitemap。Search Console 的收录结果以站长账号里的检查为准。

必应侧在 `main` 部署成功后，GitHub Actions 会读取线上 `sitemap.xml`，把近期 `lastmod` 的 URL 提交到 IndexNow。密钥放在仓库 Secret `INDEXNOW_KEY`，对应验证文件部署在站点根目录的 `{key}.txt`。

百度侧在站点验证通过后，同一部署流程会把 `sitemap.xml` 里的全部 URL POST 到 `data.zz.baidu.com/urls`（普通收录接口）。推送令牌放在仓库 Secret `BAIDU_PUSH_TOKEN`，`site` 参数为 `https://jobo.ink`。根目录保留 `baidu_verify_*.html` 或首页 meta，以满足平台定期复核。每日推送配额以接口返回的 `remain` 为准。
