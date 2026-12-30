# Xilang Chen · Personal website

基于 [Astro Theme Pure](https://github.com/cworld1/astro-theme-pure/tree/0c46eadbac629cd7cd141ff505470e5ce661e5e1) 的英文个人主页，面向 GitHub Pages 的用户站点 `https://s1mon-chen.github.io/`。

## 本地运行

推荐 Node.js 24，版本号保存在 `.nvmrc`。首次使用时在仓库根目录运行

```sh
npm ci
npm run dev
```

浏览器打开终端输出的地址，通常是 [localhost:4321](http://localhost:4321/)。

| 命令 | 用途 |
| --- | --- |
| `npm run check` | 检查 Astro 和 TypeScript |
| `npm run build` | 检查类型，生成 `dist/`、站点地图和 Pagefind 索引 |
| `npm run preview` | 预览最近一次构建结果，包括正式搜索索引 |

开发模式直接搜索本地项目正文和课程信息。正式站点使用 Pure 生成的 Pagefind 全文索引。Pure 1.4.9 使用了 Astro 6 已标记为弃用的 Markdown 插件配置，构建时会显示相应提示。

## 更新内容

| 内容 | 文件 |
| --- | --- |
| 姓名、学校、邮箱、GitHub、导航和主题 | [src/site.config.ts](src/site.config.ts) |
| 首页简介和排版 | [src/pages/index.astro](src/pages/index.astro) |
| 课程和自学资料 | [src/data.ts](src/data.ts) |
| 项目介绍、技术栈和仓库链接 | [src/content/projects/](src/content/projects/) |
| 简历布局和打印格式 | [src/pages/cv.astro](src/pages/cv.astro) |
| 配色和字体 | [src/assets/styles/](src/assets/styles/) |

复制 [image-captioning.md](src/content/projects/image-captioning.md) 并修改文件名即可新增项目。文件名会成为网址的一部分。将 `selected` 设为 `true` 会让该项目同时出现在首页和简历里。`order` 越小越靠前。`contribution` 写简历中的个人贡献，未填写时使用 `description`。独立项目可以省略 `course`，课程项目的编号应与 `src/data.ts` 一致。封面路径相对于 Markdown 文件。

站点内容来自 [GitHub 公开主页](https://github.com/S1mon-Chen) 和相关项目仓库，构建时无需请求 GitHub。签名使用该账号的公开头像。校门和项目配图为生成插画，原图位于 [src/assets/](src/assets/)，[插画说明](docs/illustrations.md) 收录了生成提示词。

## 发布到 GitHub Pages

首次部署时，在仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。推送到 `main` 后，[部署工作流](.github/workflows/deploy.yml) 会通过官方 Astro Action 安装依赖、构建并发布静态站点。也可以从 Actions 手动运行。无需提交 `dist/`。

若切换域名，修改 [astro.config.ts](astro.config.ts) 中的 `site`。更多细节见 [Astro 的 GitHub Pages 部署指南](https://docs.astro.build/en/guides/deploy/github/)。

## 主题来源

本仓库采用 CWorld 的 Astro Theme Pure 4.1.6 模板及 `astro-pure` 1.4.9 集成。保留其 UnoCSS 配置、主题组件和 [Apache 2.0 许可证](LICENSE)，针对个人主页调整了站点配置、布局、元数据、导航、内容集合、搜索和静态部署方式。DM Sans 与 Source Serif 4 通过 Fontsource 随站点提供。
