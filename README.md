# MotionSites 多客户交互式个人作品集与工作台系统

面向设计师、产品经理、创意开发与商业导演/工作室的多皮肤动态作品集定制系统。支持**可视化全量文字模块编辑**、**拖拽上传替换图片/MP4 视频/PDF 简历**、**多客户独立站点管理（`/?p=客户代号`）**，以及基于 **Cloudflare Pages + R2** 的零服务器成本部署。

## 内置 4 套可切换站点模式

1. **求职型 · 暗黑动效版（`designer-job`，默认首页 `/`）**：Three.js 倒角 3D 方块阵列与斜向光束 + 4 列紧凑实时 `.mp4` 动态瀑布流 + 8 模块融合案例复盘页。
2. **求职型 · 浅色丝绸交互版（`/?p=pm-editorial`）**：60fps 多层柔光丝绸流光画布（支持指针流光尾迹与点击水波纹）+ 3D 倾斜光学追光「核心商业战绩舱」+ 双层光学画框卡片。
3. **接单型 · 钛金影院工作室版（`/?p=director-freelance`）**：暖金变形宽银幕呼吸光场 + 可切台 3D 导演监视器（Showreel Monitor）+ 双巨幕代表作 + 3D 服务报价包联动底部胶囊询价配置舱。
4. **原站参考模式（`/?p=motionsites-raw`）**：1:1 还原 `motionsites.ai` 画廊交互、筛选与详情灯箱。

---

## 一、本地快速运行（两种方式）

### 方式 1：Windows 一键启动（压缩包内含 `dist/` 时免装 Node.js 亦可直接运行）
- 双击根目录 **`一键启动预览与工作台.bat`**：自动拉起本地服务并打开浏览器预览（页面右下角可一键切换客户样板或进入 `/admin` 管理后台）。
- 双击根目录 **`发送工作台快捷方式到桌面.bat`**：自动在当前电脑桌面生成带专属图标的「作品集工作台」快捷方式。

### 方式 2：源码开发启动（需 Node.js 18+）
```bash
npm install
npm run dev
```
- **前台预览**：`http://localhost:5173/`
- **全模块可视化编辑后台**：`http://localhost:5173/admin`
- 本地后台保存的文字与上传的图片/视频自动持久化至 `public/data/portfolios.json` 与 `public/uploads/`。

---

## 二、零服务器正式上线步骤（Cloudflare Pages + R2 + 免备案域名）

1. **创建免费 R2 存储桶**：
   登录 [Cloudflare 控制台](https://dash.cloudflare.com/) → **R2 对象存储** → 创建存储桶，命名为 `portfolio-assets`（每月 10GB 内免费且免流量费）。
2. **连接 GitHub 自动部署**：
   进入 Cloudflare **Workers 和 Pages** → **创建应用程序** → **Pages** → 连接本 GitHub 仓库：
   - 构建命令：`npm run build`
   - 构建输出目录：`dist`
3. **绑定存储桶与后台口令**：
   进入 Pages 项目的 **设置 (Settings)**：
   - **绑定 (Bindings)** → 添加 **R2 存储桶绑定**：变量名填 `PORTFOLIO_BUCKET`，选择 `portfolio-assets`；
   - **环境变量 (Variables and Secrets)** → 添加 `ADMIN_PASSWORD`，设为你自己的后台管理口令，保存后重新部署一次。
4. **绑定自定义域名**：
   在 Pages 项目的 **自定义域 (Custom domains)** 中绑定自有域名（自动签发 HTTPS，线上环境自动隐藏右下角本地演示切换器）。
   - **管理工作台**：`https://你的域名/admin`（输入 `ADMIN_PASSWORD` 即可增删客户、编辑全站任意文字模块与上传图片/视频）；
   - **交付给客户的专属链接**：`https://你的域名/?p=客户代号`。
