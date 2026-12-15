# 莫里i的塔罗札记

[tarot.deesuu.com](https://tarot.deesuu.com/) 使用 Astro、Vue 和 TypeScript。Astro 预生成首页、牌义百科、78 个牌义详情、指南、塔罗传讯与本命星盘，另有自定义 404 页和站点地图。GitHub Pages 从 `gh-pages` 根目录提供静态文件。

## 在本地运行

只需 Docker 与 Docker Compose v2 或更新版本。在项目根目录执行以下命令。容器镜像中包含 Node.js 24 和由 `package-lock.json` 锁定的依赖，宿主机无需安装前端工具链。两个服务都只监听本机回环地址，可以同时运行。

| 用途 | 命令 | 地址 |
|---|---|---|
| 日常修改、热更新 | `docker compose up --build -d dev` | [localhost:4322](http://localhost:4322/) |
| 预览构建好的静态站 | `docker compose up --build -d --wait tarot` | [localhost:4321](http://localhost:4321/) |
| 检查并更新本地发布目录 | `./scripts/export-static.sh` | `dist/` 和 [localhost:4321](http://localhost:4321/) |
| 查看服务 | `docker compose ps` | |
| 查看开发日志 | `docker compose logs -f dev` | |
| 停止本项目服务 | `docker compose --profile dev down` | |

开发容器只读挂载源码、静态资源、测试和配置。编辑文件后浏览器即可更新。修改依赖或 Dockerfile 后重新执行带 `--build` 的命令。容器中的 `node_modules`、构建缓存和 `.astro` 与宿主机隔离。两个端口的浏览器本地记录相互独立。

## 测试和导出

```sh
docker compose run --build --rm dev npm run check
docker compose run --rm dev npm test
docker compose run --build --rm browser
docker compose run --rm dev npm audit
```

- 静态镜像构建依次执行 `npm ci`、`astro check`、`vue-tsc --noEmit`、Node 原生测试、Astro 构建和 `scripts/verify-static.mjs`。任何一步失败都会停止构建。
- `tests/*.test.ts` 覆盖牌库、正逆位、牌阵、传讯内容、问题预设、提示词隐私、历史兼容、星历基准、时区边界、角度进位、宫位和图形几何。Node 24 直接运行这些 TypeScript 测试。
- `browser` 在断网的临时容器里运行 Chromium 和 Playwright，验证移动端、桌面、无脚本浏览、抽牌、历史记录和星盘。首次构建需要下载 Chromium 和中文字体，普通静态预览镜像不含浏览器。
- `./scripts/export-static.sh` 先完成浏览器测试，等待静态预览服务健康，再在容器内将 `/site` 复制到临时目录。逐文件比对通过后整体替换 `dist/`。导出只更新本地文件，不提交、不推送。
- `dist/` 纳入 Git，请勿手改。新增正式页面时同步调整 `src/pages/sitemap.xml.ts` 和 `scripts/verify-static.mjs`。后者核对 83 个收录页面、404、站点地图、域名文件、canonical、79 张牌图及站内引用。

## 如何维护内容与功能

| 入口 | 用途 |
|---|---|
| `src/data/cards.ts`、`src/data/cards/` | 牌型定义、索引、大阿尔卡纳与四个花色 |
| `src/data/spreads.ts` | 主题、单张、三张、五张牌阵和牌位 |
| `src/data/messages.ts`、`src/data/messages-practices.ts` | 正逆位传讯、内心独白、练习和回望问题 |
| `src/domain/questions.ts`、`src/components/ReadingPrompt.vue` | 提问示例、关键词匹配、可选改写和提示词复制 |
| `src/domain/reading-message.ts` | 主题与牌位对应的观察角度、关键牌和整体解读 |
| `scripts/generate-deck.mjs`、`public/deck/` | 原创牌面、牌背与矢量绘制脚本 |
| `src/domain/tarot.ts` | 无放回抽牌、按牌位校验、逐牌解读、花色与组合、总览 |
| `src/components/DrawApp.vue`、`ReadingResult.vue`、`ReadingHistory.vue` | 随机和手动输入、结果、历史列表 |
| `src/composables/useReadingHistory.ts` | 本地记录读取、过滤、同步、删除与隐私选项 |
| `src/data/cities.ts`、`src/domain/birth-time.ts` | 城市分组和经纬度、历史时区换算 |
| `src/domain/astrology.ts` | 星体黄经、逆行、四轴、等宫制与相位 |
| `src/components/AstrologyApp.vue`、`ChartReading.vue`、`ChartWheel.vue` | 出生资料、星盘结果和 SVG 绘制 |
| `src/pages/`、`src/layouts/SiteLayout.astro` | 静态路由、主导航、页面标题和分享信息 |
| `src/styles/` | 共享主题和按页面加载的样式 |

### 牌库和解读

修改对应花色文件中的 `keywords.upright`、`keywords.reversed` 及 `meaning.upright`、`meaning.reversed`。两个方向各有 `summary`、`love`、`career` 和 `advice`。百科与抽牌使用同一份内容。`symbolism` 为象征导语，`reflection` 为反思问题。保持卡牌 ID、牌阵 ID 和牌位 ID 稳定，以便旧链接和历史记录继续使用。小牌的 `rank` 用来关联其他花色的同位牌。

百科通过已生成的 HTML 筛选中英文名、关键词及花色。关闭 JavaScript 后仍可浏览全部牌义。随机抽牌使用浏览器 Web Crypto、拒绝采样和局部 Fisher–Yates 洗牌。手动录入和随机抽牌共用解读规则。一句传讯取单牌的指引位、三牌的当下位或五牌的行动位。78 张牌正逆位共有 156 组传讯，12 种练习方向分别对应四个主题的行动和回望问题。

提问示例每个主题三条。链接只识别预设的 `prompt` 或牌义反思题的 `reflect` 标识。浏览器在本地做有限的关键词匹配，提供可选改写、情境和追问。自由输入不进入链接，也不会改变抽牌。没有远程模型调用。用户可在结果末尾复制深度解读提示词，是否加入问题原文与是否写入历史分别控制，默认均关闭。

插图用独立 SVG 文件，牌义页的传统意象描述来自韦特系牌义，插图使用本站的原创构图。修改绘制脚本后在项目根目录运行 `docker run --rm -v "$PWD:/app" -w /app node:24-alpine node scripts/generate-deck.mjs` 重建。日常静态构建直接使用 `public/deck/` 中的 78 张牌和 `back.svg`。

记录保存在当前浏览器的 `moli-tarot-history`，最多 8 次。默认仅保存牌面、方向、牌阵、主题、来源和时间等信息。勾选“这次也保存问题”才会为本次保存问题原文。旧记录仍可读取，恢复时使用当前牌义与规则重新解读。可单条删除或清空。浏览器禁用本地存储时仍能抽牌，离开页面后临时记录会丢失。

### 本命星盘

提交资料后按需加载 Astronomy Engine 2.1.19 与星盘图，在浏览器本地计算地心视黄经、黄道星座、四轴、十二等宫和主要相位。出生资料只保留在当前页面。预设地点使用城市代表坐标，历史时区取决于浏览器的 IANA 数据。乌鲁木齐预设使用北京时间。当地时钟跳过的时间需要更正，回拨导致时间重复时需选择第一次或第二次。星体图标可以为避免遮挡而移动，金色圆点表示真实位置。

星历测试以 JPL Horizons 的冥王星参考值和日食样例等校验天体位置。塔罗与星盘解读供学习和自我观察。第三方许可见 [third-party-notices.txt](public/third-party-notices.txt)。

## 依赖管理

Dockerfile 固定基础镜像摘要。更新依赖时在容器中更新锁文件，然后重新构建，并运行浏览器回归。以下命令只把依赖清单挂入容器。

```sh
docker compose run --build --rm \
  -v "$PWD/package.json:/app/package.json" \
  -v "$PWD/package-lock.json:/app/package-lock.json" \
  dev npm install --package-lock-only
```

当前保留 TypeScript 5.9.3 与 `@astrojs/check` 0.9.10。测试中检查器 0.9.12 在 ARM64 Alpine 下调用 `convertToTsx` 失败。通过 `overrides` 在 SVGO 的依赖范围内固定 `css-what` 8.1.0。升级 SVGO 时应复查上游兼容范围和此覆盖项，验证 SVG 优化与全站构建后再移除。

## 发布到 GitHub Pages

本地开发、测试和导出均不会触发远程发布。正式发布时保留 `main` 的源码和 `dist/`，使用 Git subtree 单独将已提交的产物推送到 `gh-pages`。Pages 设置为 **Deploy from a branch → gh-pages → /(root)**。自定义域名为 `tarot.deesuu.com`，网站根路径为 `/`。保留 `public/CNAME`、`public/.nojekyll` 和 `public/robots.txt`。

发布工具镜像提供 Git、git-subtree 和 SSH 客户端。默认命令只显示工作区状态。容器没有内置个人 Git 身份或远端认证信息。可先在项目的本地 Git 配置中设置提交身份，正式推送时使用已授权的 SSH 环境。

```sh
./scripts/export-static.sh
docker compose run --build --rm release
```

确认变更范围并准备正式发版后，以下命令才会提交和推送。推送前请确保工作区只包含本次发布的内容，容器已经具备远端访问权限。

```sh
docker compose run --rm release git add -A
docker compose run --rm release git diff --cached --stat
docker compose run --rm release git commit -m "更新塔罗札记"
docker compose run --rm release git push origin main
docker compose run --rm release git subtree push --prefix dist origin gh-pages
```

`git subtree` 只读取已提交的内容。不要直接将整个 `main` 推送到 Pages 分支。
