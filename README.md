# 行数扩容选择对话框

基于 Figma 设计生成的 Next.js 14 + TypeScript + Tailwind CSS 项目。

## 功能特性

- 📊 使用进度条展示当前行数使用情况
- 🎯 多种扩容方案选择（3万行、10万行、20万行、50万行、100万行、自定义）
- 🎨 完全基于 Figma 设计稿的 1:1 还原
- ♿ 支持键盘导航和无障碍访问
- 📱 响应式设计

## 技术栈

- **Next.js 14** - App Router
- **TypeScript** - 类型安全
- **Tailwind CSS** - 原子化 CSS
- **React 18** - 组件化开发

## 项目结构

```
expansion-modal/
├── app/
│   ├── layout.tsx          # 根布局组件
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── components/
│   ├── ExpansionModal.tsx  # 扩容选择对话框主组件
│   ├── ProgressBar.tsx    # 进度条组件
│   ├── PlanCard.tsx       # 方案卡片组件
│   └── CloseButton.tsx    # 关闭按钮组件
├── tailwind.config.js     # Tailwind 配置（包含设计tokens）
├── package.json
├── tsconfig.json
└── next.config.js
```

## 设计 Tokens

所有颜色、字体、间距等设计变量都已提取到 `tailwind.config.js` 中：

### 颜色变量
- `text-title`: #1F2329
- `text-caption`: #646A73
- `text-placeholder`: #8F959E
- `warning-350`: #FF811A
- `primary-fill-default`: #1456F0
- 更多颜色请查看 tailwind.config.js

### 字体配置
- `font-pingfang`: PingFang SC
- `font-roboto`: Roboto

### 字号配置
- `text-title-2`: 20px/30px
- `text-title-3`: 18px/28px
- `text-body-2`: 12px/20px

## 使用方法

1. 安装依赖：
   ```bash
   npm install
   ```

2. 启动开发服务器：
   ```bash
   npm run dev
   ```

3. 打开浏览器访问 http://localhost:3000

## 组件说明

### ExpansionModal
主要的对话框组件，包含以下功能：
- 显示当前使用情况
- 展示扩容方案选择
- 处理方案选择逻辑

### ProgressBar
显示当前行数使用进度：
- 已使用行数
- 剩余行数
- 使用百分比

### PlanCard
扩容方案卡片：
- 支持普通方案和自定义方案
- 选中状态样式
- 点击交互

### CloseButton
对话框关闭按钮：
- SVG 图标
- 悬停效果
- 键盘访问支持

## TODO

- [ ] 替换占位图标为实际的问号图标
- [ ] 添加更多交互动画
- [ ] 实现自定义扩容数量输入功能
- [ ] 添加移动端优化
- [ ] 集成真实的 API 接口

## 开发说明

项目严格按照 Figma 设计稿实现，所有尺寸、颜色、字体都与设计保持一致。如需修改样式，请优先修改 `tailwind.config.js` 中的设计 tokens。