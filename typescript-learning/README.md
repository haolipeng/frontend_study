# TypeScript 10天学习计划

> 专为 TypeScript 初学者设计，助你在 [ebpf-based-microsegment](https://github.com/haolipeng/ebpf-based-microsegment) 项目中熟练使用 TypeScript

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

## 📖 关于本课程

这是一个**系统化的 TypeScript 学习计划**，通过 10 天的学习，你将掌握：
- ✅ TypeScript 核心语法和类型系统
- ✅ 在实际项目中应用 TypeScript
- ✅ Svelte/React 框架中的 TypeScript 集成
- ✅ 编写类型安全、可维护的代码

**预计学习时长**: 30小时（每天2-4小时）
**适合人群**: JavaScript 开发者、TypeScript 初学者

## 🚀 快速开始

```bash
# 1. 克隆或进入项目目录
cd typescript-learning

# 2. 安装依赖（可选）
npm install

# 3. 开始第1天学习
cd day-01-basic-types
cat README.md

# 4. 编译运行练习
tsc exercises.ts
node exercises.js
```

📚 **详细指南**: 查看 [QUICK_START.md](./QUICK_START.md)

## 📅 课程大纲

| 天数 | 主题 | 学习时长 | 核心内容 |
|------|------|----------|----------|
| **第1天** | [基础类型](./day-01-basic-types/README.md) | 2-3h | 类型系统、基本类型、枚举 |
| **第2天** | [函数与接口](./day-02-functions-interfaces/README.md) | 2-3h | 函数类型、接口定义、继承 |
| **第3天** | [类与泛型](./day-03-classes-generics/README.md) | 3-4h | 类、访问修饰符、泛型 |
| **第4天** | [高级类型](./day-04-advanced-types/README.md) | 3-4h | 联合/交叉类型、类型守卫 |
| **第5天** | [工具类型](./day-05-utility-types/README.md) | 2-3h | 内置工具类型、自定义类型 |
| **第6天** | [模块系统](./day-06-modules-namespaces/README.md) | 2-3h | ES6模块、配置、声明文件 |
| **第7天** | [框架集成](./day-07-framework-integration/README.md) | 3-4h | Svelte、React 中的 TS |
| **第8天** | [项目实战](./day-08-project-practice/README.md) | 4-5h | 实际项目类型设计 |
| **第9天** | [最佳实践](./day-09-best-practices/README.md) | 2-3h | 代码规范、性能优化 |
| **第10天** | [综合复习](./day-10-review/README.md) | 3-4h | 知识回顾、项目应用 |

📋 **完整课程介绍**: 查看 [SUMMARY.md](./SUMMARY.md)

## 📂 项目结构

```
typescript-learning/
├── day-01-basic-types/          # 第1天：基础类型
│   ├── README.md                # 学习文档
│   ├── exercises.ts             # 练习题
│   └── tsconfig.json            # TS配置
├── day-02-functions-interfaces/ # 第2天：函数与接口
├── day-03-classes-generics/     # 第3天：类与泛型
├── day-04-advanced-types/       # 第4天：高级类型
├── day-05-utility-types/        # 第5天：工具类型
├── day-06-modules-namespaces/   # 第6天：模块系统
├── day-07-framework-integration/# 第7天：框架集成
├── day-08-project-practice/     # 第8天：项目实战
├── day-09-best-practices/       # 第9天：最佳实践
├── day-10-review/               # 第10天：综合复习
├── tsconfig.json                # 项目总配置
├── package.json                 # 依赖管理
├── README.md                    # 本文件
├── SUMMARY.md                   # 课程总结
├── QUICK_START.md               # 快速开始
└── PROGRESS.md                  # 进度追踪
```

## 🎯 学习路线

```mermaid
graph LR
    A[第1-3天<br/>基础语法] --> B[第4-5天<br/>类型系统]
    B --> C[第6-7天<br/>框架集成]
    C --> D[第8-10天<br/>项目实战]
```

### 阶段一：基础入门（第1-3天）
掌握 TypeScript 基本语法、类型系统和面向对象编程

### 阶段二：进阶提升（第4-5天）
学习高级类型、工具类型和类型编程技巧

### 阶段三：框架应用（第6-7天）
在 Svelte 和 React 框架中使用 TypeScript

### 阶段四：实战巩固（第8-10天）
应用到实际项目，掌握最佳实践

## 💻 学习方式

### 每天学习流程

1. **📖 阅读文档**（30-45分钟）
   ```bash
   cd day-XX-topic
   cat README.md
   ```

2. **✍️ 完成练习**（60-90分钟）
   ```bash
   vim exercises.ts
   tsc exercises.ts
   node exercises.js
   ```

3. **🎯 完成作业**（30-60分钟）
   每天的作业在 README 末尾

4. **📝 记录笔记**（10-15分钟）
   在 [PROGRESS.md](./PROGRESS.md) 中记录学习心得

## 🛠️ 工具推荐

### 必备工具
- **Node.js** (v18+)
- **TypeScript** (v5.3+)
- **VS Code** (推荐)

### VS Code 扩展
- TypeScript and JavaScript Language Features（内置）
- ESLint
- Prettier
- Error Lens

### 在线工具
- [TypeScript Playground](https://www.typescriptlang.org/play) - 在线实验
- [Type Challenges](https://github.com/type-challenges/type-challenges) - 类型挑战

## 📚 学习资源

### 官方资源
- [TypeScript 官方文档](https://www.typescriptlang.org/docs/)
- [TypeScript GitHub](https://github.com/microsoft/TypeScript)

### 推荐书籍/教程
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)
- [Effective TypeScript](https://effectivetypescript.com/)

### 社区资源
- [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped) - 类型定义库
- [Exercism TypeScript Track](https://exercism.org/tracks/typescript) - 练习题

## 📊 进度追踪

使用 [PROGRESS.md](./PROGRESS.md) 跟踪你的学习进度：

- ⬜ 未开始
- 🔄 进行中
- ✅ 已完成

每天标记状态、记录心得、自我评估

## 🎓 学习目标

完成本课程后，你将能够：

### 基础能力
- ✅ 掌握 TypeScript 类型系统
- ✅ 编写类型安全的代码
- ✅ 使用泛型提高代码复用
- ✅ 运用高级类型技巧

### 实战能力
- ✅ 在 Svelte/React 中使用 TS
- ✅ 为项目设计类型系统
- ✅ 配置和优化 TS 项目
- ✅ 编写可维护的代码

### 项目应用
- ✅ 应用到 ebpf-based-microsegment 项目
- ✅ 定义网络流量数据类型
- ✅ 实现类型安全的 API
- ✅ 创建健壮的前端应用

## 🤔 常见问题

**Q: 需要什么基础？**
A: 熟悉 JavaScript 基础即可，了解 ES6+ 更佳

**Q: 每天需要多长时间？**
A: 建议每天投入 2-4 小时，可根据自己节奏调整

**Q: 遇到问题怎么办？**
A: 查看错误提示 → 搜索文档 → 使用 Playground 实验 → 查看答案

**Q: 完成后如何继续学习？**
A: 参与开源项目、完成 Type Challenges、阅读优秀源码

## 📝 贡献

欢迎提出建议和改进：
- 🐛 提交 Issue 报告问题
- 💡 分享学习心得
- 🔧 提交 PR 改进内容

## 📄 许可

本项目采用 MIT 许可证

---

## 🚀 开始学习

准备好了吗？从这里开始：

1. 📖 阅读 [QUICK_START.md](./QUICK_START.md)
2. 🎯 查看 [SUMMARY.md](./SUMMARY.md) 了解课程全貌
3. 📝 打开 [PROGRESS.md](./PROGRESS.md) 准备记录
4. 🏃 进入 [day-01-basic-types](./day-01-basic-types/README.md) 开始第一天学习

**祝学习愉快！** 🎉

如有问题，随时查阅文档或寻求帮助。记住：**熟能生巧，坚持练习是掌握 TypeScript 的关键！**
