# GitHub Pages 公共入口

这个目录是可公开发布的最小入口，不是业务系统副本。

它只做一件事：把固定的 GitHub Pages 地址跳转到 Mac 上当前启用的 Tailscale Funnel HTTPS 地址。这里不得放产品、报告、任务状态、人员信息、本机路径、日志、Cookie、密码或任何密钥。

## 发布前配置

1. 打开 `config.js`。
2. 把 `portalUrl` 替换为真实 Funnel 地址，例如 `https://your-mac.your-tailnet.ts.net/`。
3. 只允许 `https://` 地址；默认只接受 `.ts.net` 域名。
4. `autoRedirectSeconds` 是自动跳转等待时间，设为 `0` 可关闭自动跳转。

Funnel 地址是公开入口信息，不是密钥。认证必须由 Funnel 后面的系统服务完成，不能把 token 或密码写进 `config.js`。

## 独立发布原则

- 只将本目录内容复制到一个单独的 GitHub Pages 仓库。
- 不要在 xuanpin 项目根目录执行 `git init` 或 `git add .`。
- 不要把业务数据、内部工具、规划文档、报告、日志或本机运行文件带入 Pages 仓库。
- 页面不通过 iframe 嵌入系统，避免登录态、浏览器安全策略和跨域问题；它使用同页 HTTPS 跳转。

## 本地预览

未填写真实 Funnel 地址时，页面会显示“入口尚未配置”，不会跳转。配置完成后，可在独立静态服务器或 GitHub Pages 上验证。

在网址末尾加 `?stay=1` 可以临时停留在入口页，不自动跳转。

## 文件说明

- `index.html`：无业务数据的入口页面。
- `styles.css`：页面样式，不依赖外部字体或资源。
- `app.js`：校验 Funnel URL、倒计时和跳转逻辑。
- `config.js`：实际公开入口配置，不得存放密钥。
- `config.example.js`：配置模板。
- `.nojekyll`：让 GitHub Pages 原样发布静态文件。
