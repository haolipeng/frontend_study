# Week 10: 综合实战项目

> **学习目标**：开发完整的数据展示应用，连接 Go 后端

**项目名称**：全栈数据可视化看板
**技术栈**：SvelteKit + Go 后端 + Chart.js

---

## 📅 本周学习安排

| Day | 任务 | 时长 | 状态 |
|-----|------|------|------|
| 1 | 项目规划和架构设计 | 2h | ⬜ |
| 2 | Go 后端 API 开发 | 2-3h | ⬜ |
| 3 | SvelteKit 前端页面开发 | 2-3h | ⬜ |
| 4 | 数据可视化和图表集成 | 2h | ⬜ |
| 5 | API 集成和错误处理 | 2h | ⬜ |
| 6 | 实时数据更新和优化 | 2h | ⬜ |
| 7 | 项目部署和总结 | 2h | ⬜ |

---

## Day 1: 项目规划

### 项目功能

1. **用户管理**
   - 用户列表
   - 用户详情
   - 添加/编辑用户

2. **数据统计**
   - 总用户数
   - 活跃用户
   - 用户增长趋势

3. **数据可视化**
   - 用户注册趋势图（折线图）
   - 用户类型分布（饼图）
   - 月度统计（柱状图）

4. **数据表格**
   - 用户列表
   - 排序、筛选、分页

### 技术架构

```
前端（SvelteKit）
    ↕ HTTP/JSON
后端（Go + Gin）
    ↕
数据库（内存/JSON文件）
```

---

## Day 2: Go 后端 API

### 项目结构

```
backend/
├── main.go
├── handlers/
│   └── users.go
├── models/
│   └── user.go
└── data/
    └── users.json
```

### 核心代码

```go
// main.go
package main

import (
    "github.com/gin-contrib/cors"
    "github.com/gin-gonic/gin"
)

func main() {
    r := gin.Default()

    // CORS 配置
    r.Use(cors.New(cors.Config{
        AllowOrigins:     []string{"http://localhost:5173"},
        AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
        AllowHeaders:     []string{"Content-Type"},
        AllowCredentials: true,
    }))

    // 路由
    api := r.Group("/api")
    {
        api.GET("/users", GetUsers)
        api.GET("/users/:id", GetUser)
        api.POST("/users", CreateUser)
        api.PUT("/users/:id", UpdateUser)
        api.DELETE("/users/:id", DeleteUser)
        api.GET("/stats", GetStats)
    }

    r.Run(":8080")
}
```

```go
// models/user.go
package models

type User struct {
    ID        int    `json:"id"`
    Name      string `json:"name"`
    Email     string `json:"email"`
    Role      string `json:"role"`
    Status    string `json:"status"`
    CreatedAt string `json:"created_at"`
}
```

```go
// handlers/users.go
package handlers

import (
    "net/http"
    "github.com/gin-gonic/gin"
)

var users = []User{
    {ID: 1, Name: "张三", Email: "zhangsan@example.com", Role: "admin", Status: "active", CreatedAt: "2024-01-15"},
    {ID: 2, Name: "李四", Email: "lisi@example.com", Role: "user", Status: "active", CreatedAt: "2024-01-20"},
}

func GetUsers(c *gin.Context) {
    c.JSON(http.StatusOK, users)
}

func GetUser(c *gin.Context) {
    id := c.Param("id")
    // 查找用户...
    c.JSON(http.StatusOK, user)
}

func CreateUser(c *gin.Context) {
    var newUser User
    if err := c.BindJSON(&newUser); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    newUser.ID = len(users) + 1
    users = append(users, newUser)

    c.JSON(http.StatusCreated, newUser)
}

func GetStats(c *gin.Context) {
    total := len(users)
    active := 0
    for _, u := range users {
        if u.Status == "active" {
            active++
        }
    }

    stats := map[string]interface{}{
        "total":    total,
        "active":   active,
        "inactive": total - active,
    }

    c.JSON(http.StatusOK, stats)
}
```

---

## Day 3-4: SvelteKit 前端

### 项目结构

```
frontend/
├── src/
│   ├── routes/
│   │   ├── +layout.svelte
│   │   ├── +page.svelte           # 仪表盘
│   │   ├── users/
│   │   │   ├── +page.js
│   │   │   ├── +page.svelte       # 用户列表
│   │   │   └── [id]/
│   │   │       ├── +page.js
│   │   │       └── +page.svelte   # 用户详情
│   │   └── stats/
│   │       └── +page.svelte       # 统计页面
│   ├── lib/
│   │   ├── api.js                 # API 封装
│   │   └── components/
│   │       ├── DataTable.svelte
│   │       ├── LineChart.svelte
│   │       └── StatsCard.svelte
│   └── app.html
└── svelte.config.js
```

### API 封装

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
    update: (id, data) => request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
    delete: (id) => request(`/users/${id}`, { method: 'DELETE' })
  },
  stats: {
    get: () => request('/stats')
  }
};
```

### 仪表盘页面

```svelte
<!-- src/routes/+page.svelte -->
<script>
  import { onMount } from 'svelte';
  import { api } from '$lib/api.js';
  import StatsCard from '$lib/components/StatsCard.svelte';
  import LineChart from '$lib/components/LineChart.svelte';

  let stats = null;
  let users = [];
  let loading = true;
  let error = null;

  onMount(async () => {
    try {
      [stats, users] = await Promise.all([
        api.stats.get(),
        api.users.getAll()
      ]);
    } catch (err) {
      error = err.message;
    } finally {
      loading = false;
    }
  });

  // 图表数据
  $: chartData = users.length > 0 ? {
    labels: users.map(u => u.created_at),
    values: users.map((_, i) => i + 1)
  } : null;
</script>

<div class="dashboard">
  <h1>📊 数据看板</h1>

  {#if loading}
    <p>加载中...</p>
  {:else if error}
    <p class="error">错误：{error}</p>
  {:else}
    <!-- 统计卡片 -->
    <div class="stats-grid">
      <StatsCard title="总用户数" value={stats.total} />
      <StatsCard title="活跃用户" value={stats.active} color="green" />
      <StatsCard title="非活跃用户" value={stats.inactive} color="orange" />
    </div>

    <!-- 图表 -->
    <div class="chart-section">
      <h2>用户增长趋势</h2>
      {#if chartData}
        <LineChart data={chartData.values} labels={chartData.labels} />
      {/if}
    </div>

    <!-- 最近用户 -->
    <div class="recent-users">
      <h2>最近注册用户</h2>
      <ul>
        {#each users.slice(0, 5) as user}
          <li>
            <a href="/users/{user.id}">{user.name}</a>
            <span>{user.created_at}</span>
          </li>
        {/each}
      </ul>
    </div>
  {/if}
</div>

<style>
  .dashboard { padding: 20px; max-width: 1200px; margin: 0 auto; }
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin: 30px 0;
  }
  .chart-section {
    background: white;
    padding: 20px;
    border-radius: 10px;
    margin: 20px 0;
  }
  .error { color: red; background: #ffebee; padding: 15px; border-radius: 5px; }
</style>
```

### 用户列表页面

```svelte
<!-- src/routes/users/+page.svelte -->
<script>
  import { api } from '$lib/api.js';
  import DataTable from '$lib/components/DataTable.svelte';

  export let data;

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: '姓名' },
    { key: 'email', label: '邮箱' },
    { key: 'role', label: '角色' },
    { key: 'status', label: '状态' }
  ];

  async function handleDelete(id) {
    if (confirm('确定删除？')) {
      await api.users.delete(id);
      // 刷新数据
      location.reload();
    }
  }
</script>

<div>
  <h1>用户管理</h1>
  <a href="/users/new" class="btn">添加用户</a>

  <DataTable data={data.users} {columns}>
    <svelte:fragment slot="actions" let:row>
      <a href="/users/{row.id}">查看</a>
      <button on:click={() => handleDelete(row.id)}>删除</button>
    </svelte:fragment>
  </DataTable>
</div>
```

```javascript
// src/routes/users/+page.js
import { api } from '$lib/api.js';

export async function load() {
  const users = await api.users.getAll();
  return { users };
}
```

---

## Day 5-6: 优化和实时更新

### 轮询更新

```svelte
<script>
  import { onMount, onDestroy } from 'svelte';

  let interval;

  onMount(() => {
    // 每 5 秒刷新一次数据
    interval = setInterval(async () => {
      stats = await api.stats.get();
    }, 5000);
  });

  onDestroy(() => {
    if (interval) clearInterval(interval);
  });
</script>
```

### 错误处理

```javascript
async function fetchWithRetry(fn, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(r => setTimeout(r, 1000 * (i + 1)));
    }
  }
}
```

---

## Day 7: 部署和总结

### 前端构建

```bash
cd frontend
npm run build
npm run preview  # 预览生产版本
```

### 后端部署

```bash
cd backend
go build -o server
./server
```

### 项目检查清单

- [ ] Go 后端 API 完整（CRUD）
- [ ] SvelteKit 前端路由
- [ ] 数据可视化（图表）
- [ ] 数据表格（排序、筛选、分页）
- [ ] 错误处理
- [ ] 响应式设计
- [ ] 代码规范
- [ ] 项目文档

---

## 🎉 恭喜完成 10 周学习！

### 你已经掌握的技能

**前端基础**
✅ HTML、CSS、JavaScript
✅ Flexbox 布局
✅ ES6+ 特性
✅ 异步编程

**Svelte 框架**
✅ 组件化开发
✅ 响应式系统
✅ Store 状态管理
✅ SvelteKit 全栈开发

**数据展示**
✅ 数据表格
✅ 图表可视化
✅ 数据处理

**工程化**
✅ Vite 构建工具
✅ Node.js 和 npm
✅ 模块化开发

**全栈开发**
✅ 前后端分离
✅ RESTful API
✅ 数据持久化

### 下一步建议

1. **深入学习**
   - TypeScript
   - 测试（Vitest）
   - CSS 框架（Tailwind CSS）

2. **实践项目**
   - 个人博客
   - 任务管理系统
   - 数据分析平台

3. **社区参与**
   - GitHub 开源项目
   - Svelte 社区
   - 技术博客

---

👉 [返回主学习计划](frontend-learning-plan.md)
