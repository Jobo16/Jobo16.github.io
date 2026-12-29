# 视觉与排版

jobo.ink 是阅读型个人站。样式集中在 `site.css`。改字号、栏宽、边距时，先改这里的约定，再改 CSS。

## 视觉约束

- 黑白灰。浅色背景接近白，深色背景接近黑。
- 系统字体，不加载网络字体。
- 窄栏、留白、少装饰。分区靠字号和间距，不靠色块堆叠。
- 强调色稀缺。链接默认跟正文同色，正文里的链接用下划线。
- 浅色辅助灰字对比度按 WCAG 正文最低 4.5:1 来卡。当前浅色约 4.73:1，深色约 7.63:1。

来源：[WCAG Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)、[Nielsen Norman Group: Visual Hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)

## 字号只留四档

同一页里不要再加只差 0.5–1px 的近邻字号。眼睛分不出谁更重要，层级会乱。

| 角色 | 字号 | 行高 | 用在哪里 |
| --- | --- | --- | --- |
| 页面标题 | 32px，字重 600 | 1.2 | 首页 JOBO、关于页和项目页标题 |
| 分区标题 | 18px，字重 600，正文色 | 1.3 | 联系方式、项目、文章，以及项目页和文章页里的 h2 |
| 正文 | 16px | 1.7 | 定义句、简介、项目名、项目页段落；文章里的 h3 用同一字号，字重 600 |
| 辅助文字 | 14px，灰色 | 1.6 | 导航、项目说明、图注、页脚、按钮 |

对应 CSS 变量：`--text-title`、`--text-heading`、`--text-body`、`--text-meta`。

补充规则：

- 分区标题上方留白大于下方留白，标题贴着它引出的内容。
- 项目名用 16px，说明用 14px 灰色。列表里先看到名字，再看到解释。
- 辅助文字不要再小到 11–12px。
- 中文正文用 16px、行高 1.6–1.8。汉字几乎填满字面，同样行距会比西文更挤。
- 代码块目前是 13px 等宽字，只用于命令，不进入正文四档。

来源：[Butterick: Summary of key rules](https://practicaltypography.com/summary-of-key-rules.html)、[Headings](https://practicaltypography.com/headings.html)、[Space above and below](https://practicaltypography.com/space-above-and-below.html)、[中文网页字体指南](https://blog.gnehs.net/frontend-chinese-font-guide/)

Material Design 的完整字号阶梯适合组件库，不适合这个站。

## 行宽

正文栏最宽 **660px**，对应 `--measure`。16px 中文一行大约 41 个汉字，英文大约 88 个字符。中文已经贴着舒适上限，再加宽会先让中文行偏长。

宽屏上两侧大块留白，是栏宽上限生效后的结果。左右页边距本身只有 24px。阅读型个人站通常首页和内页共用同一条窄栏。产品站、文档站才常用 1120–1280px 宽栏。

来源：[Butterick: Line length](https://practicaltypography.com/line-length.html)、[W3C clreq 行长](https://www.w3.org/TR/clreq/#line_length)、[WCAG 1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html)

对照过的阅读栏宽：Lee Robinson 约 600px，overreacted 约 632px，Medium 文章页约 680px，Ghost 默认约 720px。本站停在 660px。

## 页边距

分两层算：窄屏先留固定边距，宽屏再限制正文栏宽度。

| 条件 | 左右 | 底部 |
| --- | --- | --- |
| 宽度小于 600px | 20px | 24px，并加上安全区 |
| 600px 及以上 | 最少 24px | 32px，并加上安全区 |

上边由固定导航承担，标题从导航下方开始。导航滚动后仍留在顶部。短页的 `© 2026 JOBO` 停在屏幕底部；长页跟在正文后面。

来源：Apple 布局边距常见下限 16–20pt，Material Design 3 在宽度小于 600 时用 16dp、以上用 24dp，Medium 桌面 gutter 约 24px。本站手机用 20px，高于 16 的下限。

## 项目列表用文字列表

项目区保持单列文字列表：项目名、一行说明、整行可点。悬停出现浅底，用来提示可点。

同类文字条目适合列表。卡片更适合带图标或截图、需要浏览比较的目录。本站项目少，列表页没有截图，加卡片只会多出一圈盒子。

分组靠接近性：同一项内部靠得近，不同项之间空得开。当前项目之间有 10px 空隙，行内上下内边距 16px，名称到说明 4px。

来源：[Nielsen Norman Group: Cards](https://www.nngroup.com/articles/cards-component/)、[Proximity](https://www.nngroup.com/articles/gestalt-proximity/)、[Common Region](https://www.nngroup.com/articles/common-region/)

对照过的个人站：Emil Kowalski、Paco Coursey 用文字列表；Anthony Fu 项目很多时用图标网格；Sindre Sorhus 的应用页用卡片，因为图标本身就是信息。

## 改样式时

1. 只使用四档字号和现有 CSS 变量。
2. 改 `site.css` 后，同步提高各页里的 `site.css?v=`。
3. 桌面和手机宽度都看一遍：中文、英文、浅色、深色。
4. 确认没有横向溢出，短页页脚仍在底部。
