# My Blog

一个基于 Next.js 的个人博客系统，支持混合内容管理，适合部署在路由器、树莓派等 ARM64 设备或普通 Linux 服务器上。

## 功能特性

**前台展示**
- 瀑布流卡片墙首页（温暖文艺风格）
- 多种内容类型：文章、链接、图片、视频（可自定义扩展）
- 按类型、标签、分类筛选内容
- 无限滚动加载
- 文章详情页 Markdown 渲染（支持内嵌视频/音频/PDF）
- 视频播放器（YouTube/Bilibili 嵌入 + 本地视频）
- 响应式设计，支持移动端

**后台管理**
- 内容管理：创建/编辑/删除，支持草稿和发布
- Markdown 编辑器：左右分栏预览，拖拽上传图片/视频/音频/文档
- 媒体库：上传（最大 1GB）、浏览、复制 URL、删除
- 内容类型管理：自定义类型，可设置为文章/视频/图片模式
- 标签和分类管理
- 站点设置：站名、描述、关于页内容
- 账号密码修改
- JWT 认证

## 技术栈

- Next.js 16 (App Router, Standalone)
- Tailwind CSS v4
- Prisma + SQLite
- JWT (jose)
- TypeScript
- Docker (ARM64)

## 快速部署（Docker）

```bash
docker run -d --name my-blog \
  -p 80:80 \
  -e DATABASE_URL=file:/app/data/blog.db \
  -e JWT_SECRET=your-random-secret-at-least-32-chars \
  -e ADMIN_USERNAME=admin \
  -e ADMIN_PASSWORD=yourpassword \
  -e COOKIE_SECURE=false \
  -e PORT=80 \
  -e HOSTNAME=0.0.0.0 \
  -v blog-data:/app/data \
  -v blog-uploads:/app/public/uploads \
  gsyds95/my-blog:latest
```

## 本地开发

```bash
# 安装依赖
npm install

# 初始化数据库
npx prisma migrate dev

# 启动开发服务器
npm run dev
```

访问 http://localhost:3000

## 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| DATABASE_URL | SQLite 数据库路径 | file:./dev.db |
| JWT_SECRET | JWT 签名密钥 | 必填 |
| ADMIN_USERNAME | 管理员用户名 | admin |
| ADMIN_PASSWORD | 管理员初始密码 | changeme |
| COOKIE_SECURE | Cookie 是否仅 HTTPS | false |
| PORT | 监听端口 | 3000 |

## 默认登录

- 地址：http://your-ip/admin/login
- 用户名：admin
- 密码：changeme
- 请登录后在「设置」中修改密码

## Docker Hub

https://hub.docker.com/r/gsyds95/my-blog

## License

MIT
