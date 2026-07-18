# XING-WANG 部署说明

这是一个 React + Vite 静态作品集网站。部署平台需要使用以下构建参数：

- 安装命令：`npm ci`
- 构建命令：`npm run build`
- 发布目录：`dist`
- 推荐 Node.js：20 或 22

## 腾讯 CloudBase（推荐）

### 控制台部署

1. 将整个 `XING-WANG` 文件夹压缩成 ZIP。
2. 在 CloudBase 控制台进入“静态网站托管”，选择“新建部署”。
3. 上传 ZIP，并填写上面的安装命令、构建命令和发布目录。
4. 点击部署即可。

### 命令行部署

先将 `cloudbaserc.json` 中的 `{{envId}}` 替换为你的 CloudBase 环境 ID，然后执行：

```bash
npm ci
npm run build
npm install -g @cloudbase/cli
tcb login
tcb hosting deploy dist -e 你的环境ID
```

网站采用 Hash 路由，不需要额外配置 SPA 重写规则。

## Vercel

项目已经包含 `vercel.json`。将文件夹上传到 GitHub 并在 Vercel 导入，或在项目目录执行：

```bash
npm ci
npm install -g vercel
vercel --prod
```

## Cloudflare Pages

项目已经包含 `wrangler.toml`。控制台部署时设置：

- Build command：`npm run build`
- Build output directory：`dist`

也可以通过命令行发布：

```bash
npm ci
npm run build
npx wrangler pages deploy dist --project-name xing-wang
```
