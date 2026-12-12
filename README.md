<!-- 官网维护说明：校园实拍、真实界面、分层滚动及双平台发布配置。 -->
# 暨存 · 产品页（JICUN Landing）

> 暨存 App 的产品介绍页：讲清它解决什么问题，并把下载入口放在最显眼的位置。

纯静态单页站点（Vite + React + TypeScript），**部署后不需要任何后端**。页面中英双语，默认跟随浏览器语言，也可以用 `?lang=zh` / `?lang=en` 直接指定。

- 技术栈：Vite · React 19 · TypeScript · motion（滚动视差）· lucide-react（图标）
- 样式：全部在 `src/styles.css`，无 CSS 框架、无预处理器
- 字体：**全部自托管**，不请求 Google Fonts（国内访问慢或被墙时会拖住首屏）
- 页面上的下载按钮指向**本站自己托管的 APK**（`public/downloads/jicun.apk`），随部署基路径生成，并用 `download="jicun.apk"` 指定文件名。
- **安装包会自动更新**：App 发版时会直接推到本仓库（主路径，见 zongce 仓库的 `LANDING_TOKEN`）；另有 `.github/workflows/sync-apk.yml` 每天兜底拉一次最新包

> **独立项目声明**：暨存是个人独立项目，与任何学校或教育机构均无隶属关系。

## 苹果端入口

官网现在分别展示 Android 下载与 iPhone 内测入口。苹果发布状态来自 `public/downloads/ios.json`，当前为 `preparing`，对应“内测准备中”；此时不提供 IPA 下载或伪造的邀请链接。

真实 TestFlight 构建通过相应审核、公开邀请可安装后，填写 `status: "testflight"`、真实 `testFlightUrl`、`version`、`build` 和构建实际 `expiresAt`（UTC ISO 时间，例如 `YYYY-MM-DDTHH:mm:ssZ`）。只接受官方 `https://testflight.apple.com/join/…` 链接，过期后自动隐藏安装跳转；`paused` 可暂停入口。

`src/ios-release.mjs` 是网页和部署脚本共用的解析器，`src/ios-release.d.mts` 提供类型。运行 `node scripts/validate-ios-config.mjs` 只校验配置，不编译网站。Pages 部署后还会精确比对线上苹果 JSON 与隐私页的 SHA-256。

公开苹果隐私页是 `public/ios-privacy.html`，部署地址为 `https://l0x0hhh.github.io/JICUN/ios-privacy.html`。它可以在正式上线前核对后填写到 App Store Connect。

完整 Windows 云端签名与账号准备说明位于 App 仓库的 `ios/WINDOWS_RELEASE.md`。当前开发者尚未开通 Apple Developer Program，官网筹备状态不代表已产生可安装的苹果版本。

## 官网影像与交互

- 校门照片由项目方提供，原片为 `P1144357.JPG`，网页使用宽度分别为 1550 和 2800 像素的 WebP 副本。浏览器按显示尺寸选择一个版本，前后景共用同一张照片。更换照片时需同步更新 `.foreground` 的拱顶轮廓、天空颜色与小屏取景
- 霍英东体育馆照片由项目方提供，原片为 `霍英东.png`。网页副本保留原始 1146 × 735 像素和宽高比。摄影原件及拍摄元数据不放入网站
- `screen-*.png` 来自暨存 Android 版在 Android 14 模拟器上的运行截图，示例证书和记录均为虚构。替换时应检查姓名、学号、通知及文件名等个人信息
- 桌面端可滚动或点击切换拍摄、识别、归档与导出。手机、矮屏及减弱动态效果模式采用点选。按 Esc 可退出大图。建议验收时检查中英文、横竖屏、深链接和减弱动态效果

## 本地开发

需要 Node.js 20 及以上（本项目在 Node 22 上开发）。

```bash
npm install
npm run dev        # http://127.0.0.1:5173
```

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动开发服务器（Vite，默认 5173 端口） |
| `npm run build` | 类型检查 + 生产构建，产物在 `dist/` |
| `npm run preview` | 本地预览构建产物 |

`npm run build` 实际执行 `tsc -b && vite build`。只想快速确认能不能打包、跳过类型检查时，可以直接跑 `npx vite build`。

## 目录结构

```
index.html            # 入口，含 favicon / title / description
public/
  logo.png            # 品牌图形原稿
  gate*.webp          # 两种分辨率的校门实拍
  gym.webp            # 霍英东体育馆实拍
  screen-*.png        # 六张 Android 运行截图
  favicon.ico|16|32   # 标签页图标（裁紧主体的版本）
  apple-touch-icon.png # 导航栏与主屏幕图标
  fonts/              # 自托管字体子集
src/
  main.tsx            # 挂载入口
  App.tsx             # 页面结构、滚动视差与动效；顶部集中了所有外链常量
  i18n.ts             # 中英文案字典（zh / en 两份必须同步）
  styles.css          # 全部样式
scripts/
  subset-fonts.py     # 重新生成字体子集（见下）
vite.config.ts
```

## 常见修改位置

- **改文案** → `src/i18n.ts` 的 `zh` 与 `en`。两份字典由 TypeScript 强制同构（`en` 的缺字段会直接编译报错）。切换语言时会同步 `<html lang>` 和标签页标题，选择记在 `localStorage['jicun-lang']`。
- **改下载地址 / 外链** → `src/App.tsx` 顶部的 `DOWNLOAD_URL`、`REPO_URL`、`README_URL`、`LICENSE_URL`。`DOWNLOAD_URL` 用 `import.meta.env.BASE_URL` 拼接站内安装包路径，发新版无需修改。
- **APK 下载兼容性**：Netlify 可在 `netlify.toml` 中设置 APK 响应头；Pages 不读取这个文件。Pages 使用同源 `.apk` 链接和 `download` 文件名提示，仍需要在目标 Android 浏览器上实测文件后缀及安装。Gitee 附件的响应类型与文件名也需分别验证，不能仅凭 `application/zip` 判断安装一定失败。
- **安装包的自动同步**：两条路，互为兜底。① 主路径——App 仓库发版时，其 `release.yml` 会把 APK 直接推入本仓库的 `public/downloads/jicun.apk`（需要 App 仓库配 `LANDING_TOKEN`，没配则跳过）；② 兜底——本仓库的 `.github/workflows/sync-apk.yml` 每天（北京时间 09:17）从 App 最新 Release 拉一次，也可在 Actions 里手动触发。App 仓库是公开的，所以兜底这条**不需要任何密钥**。
- **改结构或样式** → `src/App.tsx` + `src/styles.css`。

## 字体（改文案后必看）

页面用的是**按当前可见字符子集化**的 Noto Sans SC（变量字体，覆盖 400–800）和 Space Mono 400 / 700，躺在 `public/fonts/`。子集是静态快照：**文案里出现新字之后必须重新生成**，否则那个字会回退到系统字体，同一屏里出现两种字形。

```bash
npm run dev                                  # 脚本从渲染后的 DOM 里取可见字符，需要先起服务
python scripts/subset-fonts.py               # 默认连 http://127.0.0.1:5173
python scripts/subset-fonts.py 5174          # 也可以指定端口
python scripts/subset-fonts.py --source      # 从中英源码取字，不启动 dev server 或浏览器
```

脚本会向 Google Fonts 申请子集并覆盖 `public/fonts/`，跑完重新构建即可。它会顺带打印取到的唯一字符数，方便核对。

## 设计约定

这些是已经定下来的方向，改动前先确认：

- **标题明显重于正文**：H1 字重 `800`、`clamp()` 上限 112px；版心 1440px。
- **不写小字标签（kicker）**：曾经加过一轮小号标签，已全部去掉，不要再加回来。
- **滚动视差**交给 motion 的 `useScroll` / `useTransform`，不手写 `requestAnimationFrame`；用户开启「减弱动态效果」时自动关闭视差。注意 **motion 的内联 `transform` 会覆盖 CSS 的 `transform`**，`rotate` 要一并交给 motion。
- **字号下限**：页面级文字 ≥ 12.5px，手机截图支持点击放大。
- **框线画在容器上，不挂在会位移的卡片 `border` 上**——卡片 `hover` 会 `translateY`，边框会跟着卡片走，线就从边框里"戳"出来了。
- **`overflow: clip` 慎用**：会裁掉探出边界的元素（`right: -Npx`、`rotate()` 的包围盒），圆角被削平成一条直线。要裁装饰元素时单独包一层容器。

## 部署

主站目标地址：**https://l0x0hhh.github.io/JICUN/**。Netlify 地址保留供已有链接访问。

在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
`.github/workflows/deploy-pages.yml` 会在 `main` 推送时自动构建部署，也可手动运行。
构建使用 Pages 元数据提供的基路径，Logo、图标、字体和 APK 均兼容 `/JICUN/`。
工作流会检查 APK 结构，部署后回读清单并下载线上 APK 比对 SHA-256。

APK 每日兜底同步后，会显式调用同一部署工作流。不能仅依靠同步提交的 `push` 事件，
因为 `GITHUB_TOKEN` 推送不会触发另一条 `push` 工作流。App 仓库用 `LANDING_TOKEN`
推送的新包仍由正常的 `push` 部署接收。

源码中的 `public/downloads/latest.json` 为现有站点保留下载地址；Pages 构建产物会将
`apkUrl` 改成实际 Pages 地址，并补齐 `sha256` 和 `size`，不修改源码清单。
确认 Pages 上线后，App 仓库可设置 `LIVE_MANIFEST_URL` 和 `LIVE_APK_URL` 指向 Pages，
用于发版后的官网交付检查。App 的 Gitee 更新源使用独立的 `APP_UPDATE_MANIFEST_URL`。

本地验证：

```powershell
npm.cmd run build -- '--base=/JICUN/'
npm.cmd run preview -- '--base=/JICUN/' --host 127.0.0.1
# 打开 http://127.0.0.1:4173/JICUN/ ，检查中英文、Logo、字体和 APK 下载。
```

默认 `npm run build` 使用 `/`，可继续部署到域名根目录。

## 与 App 仓库的关系

| 仓库 | 内容 |
| --- | --- |
| [`l0x0hhh/zongce`](https://github.com/l0x0hhh/zongce) | 暨存 Android App（Kotlin + Jetpack Compose + Room） |
| 本仓库 | App 的产品页；APK 也托管在这里（`public/downloads/jicun.apk`） |

两个仓库相互独立：本仓库不依赖 App 代码，也不需要 App 先构建。

## 许可证

[MIT](LICENSE)
