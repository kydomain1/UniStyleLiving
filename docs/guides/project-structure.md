# 🏗️ UniStyleLiving 项目结构指南

## 📁 项目根目录

```
UniStyleLiving/
├── 📱 app/                 # Next.js 应用目录
├── 🔧 components/          # React 组件
├── 📊 data/               # 数据文件
├── 📚 docs/               # 文档和报告
├── 🌐 html-version/       # 纯HTML版本
├── 📦 node_modules/       # 依赖包
├── 🎯 types/              # TypeScript 类型定义
└── ⚙️  配置文件
```

## 🎯 核心目录说明

### 📱 app/ - Next.js 应用
- `page.tsx` - 主页组件
- `layout.tsx` - 布局组件
- `globals.css` - 全局样式
- 各子页面目录 (about/, blog/, contact/ 等)

### 🔧 components/ - React 组件
- `Header.tsx` - 网站头部组件
- `Footer.tsx` - 网站底部组件
- 其他可复用组件

### 📊 data/ - 数据文件
- `blog-posts.ts` - 博客文章数据
- 其他数据文件

### 🌐 html-version/ - 纯HTML版本
- `index.html` - 首页
- `*.html` - 各页面文件
- `styles.css` - 样式文件
- `script.js` - JavaScript 文件
- `*-fallback.svg` - 备用图片文件

### 📚 docs/ - 文档系统
- `image-fixes/` - 图片修复报告
- `feature-fixes/` - 功能修复报告
- `reports/` - 各类项目报告
- `guides/` - 使用指南
- `archive/` - 归档文件

## 🚀 开发流程

### 1. 本地开发
```bash
npm run dev        # 启动Next.js开发服务器
```

### 2. HTML版本测试
```bash
cd html-version
python -m http.server 8000  # 启动静态服务器
```

### 3. 构建部署
```bash
npm run build      # 构建生产版本
npm start          # 启动生产服务器
```

## 📝 文件管理规范

### 新增修复报告
- 图片相关：放入 `docs/image-fixes/`
- 功能相关：放入 `docs/feature-fixes/`
- 状态报告：放入 `docs/reports/`

### 临时文件
- 开发过程中的临时文件应及时清理
- 过期报告移入 `docs/archive/`

### 版本同步
- React版本和HTML版本需要保持功能一致
- 修改时同时更新两个版本

## 🔧 常用命令

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建项目
npm run build

# 启动HTML版本
cd html-version && python -m http.server 8000

# 类型检查
npm run type-check

# 代码格式化
npm run lint
```
