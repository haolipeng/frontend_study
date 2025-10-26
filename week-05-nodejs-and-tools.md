# Week 5: Node.js 与工具链

> **学习目标**：搭建现代前端开发环境，掌握Node.js和Vite工具链

**本周学习时长**：7-10 小时
**周末项目**：使用 Vite 搭建第一个项目

---

## 📅 本周学习安排

| 天数 | 主题 | 学习时长 | 状态 |
|------|------|----------|------|
| Day 1 | Node.js 和 npm 基础 | 1.5-2h | ⬜ |
| Day 2 | package.json 和依赖管理 | 1-1.5h | ⬜ |
| Day 3 | Vite 构建工具 | 1.5-2h | ⬜ |
| Day 4 | 浏览器开发者工具（Elements, Console） | 1-1.5h | ⬜ |
| Day 5 | 浏览器开发者工具（Network, Performance） | 1-1.5h | ⬜ |
| Day 6 | ES Modules 和模块化开发 | 1-1.5h | ⬜ |
| Day 7 | 周末项目：Vite + Vanilla JS 项目 | 2-3h | ⬜ |

---

## Day 1: Node.js 和 npm 基础

### 📚 核心知识点

#### 安装 Node.js

1. 访问 [nodejs.org](https://nodejs.org/)
2. 下载 LTS 版本（推荐v18+）
3. 验证安装：

```bash
node --version  # v18.x.x
npm --version   # 9.x.x
```

#### npm 基础命令

```bash
# 初始化项目
npm init
npm init -y  # 使用默认配置

# 安装包
npm install <package-name>
npm install <package-name> --save-dev  # 开发依赖
npm install <package-name>@latest      # 最新版本

# 全局安装
npm install -g <package-name>

# 卸载包
npm uninstall <package-name>

# 查看已安装的包
npm list
npm list --depth=0  # 只看顶层依赖

# 运行脚本
npm run <script-name>

# 更新包
npm update
```

**类比 Go：**
```
npm ≈ go mod
package.json ≈ go.mod
node_modules ≈ Go 模块缓存
```

### 💻 实践练习

```bash
# 创建新项目
mkdir my-project
cd my-project
npm init -y

# 安装常用包
npm install lodash
npm install --save-dev prettier

# 查看项目结构
ls -la
```

---

## Day 2: package.json 深入理解

### 📚 核心知识点

#### package.json 结构

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "description": "我的前端项目",
  "main": "index.js",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "keywords": ["frontend", "vite"],
  "author": "张三",
  "license": "MIT",
  "dependencies": {
    "lodash": "^4.17.21"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
```

#### 版本号说明

```
^1.2.3  # 兼容 1.x.x（不超过 2.0.0）
~1.2.3  # 兼容 1.2.x（不超过 1.3.0）
1.2.3   # 精确版本
*       # 最新版本
```

#### npm scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "echo \"No tests yet\""
  }
}
```

运行脚本：
```bash
npm run dev
npm run build
```

---

## Day 3: Vite 构建工具

### 📚 核心知识点

#### 创建 Vite 项目

```bash
# 使用 npm
npm create vite@latest

# 选择选项
# ✔ Project name: my-app
# ✔ Select a framework: Vanilla (先用原生 JS)
# ✔ Select a variant: JavaScript

cd my-app
npm install
npm run dev
```

#### Vite 项目结构

```
my-app/
├── index.html        # 入口 HTML
├── main.js           # 入口 JS
├── style.css         # 样式文件
├── package.json
├── vite.config.js    # Vite 配置（可选）
└── public/           # 静态资源
```

#### Vite 特点

✅ 极快的冷启动
✅ 即时的模块热更新（HMR）
✅ 真正的按需编译
✅ 优化的构建输出

**类比 Go：**
```
Vite dev server ≈ go run（开发模式）
Vite build ≈ go build（生产构建）
```

### 💻 实践练习

```bash
# 创建项目
npm create vite@latest my-first-vite -- --template vanilla

# 进入项目
cd my-first-vite

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 打开浏览器访问 http://localhost:5173
```

---

## Day 4-5: 浏览器开发者工具

### 📚 核心知识点

#### Elements 面板

```
功能：
- 查看和编辑 HTML 结构
- 查看和编辑 CSS 样式
- 实时预览修改效果

快捷键：
- F12 或 Ctrl+Shift+I（打开开发者工具）
- Ctrl+Shift+C（元素选择器）
```

#### Console 面板

```javascript
// 常用方法
console.log('普通日志');
console.warn('警告信息');
console.error('错误信息');
console.table([{ name: '张三', age: 30 }]);
console.group('分组开始');
console.log('组内信息');
console.groupEnd();

// 计时
console.time('操作');
// ... 代码
console.timeEnd('操作');
```

#### Network 面板

```
功能：
- 查看所有网络请求
- 查看请求/响应头
- 查看请求耗时
- 过滤请求类型（XHR, JS, CSS, Img）

关键信息：
- Status：HTTP 状态码
- Type：资源类型
- Size：文件大小
- Time：加载时间
```

#### Performance 面板

```
功能：
- 性能分析
- 查看 FPS
- 查看 CPU 使用率
- 识别性能瓶颈
```

### 💻 实践练习

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>开发者工具练习</title>
</head>
<body>
  <h1 id="title">练习标题</h1>
  <button id="btn">点击我</button>

  <script>
    // 打开 Console 查看输出
    console.log('页面加载完成');

    const btn = document.getElementById('btn');
    btn.addEventListener('click', () => {
      console.time('点击处理');

      console.log('按钮被点击');
      console.warn('这是一个警告');
      console.error('这是一个错误（测试）');

      console.table([
        { name: '张三', age: 30 },
        { name: '李四', age: 25 }
      ]);

      console.timeEnd('点击处理');
    });

    // Network 面板练习
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then(res => res.json())
      .then(data => console.log('API 数据:', data));
  </script>
</body>
</html>
```

---

## Day 6: ES Modules 模块化

### 📚 核心知识点

#### 导出（Export）

```javascript
// math.js
export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

// 默认导出
export default function multiply(a, b) {
  return a * b;
}
```

#### 导入（Import）

```javascript
// main.js
import multiply from './math.js';  // 默认导出
import { add, subtract, PI } from './math.js';  // 命名导出
import * as math from './math.js';  // 导入所有

console.log(add(5, 3));           // 8
console.log(multiply(4, 2));      // 8
console.log(math.PI);             // 3.14159
```

**类比 Go：**
```go
// Go
package math

func Add(a, b int) int {
    return a + b
}

// 使用
import "myproject/math"
result := math.Add(1, 2)

// JS
export function add(a, b) {
    return a + b;
}

// 使用
import { add } from './math.js';
const result = add(1, 2);
```

### 💻 实践练习

创建模块化项目：

```javascript
// utils/format.js
export function formatCurrency(amount) {
  return `¥${amount.toFixed(2)}`;
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('zh-CN');
}

// utils/validate.js
export function isEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isPhone(phone) {
  return /^1[3-9]\d{9}$/.test(phone);
}

// main.js
import { formatCurrency, formatDate } from './utils/format.js';
import { isEmail, isPhone } from './utils/validate.js';

console.log(formatCurrency(1234.5));  // ¥1234.50
console.log(isEmail('test@example.com'));  // true
```

---

## Day 7: 周末项目 - Vite + Vanilla JS 项目

### 🎯 项目要求

创建一个任务管理应用：
- 使用 Vite 构建工具
- ES Modules 模块化
- localStorage 持久化
- 美观的 UI

### 💻 完整代码

#### 项目结构

```
todo-app/
├── index.html
├── main.js
├── style.css
├── src/
│   ├── modules/
│   │   ├── storage.js
│   │   └── ui.js
│   └── utils/
│       └── helpers.js
└── package.json
```

#### index.html

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>任务管理</title>
</head>
<body>
  <div class="container">
    <h1>📝 任务管理</h1>

    <div class="input-group">
      <input type="text" id="taskInput" placeholder="输入新任务...">
      <button id="addBtn">添加</button>
    </div>

    <div class="filters">
      <button class="filter-btn active" data-filter="all">全部</button>
      <button class="filter-btn" data-filter="active">进行中</button>
      <button class="filter-btn" data-filter="completed">已完成</button>
    </div>

    <ul id="taskList"></ul>

    <div class="stats">
      <span id="totalCount">总计：0</span>
      <span id="activeCount">进行中：0</span>
      <span id="completedCount">已完成：0</span>
    </div>
  </div>

  <script type="module" src="/main.js"></script>
</body>
</html>
```

#### style.css

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
}

.container {
  max-width: 600px;
  margin: 0 auto;
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

#taskInput {
  flex: 1;
  padding: 15px;
  font-size: 1rem;
  border: 2px solid #ecf0f1;
  border-radius: 10px;
  outline: none;
}

#taskInput:focus {
  border-color: #3498db;
}

button {
  padding: 15px 25px;
  font-size: 1rem;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s;
}

#addBtn {
  background-color: #3498db;
  color: white;
}

#addBtn:hover {
  background-color: #2980b9;
}

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.filter-btn {
  flex: 1;
  background-color: #ecf0f1;
  color: #2c3e50;
  padding: 10px;
}

.filter-btn.active {
  background-color: #3498db;
  color: white;
}

#taskList {
  list-style: none;
  margin-bottom: 20px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  margin-bottom: 10px;
  background-color: #f8f9fa;
  border-radius: 10px;
  transition: all 0.3s;
}

.task-item:hover {
  background-color: #ecf0f1;
}

.task-item.completed {
  opacity: 0.6;
}

.task-item.completed .task-text {
  text-decoration: line-through;
  color: #95a5a6;
}

.task-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.task-text {
  flex: 1;
  font-size: 1rem;
  color: #2c3e50;
}

.delete-btn {
  background-color: #e74c3c;
  color: white;
  padding: 8px 15px;
  font-size: 0.9rem;
}

.delete-btn:hover {
  background-color: #c0392b;
}

.stats {
  display: flex;
  justify-content: space-around;
  padding: 15px;
  background-color: #ecf0f1;
  border-radius: 10px;
  color: #2c3e50;
  font-weight: bold;
}
```

#### src/modules/storage.js

```javascript
export const storage = {
  get(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  },

  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  remove(key) {
    localStorage.removeItem(key);
  }
};
```

#### src/modules/ui.js

```javascript
export function createTaskElement(task, onToggle, onDelete) {
  const li = document.createElement('li');
  li.className = `task-item ${task.completed ? 'completed' : ''}`;
  li.dataset.id = task.id;

  li.innerHTML = `
    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
    <span class="task-text">${task.text}</span>
    <button class="delete-btn">删除</button>
  `;

  li.querySelector('.task-checkbox').addEventListener('change', () => onToggle(task.id));
  li.querySelector('.delete-btn').addEventListener('click', () => onDelete(task.id));

  return li;
}

export function updateStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active = total - completed;

  document.getElementById('totalCount').textContent = `总计：${total}`;
  document.getElementById('activeCount').textContent = `进行中：${active}`;
  document.getElementById('completedCount').textContent = `已完成：${completed}`;
}
```

#### main.js

```javascript
import './style.css';
import { storage } from './src/modules/storage.js';
import { createTaskElement, updateStats } from './src/modules/ui.js';

let tasks = storage.get('tasks') || [];
let currentFilter = 'all';

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');

function saveTasks() {
  storage.set('tasks', tasks);
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const task = {
    id: Date.now(),
    text,
    completed: false
  };

  tasks.push(task);
  saveTasks();
  taskInput.value = '';
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = '';

  let filteredTasks = tasks;
  if (currentFilter === 'active') {
    filteredTasks = tasks.filter(t => !t.completed);
  } else if (currentFilter === 'completed') {
    filteredTasks = tasks.filter(t => t.completed);
  }

  filteredTasks.forEach(task => {
    const taskElement = createTaskElement(task, toggleTask, deleteTask);
    taskList.appendChild(taskElement);
  });

  updateStats(tasks);
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();
```

#### 运行项目

```bash
# 创建项目
npm create vite@latest todo-app -- --template vanilla

# 进入项目
cd todo-app

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

### ✅ 项目检查清单

- [ ] Vite 项目结构正确
- [ ] ES Modules 模块化
- [ ] localStorage 数据持久化
- [ ] 任务增删改查功能
- [ ] 筛选功能（全部/进行中/已完成）
- [ ] 统计功能
- [ ] 响应式设计
- [ ] 代码模块化清晰

---

## 📝 Week 5 总结

✅ Node.js 和 npm 基础
✅ package.json 配置
✅ Vite 构建工具
✅ 浏览器开发者工具
✅ ES Modules 模块化
✅ 现代前端工程化实践

**下周预告：** 开始学习 Svelte 框架！

---

👉 [返回主学习计划](frontend-learning-plan.md) | [开始 Week 6](week-06-svelte-basics.md)
