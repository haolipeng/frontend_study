# Week 6: Svelte 基础

> **学习目标**：掌握 Svelte 核心概念和组件开发

**本周学习时长**：7-10 小时
**周末项目**：Todo List 应用

---

## 📅 本周学习安排

| 天数 | 主题 | 学习时长 | 状态 |
|------|------|----------|------|
| Day 1 | Svelte 简介、第一个组件 | 1.5-2h | ⬜ |
| Day 2 | 响应式声明（$:） | 1-1.5h | ⬜ |
| Day 3 | Props 和组件通信 | 1-1.5h | ⬜ |
| Day 4 | 事件处理和自定义事件 | 1-1.5h | ⬜ |
| Day 5 | 条件渲染（{#if}） | 1-1.5h | ⬜ |
| Day 6 | 列表渲染（{#each}） | 1-1.5h | ⬜ |
| Day 7 | 周末项目：Todo List | 2-3h | ⬜ |

---

## Day 1: Svelte 简介、第一个组件

### 📚 核心知识点

#### 为什么选择 Svelte?

✅ **编译时框架** - 无虚拟 DOM，性能优秀
✅ **语法简洁** - 接近原生 HTML/CSS/JS
✅ **响应式简单** - 自动追踪依赖
✅ **打包体积小** - 生成的代码体积小
✅ **学习曲线平缓** - 适合后端开发者

**类比 Go：**
```
Svelte 编译 ≈ Go 编译成机器码（性能优秀）
React/Vue ≈ 解释型语言（运行时开销）
```

#### 创建 Svelte 项目

```bash
# 使用 Vite 创建
npm create vite@latest my-svelte-app -- --template svelte

cd my-svelte-app
npm install
npm run dev
```

#### Svelte 组件结构

```svelte
<!-- App.svelte -->
<script>
  // JavaScript 逻辑
  let count = 0;

  function increment() {
    count += 1;  // 自动响应式更新！
  }
</script>

<!-- HTML 模板 -->
<div>
  <h1>计数器: {count}</h1>
  <button on:click={increment}>+1</button>
</div>

<!-- CSS 样式（自动作用域） -->
<style>
  h1 {
    color: #3498db;
  }

  button {
    padding: 10px 20px;
    font-size: 1rem;
    cursor: pointer;
  }
</style>
```

**关键特性：**
- `<script>` - 组件逻辑
- `<div>` - 模板（可以是任何 HTML）
- `<style>` - 组件样式（自动作用域，不会影响其他组件）

### 💻 实践练习

```svelte
<!-- Counter.svelte -->
<script>
  let count = 0;

  function increment() {
    count += 1;
  }

  function decrement() {
    count -= 1;
  }

  function reset() {
    count = 0;
  }
</script>

<div class="counter">
  <h2>计数器</h2>
  <p class="count">{count}</p>

  <div class="buttons">
    <button on:click={decrement}>-</button>
    <button on:click={reset}>重置</button>
    <button on:click={increment}>+</button>
  </div>
</div>

<style>
  .counter {
    text-align: center;
    padding: 20px;
  }

  .count {
    font-size: 3rem;
    color: #3498db;
    margin: 20px 0;
  }

  .buttons {
    display: flex;
    gap: 10px;
    justify-content: center;
  }

  button {
    padding: 10px 20px;
    font-size: 1rem;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    background-color: #3498db;
    color: white;
  }

  button:hover {
    background-color: #2980b9;
  }
</style>
```

---

## Day 2: 响应式声明（$:）

### 📚 核心知识点

#### 响应式语句

```svelte
<script>
  let count = 0;

  // 响应式声明：count 变化时自动重新计算
  $: doubled = count * 2;

  // 响应式语句块
  $: {
    console.log(`Count is now ${count}`);
    if (count >= 10) {
      alert('Count reached 10!');
    }
  }

  // 多个响应式声明
  $: tripled = count * 3;
  $: message = count > 0 ? 'Positive' : count < 0 ? 'Negative' : 'Zero';
</script>

<div>
  <p>计数: {count}</p>
  <p>双倍: {doubled}</p>
  <p>三倍: {tripled}</p>
  <p>状态: {message}</p>

  <button on:click={() => count += 1}>+1</button>
</div>
```

**类比 Go：**
```go
// Go 中需要手动更新
count := 0
doubled := count * 2  // 需要每次手动更新

// Svelte 自动响应式
$: doubled = count * 2  // count 变化时自动更新
```

### 💻 实践练习

```svelte
<!-- BMICalculator.svelte -->
<script>
  let weight = 70;  // kg
  let height = 170; // cm

  // 响应式计算 BMI
  $: bmi = weight / ((height / 100) ** 2);

  // 响应式判断状态
  $: status = bmi < 18.5 ? '偏瘦'
            : bmi < 24   ? '正常'
            : bmi < 28   ? '偏胖'
            : '肥胖';

  // 响应式样式类
  $: statusClass = bmi < 18.5 ? 'underweight'
                 : bmi < 24   ? 'normal'
                 : bmi < 28   ? 'overweight'
                 : 'obese';
</script>

<div class="calculator">
  <h2>BMI 计算器</h2>

  <div class="input-group">
    <label>
      体重 (kg):
      <input type="number" bind:value={weight} min="30" max="200">
    </label>

    <label>
      身高 (cm):
      <input type="number" bind:value={height} min="100" max="250">
    </label>
  </div>

  <div class="result {statusClass}">
    <p class="bmi">BMI: {bmi.toFixed(1)}</p>
    <p class="status">状态: {status}</p>
  </div>
</div>

<style>
  .calculator {
    max-width: 400px;
    margin: 0 auto;
    padding: 20px;
  }

  .input-group {
    margin: 20px 0;
  }

  label {
    display: block;
    margin-bottom: 15px;
  }

  input {
    width: 100%;
    padding: 10px;
    font-size: 1rem;
    margin-top: 5px;
  }

  .result {
    padding: 20px;
    border-radius: 10px;
    text-align: center;
    font-size: 1.2rem;
  }

  .normal { background-color: #d4edda; color: #155724; }
  .underweight { background-color: #fff3cd; color: #856404; }
  .overweight { background-color: #f8d7da; color: #721c24; }
  .obese { background-color: #f5c6cb; color: #721c24; }
</style>
```

---

## Day 3: Props 和组件通信

### 📚 核心知识点

#### Props（属性传递）

```svelte
<!-- Card.svelte （子组件） -->
<script>
  export let title;
  export let description;
  export let imageUrl = 'default.jpg';  // 默认值
</script>

<div class="card">
  <img src={imageUrl} alt={title}>
  <h3>{title}</h3>
  <p>{description}</p>
</div>

<style>
  .card {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 15px;
  }
</style>
```

```svelte
<!-- App.svelte （父组件） -->
<script>
  import Card from './Card.svelte';
</script>

<div>
  <Card
    title="Go 语言"
    description="高效的后端编程语言"
    imageUrl="go-logo.png"
  />

  <Card
    title="Docker"
    description="容器化技术"
  />
</div>
```

**类比 Go：**
```go
// Go 函数参数
func createCard(title string, description string) Card {
    return Card{Title: title, Description: description}
}

// Svelte Props
export let title;
export let description;
```

### 💻 实践练习

```svelte
<!-- UserCard.svelte -->
<script>
  export let user;
  export let showEmail = false;

  $: initials = user.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();
</script>

<div class="user-card">
  <div class="avatar">{initials}</div>
  <div class="info">
    <h3>{user.name}</h3>
    <p class="role">{user.role}</p>
    {#if showEmail}
      <p class="email">{user.email}</p>
    {/if}
  </div>
</div>

<style>
  .user-card {
    display: flex;
    gap: 15px;
    align-items: center;
    padding: 15px;
    border: 1px solid #e1e8ed;
    border-radius: 10px;
    margin-bottom: 10px;
  }

  .avatar {
    width: 50px;
    height: 50px;
    background-color: #3498db;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-size: 1.2rem;
    font-weight: bold;
  }

  .role {
    color: #7f8c8d;
    font-size: 0.9rem;
  }

  .email {
    color: #3498db;
    font-size: 0.85rem;
  }
</style>
```

```svelte
<!-- App.svelte -->
<script>
  import UserCard from './UserCard.svelte';

  const users = [
    { name: '张三', role: 'Go Developer', email: 'zhangsan@example.com' },
    { name: '李四', role: 'Frontend Developer', email: 'lisi@example.com' }
  ];
</script>

<div>
  {#each users as user}
    <UserCard {user} showEmail={true} />
  {/each}
</div>
```

---

## Day 4-6: 事件、条件、列表渲染

### 📚 核心知识点（精简版）

#### 事件处理

```svelte
<script>
  function handleClick() {
    alert('Clicked!');
  }

  function handleInput(event) {
    console.log(event.target.value);
  }
</script>

<button on:click={handleClick}>点击</button>
<button on:click={() => alert('Inline')}>内联</button>
<input on:input={handleInput}>
```

#### 条件渲染

```svelte
<script>
  let loggedIn = false;
  let score = 85;
</script>

{#if loggedIn}
  <p>Welcome back!</p>
{:else}
  <p>Please log in</p>
{/if}

{#if score >= 90}
  <p>优秀</p>
{:else if score >= 60}
  <p>及格</p>
{:else}
  <p>不及格</p>
{/if}
```

#### 列表渲染

```svelte
<script>
  let items = ['Go', 'Svelte', 'Docker'];
</script>

<ul>
  {#each items as item}
    <li>{item}</li>
  {/each}
</ul>

<!-- 带索引 -->
{#each items as item, index}
  <li>{index + 1}. {item}</li>
{/each}

<!-- 带 key -->
{#each items as item (item.id)}
  <li>{item.name}</li>
{/each}
```

---

## Day 7: 周末项目 - Svelte Todo List

### 🎯 项目要求

完整的 Todo List 应用：
- 添加/删除/切换完成状态
- 筛选（全部/进行中/已完成）
- localStorage 持久化
- 统计信息

### 💻 核心代码（精简版）

```svelte
<!-- App.svelte -->
<script>
  import { onMount } from 'svelte';

  let todos = [];
  let newTodo = '';
  let filter = 'all';

  // 响应式过滤
  $: filteredTodos = filter === 'all' ? todos
    : filter === 'active' ? todos.filter(t => !t.completed)
    : todos.filter(t => t.completed);

  // 响应式统计
  $: total = todos.length;
  $: active = todos.filter(t => !t.completed).length;
  $: completed = todos.filter(t => t.completed).length;

  function addTodo() {
    if (newTodo.trim()) {
      todos = [...todos, {
        id: Date.now(),
        text: newTodo,
        completed: false
      }];
      newTodo = '';
    }
  }

  function toggleTodo(id) {
    todos = todos.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
  }

  function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
  }

  // 持久化
  $: if (typeof localStorage !== 'undefined') {
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  onMount(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      todos = JSON.parse(saved);
    }
  });
</script>

<div class="container">
  <h1>📝 Todo List</h1>

  <form on:submit|preventDefault={addTodo}>
    <input bind:value={newTodo} placeholder="添加新任务...">
    <button type="submit">添加</button>
  </form>

  <div class="filters">
    <button class:active={filter === 'all'} on:click={() => filter = 'all'}>
      全部
    </button>
    <button class:active={filter === 'active'} on:click={() => filter = 'active'}>
      进行中
    </button>
    <button class:active={filter === 'completed'} on:click={() => filter = 'completed'}>
      已完成
    </button>
  </div>

  <ul>
    {#each filteredTodos as todo (todo.id)}
      <li class:completed={todo.completed}>
        <input
          type="checkbox"
          checked={todo.completed}
          on:change={() => toggleTodo(todo.id)}
        >
        <span>{todo.text}</span>
        <button on:click={() => deleteTodo(todo.id)}>删除</button>
      </li>
    {/each}
  </ul>

  <div class="stats">
    <span>总计: {total}</span>
    <span>进行中: {active}</span>
    <span>已完成: {completed}</span>
  </div>
</div>

<style>
  /* 样式省略，参考之前的 CSS */
</style>
```

---

## 📝 Week 6 总结

✅ Svelte 基础语法
✅ 响应式系统（$:）
✅ Props 传递
✅ 事件处理
✅ 条件和列表渲染
✅ 组件化开发

---

👉 [返回主学习计划](frontend-learning-plan.md) | [开始 Week 7](week-07-svelte-advanced.md)
