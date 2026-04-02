# Tauri React Multiplatform Counter Demo

## 简介

使用 Tauri + React + TypeScript 构建的跨平台计数器应用。一套代码打包到 Windows、macOS、Linux、iOS、Android 和 Web。

## 支持平台

- Windows
- macOS
- Linux
- iOS
- Android
- Web

## 技术栈

- **前端**：React 19 + TypeScript + Vite + Ant Design
- **打包框架**：Tauri 2.x (Rust)
- **包管理器**：pnpm

## 快速开始

### 安装依赖

```bash
cd tauri-react-multiplatform-counter-demo
pnpm install
```

### 开发模式

```bash
# 桌面开发
pnpm tauri dev

# Web 开发
pnpm dev
```

### 构建发布版

```bash
# 构建当前平台
pnpm tauri build

# 构建 macOS (Intel)
pnpm build:macos

# 构建 macOS (Apple Silicon)
pnpm build:macos:arm

# 构建 Windows
pnpm build:windows

# 构建 Linux
pnpm build:linux

# 构建 iOS
pnpm build:ios

# 构建 Android
pnpm build:android

# 构建 Web
pnpm build:web

# 构建所有桌面平台
pnpm build:all
```

### 产物位置

- 桌面应用：`src-tauri/target/release/bundle/` 下
- Web 应用：`dist/` 目录

## 代码结构

```
├── src/                      # React 前端代码
│   ├── App.tsx              # 主应用组件
│   └── main.tsx             # 入口文件
├── src-tauri/               # Tauri Rust 后端
│   ├── src/
│   │   ├── lib.rs           # 库入口
│   │   └── main.rs          # 主入口
│   ├── Cargo.toml           # Rust 依赖
│   └── tauri.conf.json      # Tauri 配置
├── package.json             # Node 依赖
└── vite.config.ts           # Vite 配置
```

## 代码示例

```tsx
// src/App.tsx
import { useState } from 'react'
import { Button, Card, Typography, Space } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Card style={{ width: 400, textAlign: 'center' }}>
      <Title level={2}>Tauri React Counter</Title>
      <div style={{ fontSize: '72px', fontWeight: 'bold', color: '#1890ff' }}>
        {count}
      </div>
      <Button type="primary" icon={<PlusOutlined />} onClick={() => setCount(count + 1)}>
        Add
      </Button>
    </Card>
  )
}
```

## 完整讲解（中文）

### Tauri 是什么

Tauri 是一个轻量级的跨平台应用打包框架，使用 Rust 编写后端，前端可以用任意 Web 技术（React、Vue、Svelte 等）。

### Tauri vs Electron

| 特性 | Tauri | Electron |
|------|-------|----------|
| 体积 | 约 10MB | 约 150MB |
| 内存 | 低 | 高 |
| 语言 | Rust + Web | Node.js + Chromium |
| 安全 | 默认沙箱 | 需手动配置 |
| 生态 | 较小 | 成熟 |

### Tauri 工作原理

1. 前端代码（React）通过 Vite 开发服务器运行
2. Tauri 提供 WebView 作为应用窗口
3. 前端通过 `@tauri-apps/api` 调用 Rust 后端功能
4. 打包时将前端构建产物嵌入 Rust 二进制

### 为什么选 Tauri

- 体积小：最终应用只有约 10MB（Electron 约 150MB）
- 性能好：使用系统原生 WebView
- 安全性高：默认启用 CSP，支持沙箱
- 开发者体验好：配置简单，支持热更新