# TypeScript 学习快速开始指南

## 环境准备

### 1. 安装 Node.js

确保已安装 Node.js (推荐 v18 或更高版本):

```bash
node --version
npm --version
```

### 2. 安装 TypeScript

全局安装 TypeScript:

```bash
npm install -g typescript
```

验证安装:

```bash
tsc --version
```

### 3. 安装项目依赖

```bash
cd typescript-learning
npm install
```

## 开始学习

### 第1天：基础类型

```bash
cd day-01-basic-types

# 阅读学习文档
cat README.md

# 编辑练习文件
vim exercises.ts
# 或使用你喜欢的编辑器

# 编译 TypeScript
tsc exercises.ts

# 运行编译后的代码
node exercises.js

# 或直接使用 ts-node 运行
npx ts-node exercises.ts
```

### 每日学习流程

1. **阅读当天的 README.md**
   - 理解概念和示例代码
   - 做好笔记

2. **完成练习**
   - 打开 exercises.ts
   - 完成 TODO 标记的任务
   - 参考答案部分验证

3. **编译和运行**
   ```bash
   # 编译
   tsc exercises.ts

   # 运行
   node exercises.js

   # 或使用 ts-node
   npx ts-node exercises.ts
   ```

4. **类型检查**
   ```bash
   # 仅检查类型，不生成文件
   tsc --noEmit exercises.ts
   ```

5. **完成作业**
   - 每天的作业在 README 底部
   - 创建新文件实践

## 常用命令

### TypeScript 编译

```bash
# 编译单个文件
tsc filename.ts

# 编译整个项目（根据 tsconfig.json）
tsc

# 监听模式（自动编译）
tsc --watch

# 仅类型检查
tsc --noEmit
```

### 使用 ts-node

```bash
# 直接运行 TypeScript 文件
npx ts-node filename.ts

# 使用 REPL
npx ts-node
```

### 代码格式化和检查

```bash
# 格式化代码
npm run format

# 代码检查
npm run lint

# 类型检查
npm run type-check
```

## 学习技巧

### 1. 使用 VS Code

推荐安装以下扩展:
- **TypeScript and JavaScript Language Features** (内置)
- **ESLint**
- **Prettier**
- **Error Lens** (实时显示错误)

### 2. 开启严格模式

在每个练习文件顶部添加:

```typescript
// tsconfig.json 已配置严格模式
// 如果单独编译文件，可以添加：
// @ts-check
```

### 3. 利用 IDE 提示

- 鼠标悬停查看类型信息
- 使用 `Ctrl + Space` 触发自动补全
- `F12` 跳转到定义
- `Shift + F12` 查找所有引用

### 4. 实验和探索

```bash
# 创建测试文件
touch test.ts

# 快速实验
npx ts-node
> let x: number = 5
> x = "hello"  // 查看错误提示
```

## 故障排查

### 问题：找不到 tsc 命令

```bash
# 全局安装 TypeScript
npm install -g typescript

# 或使用 npx
npx tsc --version
```

### 问题：导入错误

```typescript
// 确保使用正确的模块语法
import { something } from './module';  // ✅
const something = require('./module'); // ❌ 在 ESM 中
```

### 问题：类型错误

```bash
# 查看详细错误信息
tsc --noEmit --pretty

# 使用 --listFiles 查看包含的文件
tsc --listFiles
```

### 问题：编译速度慢

```json
// tsconfig.json
{
  "compilerOptions": {
    "skipLibCheck": true,  // 跳过库文件检查
    "incremental": true    // 增量编译
  }
}
```

## 项目结构说明

```
typescript-learning/
├── day-01-basic-types/       # 第1天内容
│   ├── README.md             # 学习文档
│   ├── exercises.ts          # 练习文件
│   └── tsconfig.json         # TypeScript 配置
├── day-02-functions-interfaces/
├── day-03-classes-generics/
├── ...
├── day-10-review/
├── tsconfig.json             # 项目总配置
├── package.json              # 依赖管理
├── .eslintrc.json            # ESLint 配置
├── .prettierrc               # Prettier 配置
├── README.md                 # 项目说明
└── QUICK_START.md            # 本文件
```

## 学习资源

### 官方文档
- [TypeScript 官方文档](https://www.typescriptlang.org/docs/)
- [TypeScript Playground](https://www.typescriptlang.org/play)

### 在线练习
- [Type Challenges](https://github.com/type-challenges/type-challenges)
- [Exercism TypeScript Track](https://exercism.org/tracks/typescript)

### 推荐阅读
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)
- [Effective TypeScript](https://effectivetypescript.com/)

## 获取帮助

### 遇到问题？

1. **查看错误信息**
   - TypeScript 的错误提示通常很详细
   - 仔细阅读错误信息和建议

2. **搜索文档**
   - 在官方文档中搜索相关概念
   - 使用 Google 搜索错误信息

3. **查看示例**
   - 参考 README 中的示例代码
   - 查看答案部分（取消注释）

4. **实践探索**
   - 在 TypeScript Playground 中实验
   - 创建最小可复现示例

## 下一步

完成基础学习后：

1. **应用到项目**
   - 在 ebpf-based-microsegment 项目中使用
   - 为现有代码添加类型

2. **深入学习**
   - 完成 Type Challenges
   - 阅读优秀开源项目代码

3. **保持实践**
   - 每天写 TypeScript 代码
   - 参与开源项目

祝学习愉快！🚀
