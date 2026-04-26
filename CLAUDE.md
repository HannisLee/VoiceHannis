# VoiceHannis

语音输入法桌面软件，基于 Tauri 构建。

## 技术栈

- **前端**: React + TypeScript + Vite
- **后端**: Rust (Tauri v2)
- **UI**: 纯 CSS 暗色主题，无第三方 UI 库

## 环境要求

- Rust 安装在 `D:/Code` 目录（非默认路径）
  - `RUSTUP_HOME=D:\Code\rustup`
  - `CARGO_HOME=D:\Code\cargo`
  - 需通过 `dev.bat` 启动开发服务器（处理 PATH 问题）
- Node.js v24+

## 项目结构

```
src/                    # React 前端
  App.tsx               # 主布局
  App.css               # 暗色主题样式
  components/
    Sidebar.tsx         # 左侧导航（主页/记忆/技能/模型/设置/用户中心）
    Toolbar.tsx         # 顶部工具栏（快捷键/语音输入/语音助手 + 统计）
    TabBar.tsx          # 标签过滤（全部/语音输入/语音助手）
    MessageList.tsx     # 消息列表
src-tauri/              # Rust 后端
  src/main.rs           # Tauri 入口
  tauri.conf.json       # Tauri 配置
```

## 核心功能

- 语音输入：短按触发，将语音转文字
- 语音助手：AI 对话辅助
- 快捷键触发：左 Ctrl + 左 Win
- 消息历史记录管理

## 开发命令

- `dev.bat` — 启动开发服务器（tauri dev）
- `npm run build` — 构建前端
- `npm run tauri build` — 构建生产版本（需先设置 Rust 环境变量）

## GitHub 仓库

https://github.com/HannisLee/VoiceHannis
