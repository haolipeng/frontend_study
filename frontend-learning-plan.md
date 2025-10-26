# 前端开发学习计划 - 从零到 Svelte 全栈开发

> **为 Golang 后端程序员定制的前端学习路线**
> 目标：10周内掌握前端基础和 Svelte 框架，能够独立开发数据展示应用

---

## 📋 目录

- [学习路线图](#学习路线图)
- [学习目标](#学习目标)
- [如何使用本学习计划](#如何使用本学习计划)
- [10周学习安排](#10周学习安排)
- [进度追踪](#进度追踪)
- [里程碑项目](#里程碑项目)
- [学习建议](#学习建议)

---

## 🗺️ 学习路线图

```
第一阶段：Web基础 (Week 1-4, 28天)
├── Week 1: HTML 基础
├── Week 2: CSS 基础与布局
├── Week 3: JavaScript 基础
└── Week 4: JavaScript 进阶 + API

第二阶段：工具链与 Svelte (Week 5-7, 21天)
├── Week 5: Node.js 与工具链
├── Week 6: Svelte 基础
└── Week 7: Svelte 进阶

第三阶段：数据展示与实战 (Week 8-10, 21天)
├── Week 8: 数据展示专项训练
├── Week 9: SvelteKit 入门
└── Week 10: 综合实战项目
```

---

## 🎯 学习目标

### 总体目标
- ✅ 掌握 HTML、CSS、JavaScript 核心知识
- ✅ 熟练使用 Svelte 框架开发单页应用
- ✅ 能够开发数据展示类应用（图表、表格、数据可视化）
- ✅ 掌握前后端分离开发模式
- ✅ 能够将 Svelte 前端与 Go 后端集成

### 阶段性目标

#### 第一阶段（Week 1-4）：Web基础
- 能够手写 HTML 页面结构
- 掌握 CSS Flexbox 布局
- 熟练使用 ES6+ JavaScript
- 能够通过 fetch API 调用后端接口

#### 第二阶段（Week 5-7）：Svelte开发
- 搭建 Vite + Svelte 开发环境
- 理解 Svelte 响应式系统
- 掌握组件化开发
- 能够使用 Store 管理状态

#### 第三阶段（Week 8-10）：数据展示与实战
- 集成图表库（Chart.js）
- 实现数据表格（排序、筛选、分页）
- 开发完整的数据可视化看板
- 连接 Go 后端 API

---

## 📖 如何使用本学习计划

### 时间安排
- **每日学习时间**：1-2小时
- **学习节奏**：每周5-6天（工作日为主，周末可休息或做项目）
- **总学习时长**：70-100小时（10周）

### 学习方式
1. **按顺序学习**：从 Week 1 开始，不要跳过基础内容
2. **每日任务**：每天完成对应的学习任务和练习
3. **动手实践**：所有知识点都要写代码验证
4. **周末项目**：每周末完成一个小项目巩固知识
5. **进度追踪**：使用下方的进度追踪表记录学习进度

### 文档结构
```
frontend-learning-plan.md         # 主文档（你正在阅读）
├── week-01-html-basics.md        # 第1周：HTML基础
├── week-02-css-basics.md         # 第2周：CSS基础
├── week-03-javascript-fundamentals.md  # 第3周：JS基础
├── week-04-javascript-advanced.md      # 第4周：JS进阶
├── week-05-nodejs-and-tools.md   # 第5周：Node.js与工具
├── week-06-svelte-basics.md      # 第6周：Svelte基础
├── week-07-svelte-advanced.md    # 第7周：Svelte进阶
├── week-08-data-display.md       # 第8周：数据展示专项
├── week-09-sveltekit-basics.md   # 第9周：SvelteKit
├── week-10-final-project.md      # 第10周：实战项目
├── resources.md                   # 学习资源汇总
├── troubleshooting.md             # 常见问题解答
└── projects-showcase.md           # 项目代码示例
```

---

## 📅 10周学习安排

### Week 1: HTML 基础
**目标**：掌握 HTML 核心标签和页面结构

**学习内容**：
- Day 1: HTML 基础概念、文档结构
- Day 2: 文本标签（h1-h6, p, span, strong, em）
- Day 3: 链接与图片（a, img）
- Day 4: 列表（ul, ol, li）
- Day 5: 表单元素（form, input, select, textarea, button）
- Day 6: 语义化标签（header, nav, main, footer, article, section）
- Day 7: 周末项目 - 个人简介页面

**详细内容**：[week-01-html-basics.md](week-01-html-basics.md)

---

### Week 2: CSS 基础与布局
**目标**：掌握 CSS 样式和 Flexbox 布局

**学习内容**：
- Day 1: CSS 基础、选择器、盒模型
- Day 2: 颜色、字体、文本样式
- Day 3: Flexbox 布局（上）
- Day 4: Flexbox 布局（下）
- Day 5: 定位（relative, absolute, fixed）
- Day 6: 响应式设计基础、媒体查询
- Day 7: 周末项目 - 响应式卡片布局

**详细内容**：[week-02-css-basics.md](week-02-css-basics.md)

---

### Week 3: JavaScript 基础
**目标**：掌握 JavaScript 核心语法和 DOM 操作

**学习内容**：
- Day 1: JS 基础、变量、数据类型
- Day 2: 函数、箭头函数、作用域
- Day 3: 对象和数组
- Day 4: 数组方法（map, filter, reduce）
- Day 5: DOM 操作、querySelector
- Day 6: 事件处理
- Day 7: 周末项目 - 简单计算器

**详细内容**：[week-03-javascript-fundamentals.md](week-03-javascript-fundamentals.md)

---

### Week 4: JavaScript 进阶
**目标**：掌握异步编程和 API 调用

**学习内容**：
- Day 1: ES6+ 特性（解构、展开运算符、模板字符串）
- Day 2: Promise 基础
- Day 3: async/await
- Day 4: fetch API 调用
- Day 5: 错误处理和 loading 状态
- Day 6: 本地存储（localStorage）
- Day 7: 周末项目 - 天气查询应用

**详细内容**：[week-04-javascript-advanced.md](week-04-javascript-advanced.md)

---

### Week 5: Node.js 与工具链
**目标**：搭建现代前端开发环境

**学习内容**：
- Day 1: Node.js 和 npm 基础
- Day 2: package.json 和依赖管理
- Day 3: Vite 构建工具
- Day 4: 浏览器开发者工具（Elements, Console）
- Day 5: 浏览器开发者工具（Network, Performance）
- Day 6: ES Modules 和模块化开发
- Day 7: 周末项目 - 使用 Vite 搭建第一个项目

**详细内容**：[week-05-nodejs-and-tools.md](week-05-nodejs-and-tools.md)

---

### Week 6: Svelte 基础
**目标**：掌握 Svelte 核心概念和组件开发

**学习内容**：
- Day 1: Svelte 简介、第一个组件
- Day 2: 响应式声明（$:）
- Day 3: Props 和组件通信
- Day 4: 事件处理和自定义事件
- Day 5: 条件渲染（{#if}）
- Day 6: 列表渲染（{#each}）
- Day 7: 周末项目 - Todo List 应用

**详细内容**：[week-06-svelte-basics.md](week-06-svelte-basics.md)

---

### Week 7: Svelte 进阶
**目标**：掌握 Svelte 高级特性

**学习内容**：
- Day 1: 生命周期（onMount, onDestroy）
- Day 2: Store 状态管理（writable, readable）
- Day 3: 双向绑定（bind:）
- Day 4: 表单处理和验证
- Day 5: 组件插槽（slot）
- Day 6: 过渡和动画基础
- Day 7: 周末项目 - 购物车应用

**详细内容**：[week-07-svelte-advanced.md](week-07-svelte-advanced.md)

---

### Week 8: 数据展示专项训练
**目标**：掌握数据展示应用的核心技能

**学习内容**：
- Day 1: 数据表格基础
- Day 2: 表格排序和筛选
- Day 3: 表格分页
- Day 4: Chart.js 图表集成（折线图、柱状图）
- Day 5: 饼图和混合图表
- Day 6: 数据格式化和转换
- Day 7: 周末项目 - 数据可视化看板 v1

**详细内容**：[week-08-data-display.md](week-08-data-display.md)

---

### Week 9: SvelteKit 入门
**目标**：使用 SvelteKit 构建多页面应用

**学习内容**：
- Day 1: SvelteKit 简介和项目搭建
- Day 2: 文件系统路由
- Day 3: 页面加载数据（load 函数）
- Day 4: API 路由
- Day 5: 表单操作（form actions）
- Day 6: 错误处理和布局
- Day 7: 周末项目 - 多页面数据应用

**详细内容**：[week-09-sveltekit-basics.md](week-09-sveltekit-basics.md)

---

### Week 10: 综合实战项目
**目标**：开发完整的数据展示应用，连接 Go 后端

**学习内容**：
- Day 1-2: 项目架构设计
- Day 3-4: 前端页面开发（列表、详情、图表）
- Day 5: API 集成和错误处理
- Day 6: 实时数据更新
- Day 7: 项目部署和总结

**详细内容**：[week-10-final-project.md](week-10-final-project.md)

---

## ✅ 进度追踪

**说明**：完成每周学习后，在对应的"状态"列更新进度，并记录完成日期。

| 周次 | 主题 | 状态 | 开始日期 | 完成日期 | 备注 |
|------|------|------|----------|----------|------|
| Week 1 | HTML 基础 | ⬜ 未开始 | - | - | 个人简介页面 |
| Week 2 | CSS 基础与布局 | ⬜ 未开始 | - | - | 响应式卡片布局 |
| Week 3 | JavaScript 基础 | ⬜ 未开始 | - | - | 简单计算器 |
| Week 4 | JavaScript 进阶 | ⬜ 未开始 | - | - | 天气查询应用 |
| Week 5 | Node.js 与工具链 | ⬜ 未开始 | - | - | Vite 项目搭建 |
| Week 6 | Svelte 基础 | ⬜ 未开始 | - | - | Todo List |
| Week 7 | Svelte 进阶 | ⬜ 未开始 | - | - | 购物车应用 |
| Week 8 | 数据展示专项 | ⬜ 未开始 | - | - | 数据看板 v1 |
| Week 9 | SvelteKit 入门 | ⬜ 未开始 | - | - | 多页面应用 |
| Week 10 | 综合实战项目 | ⬜ 未开始 | - | - | 全栈数据应用 |

**状态说明**：
- ⬜ 未开始
- 🔄 进行中
- ✅ 已完成

---

## 🎯 里程碑项目

每周的周末项目是检验学习成果的重要环节，以下是10个里程碑项目：

### 1. 个人简介页面 (Week 1)
**技能**：HTML 结构
- 包含头像、个人信息、技能列表、联系方式
- 使用语义化标签

### 2. 响应式卡片布局 (Week 2)
**技能**：CSS Flexbox 布局
- 展示多个卡片（如产品列表）
- 适配不同屏幕尺寸

### 3. 简单计算器 (Week 3)
**技能**：JavaScript 基础、DOM 操作
- 实现加减乘除功能
- 处理用户输入

### 4. 天气查询应用 (Week 4)
**技能**：API 调用、异步处理
- 调用公开天气 API
- 展示天气信息
- 处理 loading 和错误状态

### 5. Vite 项目搭建 (Week 5)
**技能**：现代工具链
- 使用 Vite 创建项目
- 理解项目结构
- 使用 npm 管理依赖

### 6. Todo List 应用 (Week 6)
**技能**：Svelte 基础
- 添加、删除、标记完成
- 数据持久化（localStorage）
- 组件化开发

### 7. 购物车应用 (Week 7)
**技能**：Svelte Store 状态管理
- 商品列表展示
- 添加到购物车
- 计算总价
- 跨组件状态共享

### 8. 数据可视化看板 v1 (Week 8)
**技能**：数据展示
- 数据表格（排序、筛选、分页）
- 图表展示（折线图、柱状图、饼图）
- 数据格式化

### 9. 多页面数据应用 (Week 9)
**技能**：SvelteKit 路由
- 多个页面（列表、详情）
- 页面间导航
- 数据加载

### 10. 全栈数据展示应用 (Week 10)
**技能**：综合实战
- 连接 Go 后端 API
- 完整的数据 CRUD
- 数据可视化
- 实时更新
- 错误处理
- 部署上线

---

## 💡 学习建议

### 给 Go 后端程序员的建议

#### 1. 利用你的优势
- **类型思维**：JavaScript 虽然是动态类型，但你可以在学完基础后立即学习 TypeScript
- **API 理解**：你已经了解 RESTful API，前端调用 API 对你来说会很容易
- **调试思维**：浏览器开发者工具类似于后端的日志和调试器
- **模块化思维**：前端组件和后端的函数/模块概念相似

#### 2. 概念类比

| 前端概念 | Go 概念 | 说明 |
|---------|--------|------|
| 组件 Props | 函数参数 | 数据从父组件传递到子组件 |
| 事件处理 | 回调函数 | 响应用户操作 |
| Promise/async-await | goroutine + channel | 异步操作处理 |
| Svelte Store | 全局变量/单例 | 全局状态管理 |
| 组件生命周期 | 资源管理（init/cleanup） | 组件创建和销毁时的操作 |
| fetch API | http.Client | 发起 HTTP 请求 |

#### 3. 学习心态
- **不要追求完美**：CSS 不需要学得很深，够用就行
- **边学边做**：每个知识点立即写代码验证
- **快速迭代**：先实现功能，再优化代码
- **善用工具**：浏览器开发者工具是你的好朋友

#### 4. 避免的坑
- **不要纠结于 CSS 细节**：使用 Flexbox 和现代 CSS 框架（如 Tailwind）可以大大简化样式开发
- **不要过早优化**：先让功能跑起来，再考虑性能
- **不要跳过基础**：HTML/CSS/JS 基础虽然枯燥，但非常重要
- **不要孤立学习**：结合你的 Go 后端项目，做全栈开发

#### 5. 推荐工具
- **代码编辑器**：VS Code + Svelte 扩展
- **浏览器**：Chrome（DevTools 最好用）
- **API 测试**：Postman 或 Thunder Client（VS Code 扩展）
- **在线实验**：Svelte REPL (https://svelte.dev/repl)
- **包管理器**：pnpm（比 npm 更快）

#### 6. 时间管理
- **工作日（周一到周五）**：每天 1-2 小时学习新知识 + 练习
- **周末**：2-4 小时完成周末项目
- **灵活调整**：如果某周内容较难，可以适当延长学习时间

#### 7. 学习资源优先级
1. **必读**：本学习计划的每周文档
2. **必看**：Svelte 官方教程（交互式，非常友好）
3. **推荐**：MDN Web Docs（遇到不懂的概念时查阅）
4. **可选**：视频教程（B站、YouTube）

---

## 📚 补充文档

- [**学习资源汇总**](resources.md) - 精选的文档、教程、视频、工具
- [**常见问题解答**](troubleshooting.md) - 环境搭建、常见错误、调试技巧
- [**项目代码示例**](projects-showcase.md) - 各周项目的完整代码和讲解

---

## 🚀 开始学习

现在，让我们从 Week 1 开始！

👉 [**点击进入 Week 1: HTML 基础**](week-01-html-basics.md)

---

## 📞 反馈与交流

在学习过程中遇到问题？
- 查看 [troubleshooting.md](troubleshooting.md) 寻找常见问题的解决方案
- 查阅 [resources.md](resources.md) 获取更多学习资源
- 善用 Google 和 Stack Overflow

---

祝你学习顺利！💪

记住：**作为一名后端程序员，你已经有很好的编程基础。前端开发只是换一种编程范式，你完全可以快速掌握！**
