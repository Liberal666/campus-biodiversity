# 🌿 校园生态图鉴 - Campus Biodiversity

一个精美的校园动植物信息管理平台，为校园内的植物和动物建立数字化档案库，方便师生了解校园生态。

![首页预览](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?style=flat-square&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-6-purple?style=flat-square&logo=vite)

## ✨ 功能特性

### 基础功能
- 🏠 **首页展示** - 精美的 Hero 区域 + 数据统计 + 精选物种 Bento 布局
- 🌱 **植物图鉴** - 分类浏览、搜索筛选、状态标签
- 🐦 **动物图鉴** - 完整的动物信息展示
- 📄 **物种详情** - 大图展示、特征标签、图片画廊、详细信息侧边栏

### 管理功能
- 🔐 **管理员登录** - 预置账号 `admin / admin123`
- ✏️ **物种管理** - 增、删、改、查完整 CRUD
- 📋 **投稿审核** - 审核用户提交的发现线索

### 用户功能
- 👤 **用户注册** - 普通用户可注册账号
- 📝 **物种投稿** - 提交发现线索，支持本地图片上传
- 🖼️ **图片上传** - 支持本地文件上传和 URL 链接
- 🤖 **AI 识别** - 模拟图像识别功能（可扩展接入真实 API）

## 🚀 快速开始

### 环境要求
- Node.js >= 18
- npm >= 9

### 安装运行

```bash
# 克隆项目
git clone https://github.com/你的用户名/campus-biodiversity.git
cd campus-biodiversity

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:5173 即可查看项目

### 构建生产版本

```bash
npm run build
npm run preview
```

## 📁 项目结构

```
campus-biodiversity/
├── index.html              # 入口 HTML
├── package.json           # 项目配置
├── vite.config.ts         # Vite 配置
├── tailwind.config.js     # Tailwind CSS 配置
├── tsconfig.json          # TypeScript 配置
└── src/
    ├── main.tsx           # 应用入口
    ├── App.tsx            # 路由配置
    ├── index.css          # 全局样式
    ├── types/
    │   └── index.ts       # TypeScript 类型定义
    ├── data/
    │   └── seed.ts        # 种子数据（12种动植物）
    ├── context/
    │   ├── AuthContext.tsx # 用户认证上下文
    │   └── DataContext.tsx # 数据管理上下文
    ├── components/
    │   ├── Navbar.tsx     # 导航栏
    │   ├── Footer.tsx     # 页脚
    │   ├── Modal.tsx      # 模态框
    │   ├── SpeciesCard.tsx # 物种卡片
    │   └── ImageGallery.tsx # 图片画廊
    └── pages/
        ├── Home.tsx       # 首页
        ├── ListPage.tsx   # 列表页（植物/动物）
        ├── Detail.tsx     # 详情页
        ├── Login.tsx      # 登录页
        ├── Admin.tsx      # 管理后台
        └── Submit.tsx     # 投稿页
```

## 🎨 技术栈

| 技术 | 说明 |
|------|------|
| **React 18** | 用户界面构建 |
| **TypeScript** | 类型安全 |
| **Vite 6** | 构建工具 |
| **Tailwind CSS 3** | 样式框架 |
| **React Router 6** | 路由管理 |
| **Lucide React** | 图标库 |
| **localStorage** | 数据持久化 |

## 📊 种子数据

预置了 6 种植物和 6 种动物的完整数据：

### 🌱 植物
| 名称 | 拉丁学名 | 分类 | 状态 |
|------|----------|------|------|
| 银杏 | Ginkgo biloba | 乔木 | 常见 |
| 樱花 | Prunus serrulata | 乔木 | 常见 |
| 荷花 | Nelumbo nucifera | 水生植物 | 常见 |
| 桂花 | Osmanthus fragrans | 灌木 | 常见 |
| 水杉 | Metasequoia glyptostroboides | 乔木 | 保护 |
| 紫藤 | Wisteria sinensis | 藤本植物 | 常见 |

### 🐦 动物
| 名称 | 拉丁学名 | 分类 | 状态 |
|------|----------|------|------|
| 白鹭 | Egretta garzetta | 鸟类 | 常见 |
| 松鼠 | Sciurus vulgaris | 哺乳动物 | 常见 |
| 鸳鸯 | Aix galericulata | 鸟类 | 保护 |
| 翠鸟 | Alcedo atthis | 鸟类 | 稀有 |
| 刺猬 | Erinaceus europaeus | 哺乳动物 | 稀有 |
| 锦鲤 | Cyprinus rubrofuscus | 鱼类 | 常见 |

## 🔑 默认账号

| 角色 | 用户名 | 密码 |
|------|--------|------|
| 管理员 | admin | admin123 |

## 📸 项目截图

### 首页
- Hero 区域展示森林背景和平台介绍
- 数据统计卡片展示平台规模
- 精选物种采用 Hero + Grid 布局

### 物种列表
- 支持搜索、分类筛选、状态筛选
- 卡片式展示，悬停动效

### 物种详情
- 大图展示 + 特征标签
- 图片画廊支持全屏浏览
- 侧边栏显示详细信息

### 管理后台
- 物种管理完整 CRUD
- 投稿审核功能

## 📝 开发说明

### 添加新物种
1. 登录管理员账号
2. 进入管理后台
3. 点击"添加物种"
4. 填写信息并上传图片
5. 保存即可

### 用户投稿流程
1. 注册并登录
2. 进入投稿页面
3. 填写物种信息
4. 上传图片（本地或 URL）
5. 提交等待审核

### 扩展 AI 识别
当前为模拟识别，可接入真实 API：
```typescript
// src/pages/Submit.tsx
const handleImageRecognition = async () => {
  // 调用真实的图像识别 API
  const result = await callVisionAPI(imageUrl);
  setRecognitionResult(result);
};
```

## 📄 许可证

MIT License

## 🙏 致谢

- [Unsplash](https://unsplash.com) - 提供部分图片
- [Pexels](https://pexels.com) - 提供部分图片
- [Pixabay](https://pixabay.com) - 提供部分图片
- [Lucide](https://lucide.dev) - 图标库
- [Tailwind CSS](https://tailwindcss.com) - CSS 框架

---

Made with ❤️ for Campus Biodiversity
