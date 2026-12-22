# Komodo 简体中文分支

> 本项目 fork 自 [moghtech/komodo](https://github.com/moghtech/komodo)。
> 原项目尚未内置 i18n，中文母语用户使用不便，因此本分支仅添加了**简体中文**界面语言支持与语言切换记忆。
> 待官方实现 i18n 功能后，本仓库将作废并停止维护。

[English](./readme.md)

## 分支改动

- 界面语言切换：顶栏右侧新增语言按钮（Languages 图标），支持 `English` 与 `简体中文`。
- 记住语言状态：选择结果保存在浏览器 `localStorage` 的 `komodo.language` 键中，刷新或下次访问时自动恢复；首次访问时若浏览器语言为中文，会自动使用简体中文。
- 仅新增简体中文：不包含其他语言，未命中翻译的文案自动回退为英文。
- 简体中文文档：即本文件。
- 自动构建镜像：推送到 `main` 分支或推送版本标签后，GitHub Actions 自动构建并推送镜像到 GHCR（见下文）。

翻译覆盖核心界面（导航、仪表盘、资源列表与配置、设置、计划任务、告警、更新等），并补充翻译了资源状态、操作类型、告警类型、重启策略、节点角色/可用性、标签颜色、时间粒度等枚举显示值。部分 `mogh_ui` 公共组件内置文案（如登录页、账户菜单）、后端返回的自由文本与日志内容仍会显示英文。

## 版本号规则

版本基于上游版本号追加修订序号，从 `2.4.0.1` 开始依次递增：

- 当前版本：`2.4.0.2`（记录在仓库根目录 `VERSION` 文件中）
- 下一次发布：`2.4.0.3`，以此类推
- 上游合并新版本（如 `2.4.1`）后，分支版本从 `2.4.1.1` 重新开始
- 说明：Cargo 包版本只接受三段式 SemVer，因此镜像构建时 Cargo 仍使用上游基础版本（如 `2.4.0`），完整的四段式分支版本通过 `KOMODO_FORK_VERSION` 注入，用于页面与接口显示的版本号

## 容器镜像

每次推送到 `main` 分支会自动触发 [`.github/workflows/docker-publish.yml`](./.github/workflows/docker-publish.yml)，构建并推送：

- `ghcr.io/patrickstarm/komodo-core:2.4.0.2`（同时更新 `:latest`）
- `ghcr.io/patrickstarm/komodo-periphery:2.4.0.2`（同时更新 `:latest`）

镜像架构为 `linux/amd64`。首次推送后如 GHCR 包默认是私有的，请在 GitHub 仓库的 Packages 设置中将其可见性改为 Public（或配置镜像拉取凭据）。将上游部署配置中的镜像替换为以上镜像即可使用中文界面，例如：

```yaml
services:
  komodo-core:
    image: ghcr.io/patrickstarm/komodo-core:2.4.0.2
  komodo-periphery:
    image: ghcr.io/patrickstarm/komodo-periphery:2.4.0.2
```

其余配置与使用方式请参考[上游官方文档](https://komo.do/docs/intro)。

切换语言：登录后点击顶栏右侧的语言图标，选择“简体中文”即可；刷新页面后仍会保持所选语言。

## 本地开发

```bash
# 构建 TypeScript 客户端
cd client/core/ts && npm ci && npm run build

# 构建 UI
cd ui && npm ci && npm run build

# 运行 UI 测试
cd ui && npm test
```

发布新版本时：

1. 修改根目录 `VERSION` 文件为下一个版本号（如 `2.4.0.3`）
2. 提交并按规范打标签：`git tag v2.4.0.3 && git push origin main --tags`

## 开源许可

本项目沿用上游的 **GNU General Public License v3.0 or later**（`GPL-3.0-or-later`），完整许可文本见根目录 [`LICENSE`](./LICENSE)。

- 原始项目版权归 [moghtech/komodo](https://github.com/moghtech/komodo) 及其贡献者所有。
- 本分支是对原项目的修改版本，修改内容为界面国际化（简体中文）、构建工作流与中文文档等，依据 GPL-3.0-or-later 发布。
- 本分支与上游项目官方无关，未获其背书；如继续分发，请保留 `LICENSE`、原始署名与版权声明，并注明修改内容。
