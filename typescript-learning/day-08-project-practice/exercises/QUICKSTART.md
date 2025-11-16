# 练习快速开始指南

## 🎯 立即开始

### 方法 1: 运行单个练习（推荐新手）

```bash
# 进入练习目录
cd exercises

# 运行第一个练习
npx ts-node 01-ip-validator.ts

# 运行第二个练习
npx ts-node 02-flow-filter.ts

# 以此类推...
```

### 方法 2: 使用 npm scripts

```bash
cd exercises

# 运行练习1
npm run ex1

# 运行练习2
npm run ex2

# 运行所有练习（批量）
npm test
```

### 方法 3: 使用运行脚本（交互式）

```bash
cd exercises

# 运行脚本（会逐个运行所有练习）
./run-all.sh
```

---

## 📝 练习顺序

建议按以下顺序完成：

```
1️⃣ IP 地址验证器 (30分钟)
   ↓ 掌握基础类型和类型守卫
   
2️⃣ 流量数据过滤器 (45分钟)
   ↓ 学习泛型和链式调用
   
3️⃣ 事件总线系统 (45分钟)
   ↓ 理解 keyof 和 Map/Set
   
4️⃣ 本地存储管理器 (45分钟)
   ↓ 掌握泛型继承
   
5️⃣ API 客户端 (60分钟)
   ↓ 熟悉异步类型
   
6️⃣ 状态管理器 (60分钟)
   ✓ 综合应用所有知识
```

---

## 🔧 工作流程

### 对于每个练习：

1. **阅读文档** (5-10分钟)
   ```bash
   # 查看练习说明
   cat INDEX.md
   
   # 打开练习文件
   vim 01-ip-validator.ts
   ```

2. **理解任务** (5-10分钟)
   - 阅读文件顶部的说明
   - 查看 TODO 注释
   - 阅读测试代码了解预期行为

3. **编写代码** (主要时间)
   - 逐个完成 TODO
   - 使用 IDE 的类型提示
   - 参考提示注释

4. **测试验证** (5分钟)
   ```bash
   # 运行练习
   npx ts-node 01-ip-validator.ts
   
   # 检查输出是否符合预期
   ```

5. **对比答案** (5-10分钟)
   - 取消文件末尾的答案注释
   - 对比自己的实现
   - 理解不同的实现方式

6. **扩展练习** (可选)
   - 添加新功能
   - 优化代码
   - 重构设计

---

## 💻 开发环境

### VS Code 推荐配置

在项目根目录创建 `.vscode/settings.json`：

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.organizeImports": true
  }
}
```

### 推荐扩展

- **Error Lens** - 实时显示类型错误
- **TypeScript Importer** - 自动导入
- **Prettier** - 代码格式化

---

## 🐛 调试技巧

### 1. 查看类型信息

```typescript
// 鼠标悬停在变量上查看类型
const result = parseIPAddress("192.168.1.1");

// 使用类型断言查看推断的类型
type ResultType = typeof result; // IPAddress | null
```

### 2. 使用 console.log

```typescript
function matchCondition<T>(item: T, condition: FilterCondition<T>): boolean {
  console.log('Item:', item);
  console.log('Condition:', condition);
  
  const fieldValue = item[condition.field];
  console.log('Field value:', fieldValue);
  
  // ...
}
```

### 3. 使用 TypeScript Playground

复制代码到 https://www.typescriptlang.org/play 进行实验

### 4. 查看编译错误

```bash
# 只检查类型，不生成文件
npx tsc --noEmit 01-ip-validator.ts

# 查看详细错误
npx tsc --noEmit --pretty 01-ip-validator.ts
```

---

## ❓ 常见问题

### Q1: 练习文件运行报错？

**A**: 检查是否安装了 ts-node：
```bash
npm install -g typescript ts-node
# 或使用 npx
npx ts-node --version
```

### Q2: 类型错误难以理解？

**A**: 
1. 鼠标悬停查看详细信息
2. 查看 TODO 提示
3. 参考文件末尾的答案
4. 在 TypeScript Playground 中实验

### Q3: 找不到某些类型？

**A**: 某些练习文件内部定义了简化的类型。完整的类型定义在主 README.md 中。

### Q4: 答案在哪里？

**A**: 每个练习文件的末尾都有完整的参考答案（被注释掉）。
取消注释即可查看：
```typescript
// ===== 参考答案 =====
/*
function isValidIPv4(ip: string): boolean {
  // ... 答案代码
}
*/
```

### Q5: 练习太难了怎么办？

**A**: 
1. 先看答案理解思路
2. 尝试自己重新实现
3. 或跳过，先完成简单的练习
4. 回头再来挑战

---

## 📊 进度追踪

创建一个 `progress.md` 文件追踪你的进度：

```markdown
# 我的练习进度

- [x] 练习1: IP 地址验证器 ✅ 2024-01-15 完成
- [ ] 练习2: 流量数据过滤器 🔄 进行中
- [ ] 练习3: 事件总线系统
- [ ] 练习4: 本地存储管理器
- [ ] 练习5: API 客户端
- [ ] 练习6: 状态管理器

## 笔记

### 练习1
- 学会了类型守卫的使用
- 理解了联合类型的作用

### 练习2
- ...
```

---

## 🎓 学习资源

### 官方文档
- [TypeScript 手册](https://www.typescriptlang.org/docs/)
- [TypeScript Playground](https://www.typescriptlang.org/play)

### 相关文档
- [主 README](../README.md) - 完整的类型定义和示例
- [INDEX.md](./INDEX.md) - 练习索引
- [EXERCISES_SUMMARY.md](../EXERCISES_SUMMARY.md) - 练习总结

### 获取帮助
- GitHub Issues
- Stack Overflow
- TypeScript Discord

---

## ✅ 完成标准

每个练习完成后，确保：

- [ ] 代码能够编译通过（`npx tsc --noEmit`）
- [ ] 测试运行正常（`npx ts-node`）
- [ ] 没有使用 `any` 类型
- [ ] 理解每个类型定义的作用
- [ ] 能够解释代码的工作原理

---

## 🚀 下一步

完成所有练习后：

1. 复习不熟悉的概念
2. 将这些模式应用到实际项目
3. 查看 [第9天：最佳实践](../../day-09-best-practices/README.md)
4. 继续学习 [第10天：综合复习](../../day-10-review/README.md)

---

**现在就开始你的第一个练习吧！** 🎉

```bash
npx ts-node 01-ip-validator.ts
```
