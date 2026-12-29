# 页面怎么写

个人站负责说明 JOBO 是谁、做过什么。产品自己的网站或 GitHub 负责真正使用。项目页是每个公开项目的落地页。

## 现在的目录

```text
/                                 首页：身份、联系方式、社媒渠道、项目入口
/about/                           关于：背景、在做什么、做事方式、联系方式和社媒渠道
/projects/                        项目列表
/projects/bilibili-unfollow/      快捷管理 B 站关注列表
/projects/zjut-tennis-booking/    浙工大网球场预约工具
/projects/lingo-vlog/             Lingo Vlog
/projects/logone/                 logone
/writing/                         文章列表
/writing/personal-site-2027/      个人站 2027：SEO 和 GEO 的实践
/writing/netdisk-referral/        网盘拉新经验分享
```

导航保留首页、关于、项目、文章。标签要具体，访客靠链接文字判断下一页有没有自己要的信息。

文章回答「我为什么这样做、当时看到了什么」，项目页回答「这是什么」。实验仓库、一次性脚本先不进项目列表。

来源：[Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)、[Nielsen Norman Group: Information Scent](https://www.nngroup.com/articles/information-scent/)

对照过的个人站：Lee Robinson、Julia Evans、Simon Willison、Anthony Fu、Derek Sivers。共同点是首页负责认出这个人，能被单独引用的是 About、项目页、文章这些独立地址。

## 首页和关于页

首页用几句完整的话说明身份、正在做的事、一个能核对的事实。关于页再展开。

当前首页顺序：

1. JOBO 是谁
2. 主导开发过 IELTS Buddy
3. 现在主要做效率工具，也在尝试自媒体
4. 做事保持长期主义、极简主义和第一性原理

关于页写背景、在做什么、做事方式。做事方式按用户要求收成三个点，不在页面上展开成论文。

联系方式和社媒渠道分开：

- 联系方式：微信、手机、邮箱。这是能直接找到人的通道。
- 社媒渠道：小红书、抖音、哔哩哔哩、X、GitHub。这是公开发布和作品身份，不当成联系方式。

来源：[About Us summaries](https://www.nngroup.com/articles/about-us-summaries/)、[Contact Us guidelines](https://www.nngroup.com/articles/contact-us-pages/)、[IndieWeb identity elsewhere](https://indieweb.org/identity-elsewhere)

对外只用 JOBO 这个名字。

## 项目列表

`/projects/` 和首页项目区只放名字和一句说明，点进项目页。细节不堆在列表上。

只放愿意公开维护的项目。状态变了，改对应项目页、列表摘要、首页摘要和 `llms.txt`。

## 项目页怎么写

项目页是稳定落地页，给人看，也给搜索引擎和 AI 搜索一个可引用的地址。它和产品站、GitHub 分工不同：项目页介绍和指路，产品站或仓库负责安装、使用和完整说明。

写法接近说明书，也借用论文的顺序，但不写成文献综述。当前项目页都按这五段：

1. 现在大家怎么做，或原来怎么用
2. 问题是什么
3. 这个工具做了什么
4. 怎么用
5. 可能遇到的问题

第一段先给出可直接引用的定义：这是什么、谁做的、从哪打开。

定义段下面加一行 `project-jump`。有产品网站就链网站；只有 GitHub 就链仓库。logone 同时有网站和源码，两行都保留。

用户要尽快知道：这是什么、适不适合我、怎么开始、会出什么问题。搜索引擎和 AI 搜索要的是同一套材料：清楚的小标题、真实截图、作者、稳定链接。

截图用当前真实界面，配说明文字。界面改了就重拍。图要有 `alt`，中英文切换时用 `data-alt-zh` 和 `data-alt-en`。

项目页可以写用法和边界，不把完整更新日志、内部实现细节或未公开的登录方式写进去。只写已经确认、并且愿意公开的事实。

来源：[Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

对照过的写法：Anthony Fu、Paco Coursey 的项目列表很短；真正讲清产品的页面会先定义，再讲原因、用法、截图和边界。可参考 [antfu.me/projects](https://antfu.me/projects)、[paco.me](https://paco.me/)、[Platen](https://codescrambler.eu/projects/platen)。

## 现有项目页的公开口径

### 快捷管理 B 站关注列表

- 本地命令行工具，整理自己账号里的关注。
- 适合抽奖后清理，以及取关已经不再看的账号。
- 链到 GitHub：https://github.com/Jobo16/bilibili-unfollow

### 浙工大网球场预约工具

- 名称用「浙工大网球场预约工具」。
- 只写工大学生用本人账号预约、付款和取消。
- 原来的问题写成入口深、跳转多、交互费事。
- 开放时间不写死钟点。说明学校接口通常夜里到清晨还不能下单，本站持续观察成功预约，再用最近记录里最早的一次估算何时开放。
- 产品地址：https://tennis.jobo.ink/

### Lingo Vlog

- 名称用 Lingo Vlog。
- 免费的英语与日语听力学习站。用真实生活 Vlog、逐句双语字幕和点词查词来练听力。不用注册。
- 当前公开数字：232 集，24 位 YouTube 博主，英语 150 集，日语 82 集，大约 74 小时。数字变了就改项目页和 `llms.txt`。
- 视频通过 YouTube 播放，需要能访问 YouTube。原视频归创作者所有，本站只做整理和学习工具。
- 日语 JLPT 标签写成估算，不当成官方成绩。
- 产品地址：https://vlog.jobo.ink/

### logone

- 名称用 logone，全小写。
- 本机优先的 AI 对话资料库。把网页 AI 和本机 Agent 的会话收进自己电脑上的 SQLite，用来检索、阅读和导出。没有账号，也不上传。
- 当前公开口径：15 个来源；数据在 `~/.kb-archive/`；服务只监听 `127.0.0.1:47821`；macOS 与 Windows；需要 Node.js 24+；MIT，免费。
- 不适合只用一个 AI、从不回看历史的人，也不适合需要多人共享同一批对话的人。没有云端同步。
- 项目页截图用隔离的示例库，不放个人真实对话。
- 产品地址：https://logone.win/ 。源码：https://github.com/Jobo16/logone

## 文章怎么写

文章放思考和实践。第一段先写清这篇记的是哪一次尝试、现在结果如何。后面按实际顺序写：原来有什么、我做了什么、看到了什么、还有什么没核对。

只写已经核对过的事实。播放量、收入、审核状态会变，写上核对日期。截图用当时的真实界面。涉及账号、手机号、网盘 UK 的地方先遮盖。不把教材扫描件或未授权文件放到个人站上。

### 个人站 2027：SEO 和 GEO 的实践

- 记下 2026-12-29 重做 jobo.ink 的实践。
- SEO 按三块写：做内容、提交站点、做外链。当天完成前两块。外链留到后面。
- 内容块展开首页和关于页如何认出这个人、联系方式与社媒渠道为何分开、项目和文章的框架、只有 GitHub 的项目为何要在个人站上单独开页，以及同一页如何同时给人、搜索引擎和 AI 读。
- 三个提交入口是 Google Search Console、Bing Webmaster Tools、百度搜索资源平台。谷歌这次在后台手动提交站点地图。必应走 IndexNow 自动提交。百度可以提交站点地图，也可以走有每日配额的 API。
- 源站在境外时，这次仍然完成了百度验证和网址提交。第一次 HTML 验证曾提示无法连接服务器，后来文件验证通过。公开文章里已经有境外主机可以添加百度站点的说法；这篇只写这个源站上核对过的结果。
- 对照了 Google 的 SEO 新手指南、搜索如何工作、helpful content、AI optimization guide、排名系统、ProfilePage，以及 NN/g 关于页和联系页、IndieWeb identity elsewhere、GitHub robots.txt、站点地图报告说明、IndexNow，还有百度网站验证和普通收录说明。
- 截图是当天页面。文章列表截图拍于这篇加入之前。站长工具截图是公开入口页和帮助页，截图时没有登录后台。
- 收录数量、排名和 AI 引用不在这篇里写成结果。

### 网盘拉新经验分享

- 两条视频是 2025 年 6 月发布的《马原期末全考点 46分钟沉浸版》和《习概期末全考点 12分钟沉浸版》。
- 2026-12-29 核对：习概 374,752 播放，马原 13,861 播放。
- 推广平台是任推邦，项目是百度网盘。申请大约一天后通过。
- 截至截图时，总订单、成交和收入都是 0。评论刚发出去，数据按 T+2 更新。
- 文章补了公开说明里的商业闭环，以及一张流程图。公开教程多来自服务商，收入故事不写入结果。
- 视频地址：https://www.bilibili.com/video/BV1oWNtzMEQh/ 和 https://www.bilibili.com/video/BV1qzNszhEat/

## 新增一个项目页时

1. 建 `/projects/<slug>/index.html`，复用现有页头、导航、样式和脚本。
2. 写独立 `title`、description、canonical、Open Graph。
3. 按五段结构写中英文。
4. 需要时放入当前截图。
5. 更新 `/projects/`、首页项目区、`sitemap.xml`、`llms.txt`。
6. 部署脚本里加上新页面和必要图片的检查。
7. 本地打开列表和项目页，确认能点进去、图能显示、中英文能切换。
