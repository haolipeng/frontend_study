# 项目代码示例集

> 完整的项目代码示例和讲解

---

## 📋 目录

1. [个人简介页面](#1-个人简介页面-week-1)
2. [响应式卡片布局](#2-响应式卡片布局-week-2)
3. [简单计算器](#3-简单计算器-week-3)
4. [天气查询应用](#4-天气查询应用-week-4)
5. [Todo List (Vite)](#5-todo-list-vite-week-5)
6. [Todo List (Svelte)](#6-todo-list-svelte-week-6)
7. [购物车应用](#7-购物车应用-week-7)
8. [数据可视化看板](#8-数据可视化看板-week-8)
9. [博客应用 (SvelteKit)](#9-博客应用-sveltekit-week-9)
10. [全栈数据应用](#10-全栈数据应用-week-10)

---

## 1. 个人简介页面 (Week 1)

### 项目概述
- **技术栈**：纯 HTML
- **功能**：展示个人信息、技能、项目
- **学习重点**：HTML 语义化标签、表单元素

### 关键代码

参见 [week-01-html-basics.md](week-01-html-basics.md) Day 7

### 学习要点
- 正确使用语义化标签（header, nav, main, section, footer）
- 合理的文档结构
- 表单元素的使用

---

## 2. 响应式卡片布局 (Week 2)

### 项目概述
- **技术栈**：HTML + CSS (Flexbox)
- **功能**：响应式项目展示卡片
- **学习重点**：Flexbox 布局、媒体查询、CSS 动画

### 关键代码

参见 [week-02-css-basics.md](week-02-css-basics.md) Day 7

### 学习要点
- Flexbox 布局的实际应用
- 响应式设计（移动端、平板、桌面）
- CSS 过渡和悬停效果

---

## 3. 简单计算器 (Week 3)

### 项目概述
- **技术栈**：HTML + CSS + JavaScript
- **功能**：基本四则运算
- **学习重点**：DOM 操作、事件处理、状态管理

### 核心逻辑

```javascript
let currentInput = '';
let operator = '';
let previousInput = '';

function appendNumber(number) {
  currentInput += number;
  updateDisplay(currentInput);
}

function appendOperator(op) {
  if (currentInput === '') return;

  if (previousInput !== '') {
    calculate();
  }

  operator = op;
  previousInput = currentInput;
  currentInput = '';
}

function calculate() {
  if (previousInput === '' || currentInput === '' || operator === '') return;

  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  let result;

  switch(operator) {
    case '+': result = prev + current; break;
    case '-': result = prev - current; break;
    case '*': result = prev * current; break;
    case '/': result = current !== 0 ? prev / current : 'Error'; break;
  }

  currentInput = result.toString();
  operator = '';
  previousInput = '';
  updateDisplay(currentInput);
}
```

### 学习要点
- 事件处理（onclick）
- 状态管理（变量追踪）
- 错误处理（除以零）

---

## 4. 天气查询应用 (Week 4)

### 项目概述
- **技术栈**：HTML + CSS + JavaScript (fetch API)
- **功能**：查询城市天气、localStorage 持久化
- **学习重点**：异步编程、API 调用、错误处理

### 核心逻辑

```javascript
async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=zh_cn`;

  weatherInfo.innerHTML = '<p class="loading">加载中...</p>';
  searchBtn.disabled = true;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('城市未找到');
    }

    const data = await response.json();
    localStorage.setItem('lastCity', city);
    displayWeather(data);

  } catch (error) {
    weatherInfo.innerHTML = `<div class="error"><p>❌ ${error.message}</p></div>`;
  } finally {
    searchBtn.disabled = false;
  }
}

function displayWeather(data) {
  const { name, main, weather, wind } = data;

  weatherInfo.innerHTML = `
    <div class="weather-display">
      <h2 class="city-name">${name}</h2>
      <div class="temperature">${Math.round(main.temp)}°C</div>
      <p class="description">${weather[0].description}</p>
      <!-- 更多信息 -->
    </div>
  `;
}
```

### 学习要点
- async/await 异步编程
- fetch API 调用
- try-catch 错误处理
- localStorage 数据持久化
- Loading 状态管理

---

## 5. Todo List (Vite) (Week 5)

### 项目概述
- **技术栈**：Vite + Vanilla JS + ES Modules
- **功能**：任务管理、筛选、localStorage
- **学习重点**：模块化开发、工程化

### 项目结构

```
todo-app/
├── index.html
├── main.js
├── style.css
├── src/
│   ├── modules/
│   │   ├── storage.js      # 存储模块
│   │   └── ui.js           # UI 模块
│   └── utils/
│       └── helpers.js      # 工具函数
└── package.json
```

### 核心模块

**storage.js - 存储模块**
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

**ui.js - UI 模块**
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
```

### 学习要点
- ES Modules 导入/导出
- 代码模块化组织
- 关注点分离

---

## 6. Todo List (Svelte) (Week 6)

### 项目概述
- **技术栈**：Svelte
- **功能**：任务管理（Svelte 版本）
- **学习重点**：Svelte 响应式、组件化

### 核心代码

```svelte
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

<div class="app">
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
  </div>
</div>
```

### 学习要点
- Svelte 响应式声明（$:）
- 双向绑定（bind:）
- 条件渲染和列表渲染
- 事件修饰符（|preventDefault）

---

## 7. 购物车应用 (Week 7)

### 项目概述
- **技术栈**：Svelte + Store
- **功能**：商品列表、购物车管理
- **学习重点**：Store 状态管理、derived store

### Store 定义

```javascript
// stores.js
import { writable, derived } from 'svelte/store';

// 购物车 Store
export const cart = writable([]);

// 派生 Store - 总价
export const total = derived(cart, $cart =>
  $cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

// 添加到购物车
export function addToCart(product) {
  cart.update(items => {
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      return items.map(i =>
        i.id === product.id
          ? { ...i, quantity: i.quantity + 1 }
          : i
      );
    }
    return [...items, { ...product, quantity: 1 }];
  });
}

// 从购物车删除
export function removeFromCart(id) {
  cart.update(items => items.filter(i => i.id !== id));
}

// 更新数量
export function updateQuantity(id, quantity) {
  cart.update(items =>
    items.map(i =>
      i.id === id ? { ...i, quantity } : i
    )
  );
}
```

### 组件使用

```svelte
<!-- Cart.svelte -->
<script>
  import { cart, total, removeFromCart, updateQuantity } from './stores.js';
</script>

<div class="cart">
  <h2>购物车</h2>

  {#if $cart.length === 0}
    <p>购物车为空</p>
  {:else}
    <ul>
      {#each $cart as item (item.id)}
        <li>
          <span>{item.name}</span>
          <input
            type="number"
            min="1"
            value={item.quantity}
            on:change={(e) => updateQuantity(item.id, +e.target.value)}
          >
          <span>¥{item.price * item.quantity}</span>
          <button on:click={() => removeFromCart(item.id)}>删除</button>
        </li>
      {/each}
    </ul>

    <div class="total">
      <strong>总计：¥{$total}</strong>
    </div>
  {/if}
</div>
```

### 学习要点
- writable Store 的创建和使用
- derived Store 自动计算
- $ 前缀自动订阅
- Store 的 update 和 set 方法

---

## 8. 数据可视化看板 (Week 8)

### 项目概述
- **技术栈**：Svelte + Chart.js
- **功能**：数据统计、图表展示、数据表格
- **学习重点**：图表集成、数据处理

### 图表组件封装

```svelte
<!-- LineChart.svelte -->
<script>
  import { onMount, onDestroy } from 'svelte';
  import Chart from 'chart.js/auto';

  export let data = [];
  export let labels = [];
  export let label = '数据';

  let canvas;
  let chart;

  onMount(() => {
    const ctx = canvas.getContext('2d');
    chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label,
          data,
          borderColor: 'rgb(75, 192, 192)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          tension: 0.1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
          }
        }
      }
    });

    return () => {
      if (chart) chart.destroy();
    };
  });

  // 响应式更新图表
  $: if (chart) {
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.data.datasets[0].label = label;
    chart.update();
  }
</script>

<canvas bind:this={canvas}></canvas>
```

### 学习要点
- Chart.js 集成
- 图表响应式更新
- 组件生命周期管理
- Canvas 元素绑定

---

## 9. 博客应用 (SvelteKit) (Week 9)

### 项目概述
- **技术栈**：SvelteKit
- **功能**：文章列表、文章详情、路由
- **学习重点**：文件系统路由、数据加载

### 路由结构

```
src/routes/
├── +layout.svelte              # 全局布局
├── +page.svelte                # 首页
├── blog/
│   ├── +page.js                # 数据加载
│   ├── +page.svelte            # 文章列表
│   └── [slug]/
│       ├── +page.js            # 动态路由数据
│       └── +page.svelte        # 文章详情
└── api/
    └── posts/
        └── +server.js          # API 路由
```

### 数据加载

```javascript
// src/routes/blog/+page.js
import { getAllPosts } from '$lib/posts.js';

export function load() {
  return {
    posts: getAllPosts()
  };
}
```

```javascript
// src/routes/blog/[slug]/+page.js
import { getPostBySlug } from '$lib/posts.js';
import { error } from '@sveltejs/kit';

export function load({ params }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    throw error(404, '文章未找到');
  }

  return { post };
}
```

### 学习要点
- SvelteKit 路由系统
- load 函数数据加载
- 动态路由参数
- 错误处理

---

## 10. 全栈数据应用 (Week 10)

### 项目概述
- **技术栈**：SvelteKit + Go + Chart.js
- **功能**：用户管理、数据统计、可视化
- **学习重点**：前后端集成、完整应用开发

### Go 后端 API

```go
// main.go
package main

import (
    "github.com/gin-contrib/cors"
    "github.com/gin-gonic/gin"
)

type User struct {
    ID        int    `json:"id"`
    Name      string `json:"name"`
    Email     string `json:"email"`
    Role      string `json:"role"`
    Status    string `json:"status"`
    CreatedAt string `json:"created_at"`
}

var users = []User{
    {1, "张三", "zhangsan@example.com", "admin", "active", "2024-01-15"},
    {2, "李四", "lisi@example.com", "user", "active", "2024-01-20"},
}

func main() {
    r := gin.Default()

    r.Use(cors.New(cors.Config{
        AllowOrigins: []string{"http://localhost:5173"},
        AllowMethods: []string{"GET", "POST", "PUT", "DELETE"},
        AllowHeaders: []string{"Content-Type"},
    }))

    api := r.Group("/api")
    {
        api.GET("/users", getUsers)
        api.GET("/users/:id", getUser)
        api.POST("/users", createUser)
        api.DELETE("/users/:id", deleteUser)
        api.GET("/stats", getStats)
    }

    r.Run(":8080")
}

func getUsers(c *gin.Context) {
    c.JSON(200, users)
}

func getStats(c *gin.Context) {
    total := len(users)
    active := 0
    for _, u := range users {
        if u.Status == "active" {
            active++
        }
    }

    c.JSON(200, gin.H{
        "total":  total,
        "active": active,
    })
}
```

### 前端 API 封装

```javascript
// src/lib/api.js
const API_BASE = 'http://localhost:8080/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

export const api = {
  users: {
    getAll: () => request('/users'),
    getById: (id) => request(`/users/${id}`),
    create: (data) => request('/users', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    delete: (id) => request(`/users/${id}`, { method: 'DELETE' })
  },
  stats: {
    get: () => request('/stats')
  }
};
```

### 学习要点
- 前后端分离架构
- CORS 跨域处理
- RESTful API 设计
- 错误处理和 Loading 状态
- 完整的 CRUD 操作

---

## 📝 总结

这些项目涵盖了从基础到进阶的完整学习路径：

1. **Week 1-2**: HTML/CSS 基础
2. **Week 3-4**: JavaScript 和异步编程
3. **Week 5**: 现代工具链和模块化
4. **Week 6-7**: Svelte 框架
5. **Week 8**: 数据展示专项
6. **Week 9**: SvelteKit 全栈
7. **Week 10**: 完整应用开发

每个项目都可以作为你的作品集展示！

---

👉 [返回主学习计划](frontend-learning-plan.md)
