# YouTube Dislike Viewer

一个简洁易用的 YouTube 视频踩数查看工具，帮助你了解视频的真实反馈。

## 功能特性

- 🔍 **快速查询** - 支持输入 YouTube 视频链接或视频 ID
- 📊 **详细统计** - 显示赞数、踩数、观看次数和评分
- 📈 **可视化比例** - 直观展示赞踩比例
- 📝 **历史记录** - 自动保存最近 10 条查询记录
- 🎨 **现代设计** - 响应式设计，支持深色模式
- ⚡ **快速加载** - 使用 Next.js 14+ 和 Turbopack

## 技术栈

- **框架**: Next.js 14+ (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **数据源**: [Return YouTube Dislike API](https://returnyoutubedislikeapi.com/)

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 使用说明

1. 在首页输入框中粘贴 YouTube 视频链接或视频 ID
2. 点击"查询踩数"按钮
3. 查看视频的详细统计数据和赞踩比例
4. 历史记录会自动保存在浏览器本地存储中

### 支持的输入格式

- 完整链接: `https://www.youtube.com/watch?v=VIDEO_ID`
- 短链接: `https://youtu.be/VIDEO_ID`
- 嵌入链接: `https://www.youtube.com/embed/VIDEO_ID`
- 视频 ID: `VIDEO_ID` (11个字符)

## 项目结构

```
youtube_dislike_viewer/
├── app/                      # Next.js App Router
│   ├── api/                  # API 路由
│   │   └── dislike/          # 踩数查询 API
│   ├── result/               # 结果页面
│   │   └── [videoId]/        # 动态路由
│   ├── layout.tsx            # 根布局
│   ├── page.tsx              # 首页
│   └── globals.css           # 全局样式
├── components/               # React 组件
│   ├── SearchForm.tsx        # 搜索表单
│   ├── VideoStats.tsx        # 视频统计
│   ├── RatioBar.tsx          # 比例条
│   └── HistoryList.tsx       # 历史记录
├── lib/                      # 工具函数
│   ├── youtube.ts            # YouTube 相关工具
│   ├── api.ts                # API 调用
│   └── storage.ts            # 本地存储
├── types/                    # TypeScript 类型定义
│   └── index.ts
└── public/                   # 静态资源
```

## API 说明

### GET /api/dislike

查询视频的踩数数据。

**参数:**
- `videoId` (string, required) - YouTube 视频 ID

**响应:**
```json
{
  "id": "VIDEO_ID",
  "likes": 12345,
  "dislikes": 678,
  "rating": 4.8,
  "viewCount": 100000
}
```

**缓存策略:**
- 公共缓存: 5 分钟
- 过期后重新验证: 10 分钟

## 数据来源

本项目使用 [Return YouTube Dislike](https://www.returnyoutubedislike.com/) 项目提供的 API。该项目通过浏览器扩展收集用户的踩数数据，并结合 YouTube 官方 API 的历史数据进行估算。

## 开发计划

- [x] 第一阶段：项目初始化和基础设施
- [x] 第二阶段：核心组件开发
- [x] 第三阶段：页面开发
- [ ] 第四阶段：样式和用户体验优化
- [ ] 第五阶段：性能优化和测试
- [ ] 第六阶段：部署和上线
- [ ] 第七阶段：扩展功能（可选）

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 致谢

- [Return YouTube Dislike](https://www.returnyoutubedislike.com/) - 提供踩数数据 API
- [Next.js](https://nextjs.org/) - React 框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
