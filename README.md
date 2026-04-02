# Tauri React Multiplatform TTS Demo

## 简介

使用 Tauri + React + TypeScript 构建的文字转语音（TTS）应用。使用浏览器原生的 Web Speech API，一套代码打包到 Windows、macOS、Linux、iOS、Android 和 Web。

## 支持平台

- Windows
- macOS
- Linux
- iOS
- Android
- Web

## 技术栈

- **前端**：React 19 + TypeScript + Vite + Ant Design
- **TTS 技术**：Web Speech API（浏览器原生）
- **打包框架**：Tauri 2.x (Rust)
- **包管理器**：pnpm

## 快速开始

### 安装依赖

```bash
cd tauri-react-multiplatform-tts-demo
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
import { Button, Card, Typography, Input, Select, Space, message } from 'antd'
import { SoundOutlined, StopOutlined } from '@ant-design/icons'

function App() {
  const [text, setText] = useState('你好，这是一段测试文字。')
  const [isSpeaking, setIsSpeaking] = useState(false)

  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.onend = () => setIsSpeaking(false)
    setIsSpeaking(true)
    speechSynthesis.speak(utterance)
  }

  const stop = () => {
    speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  return (
    <Card style={{ width: 500 }}>
      <Title level={2}>文字转语音 (TTS)</Title>
      <TextArea value={text} onChange={e => setText(e.target.value)} rows={4} />
      <Space>
        <Button type="primary" icon={<SoundOutlined />} onClick={speak}>朗读</Button>
        <Button icon={<StopOutlined />} onClick={stop}>停止</Button>
      </Space>
    </Card>
  )
}
```

## 完整讲解（中文）

### Web Speech API

Web Speech API 是浏览器原生的语音合成接口，无需安装任何依赖：

- `SpeechSynthesisUtterance` - 语音合成对象
- `speechSynthesis.speak()` - 开始朗读
- `speechSynthesis.cancel()` - 停止朗读
- `speechSynthesis.getVoices()` - 获取可用语音列表

### 跨平台 TTS 原理

| 平台 | TTS 实现 |
|------|----------|
| Windows | 使用系统 SAPI |
| macOS | 使用 VoiceOver 语音 |
| Linux | 使用 espeak/speech-dispatcher |
| iOS | 使用 AVSpeechSynthesizer |
| Android | 使用系统 TTS |
| Web | 浏览器原生 Web Speech API |

### 语音选择

不同平台可用的语音不同，应用会自动列出系统所有可用语音供选择。语音的 `lang` 属性表示语言代码（如 `zh-CN`、`en-US`）。

### 语速控制

`SpeechSynthesisUtterance.rate` 属性控制语速：
- 0.5 = 半速（慢）
- 1 = 正常速度
- 2 = 双倍速度（快）

### 为什么用 Web Speech API

- **无需后端**：纯前端实现，不依赖服务器
- **原生性能**：直接调用系统 TTS 引擎
- **跨平台一致**：各平台浏览器都支持
- **零额外依赖**：浏览器内置 API