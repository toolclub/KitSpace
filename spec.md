# FakeChatGen 技术文档

## 1. 项目概述

**项目名称**：FakeChatGen  

**项目类型**：本地假聊天截图生成器（完全前端 Web 工具）  

**目标用户**：想要快速生成 WhatsApp / Discord / iMessage 风格聊天截图的用户，包括搞笑、职场或情景剧对话场景。  

**核心功能**：  

- 用户在网页上输入：
  - 人物名字
  - 消息内容
  - 消息时间（可选）
  - 聊天主题（搞笑、职场、情景剧）
- 自动生成聊天截图：
  - 支持风格：WhatsApp / Discord / iMessage
  - 消息气泡显示
  - 显示头像
  - 显示消息时间
- 可下载 PNG / JPEG 图片  

**特点**：

- 完全前端，无需 API
- 高互动性，易分享
- 可扩展性强：支持多风格、随机头像、对话模板

---

## 2. 技术栈

| 模块 | 技术                                    |
|------|---------------------------------------|
| 前端框架 | VUE3 + TypeScript                     |
| 样式 | TailwindCSS 或 CSS Modules             |
| 渲染 | Canvas API 或 HTML + CSS + html2canvas |
| 打包工具 | Vite 或 Webpack                        |
| 图片导出 | canvas.toDataURL 或 html2canvas        |
| 状态管理 | vue3 pinia 或 Zustand（可选）              |
| 随机头像生成 | 本地 emoji / SVG / 随机颜色圆形头像             |
| 时间处理 | Day.js 或 native JS Date               |
| 其他 | HTML5、ES6+                            |

---

## 3. 关键技术框架与实现思路

1. **输入模块**
   - HTML/vue3 表单：
     - 输入角色名、消息内容
     - 选择时间（可选）
     - 选择主题（搞笑 / 职场 / 情景剧）
   - 表单验证：必填项验证、消息长度限制

2. **对话渲染模块**
   - Canvas API：
     - 左右气泡显示不同角色
     - 气泡颜色和形状根据主题风格变化
     - 圆形头像显示在气泡旁
     - 时间戳显示在气泡下方
   - HTML + CSS 可选方案：
     - 使用 div + flex 布局模拟气泡
     - 使用 `html2canvas` 导出 PNG

3. **对话模板生成模块**
   - 支持随机模板消息：
     - 搞笑模板：办公室八卦、段子
     - 职场模板：请假、加班、老板吐槽
     - 情景剧模板：电视剧对白、动漫梗
   - 自动填充消息生成完整对话
   - 用户可选择只生成自己输入的消息或整段模板对话

4. **导出模块**
   - 使用 Canvas 或 html2canvas 导出 PNG / JPEG
   - 可自定义分辨率（手机屏幕比例，例如 1080x1920）
   - 提供下载按钮：
     ```ts
     const link = document.createElement('a');
     link.download = 'chat.png';
     link.href = canvas.toDataURL("image/png");
     link.click();
     ```

5. **可扩展功能**
   - 多风格支持：WhatsApp / Discord / iMessage / Slack
   - 随机头像生成（Emoji / SVG / 圆形随机颜色）
   - 自动排版优化（长消息自动换行，多消息自动滚动）
   - 移动端适配（Canvas 尺寸自适应）
   - 分享功能（生成可直接分享的 PNG / 社交链接）

---

## 4. Spec 文档 (`spec.md`)

### 4.1 Overview

**项目目标**：  
提供一个完全前端、可自定义风格的聊天截图生成工具，支持用户输入消息并生成 PNG / JPEG 图片。

**用户场景**：  
- 搞笑段子截图
- 职场吐槽聊天
- 情景剧 / 角色对话展示

### 4.2 模块说明

| 模块 | 功能 | 技术 |
|------|------|------|
| 输入模块 | 收集角色名、消息内容、时间、主题 | vue3 + TypeScript |
| 对话渲染模块 | Canvas / HTML+CSS 渲染气泡、头像、时间 | Canvas API / html2canvas |
| 对话模板生成模块 | 提供随机消息模板 / 自动填充对话 | TypeScript functions |
| 导出模块 | 生成 PNG / JPEG 并下载 | Canvas.toDataURL / html2canvas |

### 4.3 数据结构

```ts
interface Message {
  sender: string;
  content: string;
  time?: string;
  avatarUrl?: string;
}

interface Chat {
  theme: 'funny' | 'office' | 'drama';
  messages: Message[];
  style: 'whatsapp' | 'discord' | 'imessage';
}
4.4 UI / Canvas Spec

每条消息：

左右布局（对方/自己）

气泡颜色：左灰右绿色（WhatsApp）/ 左灰右蓝（iMessage）/ Discord 风格

气泡圆角、字体、间距

时间显示在气泡下方

圆形头像显示在气泡旁边

支持自动换行和滚动

4.5 导出 Spec

Canvas 大小：默认 1080x1920，可自适应屏幕比例

输出格式：PNG / JPEG

下载按钮生成文件链接

4.6 可扩展性 Spec

增加更多风格：Slack、Telegram 等

支持 Emoji 表情消息

模板扩展：用户自定义模板消息

移动端优化：Canvas 尺寸自适应、触控支持