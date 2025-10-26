# Week 2: CSS 基础与布局

> **学习目标**：掌握 CSS 核心知识和 Flexbox 布局，能够为网页添加样式

**本周学习时长**：7-10 小时
**周末项目**：响应式卡片布局

---

## 📅 本周学习安排

| 天数 | 主题 | 学习时长 | 状态 |
|------|------|----------|------|
| Day 1 | CSS 基础、选择器、盒模型 | 1.5-2h | ⬜ |
| Day 2 | 颜色、字体、文本样式 | 1-1.5h | ⬜ |
| Day 3 | Flexbox 布局（上） | 1.5-2h | ⬜ |
| Day 4 | Flexbox 布局（下） | 1.5-2h | ⬜ |
| Day 5 | 定位（relative, absolute, fixed） | 1-1.5h | ⬜ |
| Day 6 | 响应式设计、媒体查询 | 1-1.5h | ⬜ |
| Day 7 | 周末项目：响应式卡片布局 | 2-3h | ⬜ |

---

## Day 1: CSS 基础、选择器、盒模型

### 📚 核心知识点

#### 什么是 CSS?

**CSS (Cascading Style Sheets)** 层叠样式表，用于控制网页的样式和布局。

**三种引入方式：**

```html
<!-- 1. 外部样式表（推荐） -->
<link rel="stylesheet" href="styles.css">

<!-- 2. 内部样式表 -->
<style>
  p {
    color: blue;
  }
</style>

<!-- 3. 内联样式（不推荐） -->
<p style="color: blue;">文本</p>
```

#### CSS 选择器

```css
/* 元素选择器 */
p {
  color: blue;
}

/* 类选择器 */
.highlight {
  background-color: yellow;
}

/* ID 选择器 */
#header {
  font-size: 24px;
}

/* 后代选择器 */
div p {
  margin: 10px;
}

/* 子元素选择器 */
div > p {
  padding: 5px;
}

/* 多个选择器 */
h1, h2, h3 {
  font-family: Arial;
}

/* 伪类 */
a:hover {
  color: red;
}

button:active {
  transform: scale(0.95);
}
```

#### 盒模型

CSS 盒模型包含：content、padding、border、margin

```css
.box {
  /* 内容宽度 */
  width: 300px;
  height: 200px;

  /* 内边距 */
  padding: 20px;

  /* 边框 */
  border: 2px solid #333;

  /* 外边距 */
  margin: 10px;

  /* 盒模型类型 */
  box-sizing: border-box; /* 推荐：width 包含 padding 和 border */
}
```

**类比 Go：**
```
CSS 选择器 ≈ Go 中的类型匹配
.class ≈ 接口类型
#id ≈ 具体类型实例
盒模型 ≈ Go 结构体的嵌套结构
```

### 💻 实践练习

#### 练习1：为 Week 1 的个人简介页添加基础样式

```css
/* styles.css */
body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  margin: 0;
  padding: 20px;
  background-color: #f4f4f4;
}

header {
  background-color: #333;
  color: white;
  padding: 20px;
  margin-bottom: 20px;
}

nav ul {
  list-style: none;
  padding: 0;
}

nav ul li {
  display: inline;
  margin-right: 15px;
}

nav a {
  color: white;
  text-decoration: none;
}

nav a:hover {
  text-decoration: underline;
}

section {
  background-color: white;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 5px;
}
```

---

## Day 2: 颜色、字体、文本样式

### 📚 核心知识点

#### 颜色表示

```css
.color-examples {
  /* 关键字 */
  color: red;

  /* 十六进制 */
  color: #ff0000;
  color: #f00; /* 简写 */

  /* RGB */
  color: rgb(255, 0, 0);

  /* RGBA（带透明度） */
  color: rgba(255, 0, 0, 0.5);

  /* HSL */
  color: hsl(0, 100%, 50%);
}
```

#### 字体和文本

```css
.text-styling {
  /* 字体族 */
  font-family: 'Arial', 'Helvetica', sans-serif;

  /* 字体大小 */
  font-size: 16px;

  /* 字重 */
  font-weight: bold; /* 或 400, 700 等 */

  /* 字体样式 */
  font-style: italic;

  /* 行高 */
  line-height: 1.6;

  /* 文本对齐 */
  text-align: center; /* left, right, justify */

  /* 文本装饰 */
  text-decoration: underline;

  /* 文本转换 */
  text-transform: uppercase; /* lowercase, capitalize */

  /* 字母间距 */
  letter-spacing: 2px;

  /* 单词间距 */
  word-spacing: 5px;
}
```

### 💻 实践练习

创建一个美化的文章页面：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>文章样式</title>
  <style>
    body {
      font-family: 'Georgia', serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background-color: #fafafa;
    }

    h1 {
      font-size: 2.5rem;
      color: #2c3e50;
      text-align: center;
      margin-bottom: 10px;
    }

    .meta {
      text-align: center;
      color: #7f8c8d;
      font-size: 0.9rem;
      margin-bottom: 30px;
    }

    p {
      font-size: 1.1rem;
      line-height: 1.8;
      color: #34495e;
      margin-bottom: 1.5rem;
    }

    .highlight {
      background-color: #fff3cd;
      padding: 2px 5px;
      border-radius: 3px;
    }
  </style>
</head>
<body>
  <article>
    <h1>Go 语言并发编程</h1>
    <p class="meta">作者：张三 | 2024-01-15</p>

    <p>Go 语言的<span class="highlight">并发模型</span>是其最大的特色之一...</p>
  </article>
</body>
</html>
```

---

## Day 3-4: Flexbox 布局

### 📚 核心知识点

Flexbox 是现代 CSS 布局的核心，必须掌握！

#### Flex 容器属性

```css
.container {
  display: flex; /* 启用 Flexbox */

  /* 主轴方向 */
  flex-direction: row; /* row, column, row-reverse, column-reverse */

  /* 换行 */
  flex-wrap: wrap; /* nowrap, wrap, wrap-reverse */

  /* 主轴对齐 */
  justify-content: center; /* flex-start, flex-end, space-between, space-around */

  /* 交叉轴对齐 */
  align-items: center; /* flex-start, flex-end, stretch, baseline */

  /* 间距 */
  gap: 20px; /* 子元素间距 */
}
```

#### Flex 子项属性

```css
.item {
  /* 扩展比例 */
  flex-grow: 1;

  /* 收缩比例 */
  flex-shrink: 1;

  /* 基础尺寸 */
  flex-basis: 200px;

  /* 简写 */
  flex: 1; /* flex-grow flex-shrink flex-basis */

  /* 单独对齐 */
  align-self: flex-start;
}
```

### 💻 实践练习

#### 练习：创建导航栏

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>Flexbox 导航栏</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #333;
      padding: 1rem 2rem;
    }

    .logo {
      color: white;
      font-size: 1.5rem;
      font-weight: bold;
    }

    .nav-links {
      display: flex;
      gap: 2rem;
      list-style: none;
    }

    .nav-links a {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 5px;
      transition: background-color 0.3s;
    }

    .nav-links a:hover {
      background-color: #555;
    }
  </style>
</head>
<body>
  <nav>
    <div class="logo">我的网站</div>
    <ul class="nav-links">
      <li><a href="#home">首页</a></li>
      <li><a href="#about">关于</a></li>
      <li><a href="#services">服务</a></li>
      <li><a href="#contact">联系</a></li>
    </ul>
  </nav>
</body>
</html>
```

#### 练习：卡片布局

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>卡片布局</title>
  <style>
    body {
      padding: 20px;
      background-color: #f0f0f0;
    }

    .cards-container {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .card {
      flex: 1 1 300px; /* 最小宽度 300px，自动换行 */
      background-color: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .card h3 {
      margin-bottom: 10px;
      color: #333;
    }

    .card p {
      color: #666;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <div class="cards-container">
    <div class="card">
      <h3>Go 语言</h3>
      <p>高效的后端编程语言</p>
    </div>
    <div class="card">
      <h3>Docker</h3>
      <p>容器化技术</p>
    </div>
    <div class="card">
      <h3>Kubernetes</h3>
      <p>容器编排平台</p>
    </div>
  </div>
</body>
</html>
```

---

## Day 5: 定位

### 📚 核心知识点

```css
/* Static（默认） */
.static {
  position: static;
}

/* Relative（相对定位） */
.relative {
  position: relative;
  top: 10px;
  left: 20px;
}

/* Absolute（绝对定位） */
.absolute {
  position: absolute;
  top: 0;
  right: 0;
}

/* Fixed（固定定位） */
.fixed {
  position: fixed;
  bottom: 20px;
  right: 20px;
}

/* Sticky（粘性定位） */
.sticky {
  position: sticky;
  top: 0;
}
```

### 💻 实践练习

```html
<!-- 返回顶部按钮 -->
<style>
  .back-to-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    background-color: #333;
    color: white;
    padding: 15px 20px;
    border-radius: 50%;
    text-decoration: none;
  }
</style>

<a href="#top" class="back-to-top">↑</a>
```

---

## Day 6: 响应式设计

### 📚 核心知识点

#### 媒体查询

```css
/* 移动端优先 */
.container {
  width: 100%;
  padding: 10px;
}

/* 平板 */
@media (min-width: 768px) {
  .container {
    width: 750px;
    margin: 0 auto;
  }
}

/* 桌面 */
@media (min-width: 1024px) {
  .container {
    width: 1000px;
  }
}
```

### 💻 实践练习

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>响应式布局</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .grid {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      padding: 20px;
    }

    .item {
      background-color: #3498db;
      color: white;
      padding: 30px;
      border-radius: 5px;
      flex: 1 1 100%; /* 移动端：全宽 */
    }

    /* 平板：2列 */
    @media (min-width: 768px) {
      .item {
        flex: 1 1 calc(50% - 10px);
      }
    }

    /* 桌面：3列 */
    @media (min-width: 1024px) {
      .item {
        flex: 1 1 calc(33.333% - 14px);
      }
    }
  </style>
</head>
<body>
  <div class="grid">
    <div class="item">项目 1</div>
    <div class="item">项目 2</div>
    <div class="item">项目 3</div>
    <div class="item">项目 4</div>
    <div class="item">项目 5</div>
    <div class="item">项目 6</div>
  </div>
</body>
</html>
```

---

## Day 7: 周末项目 - 响应式卡片布局

### 🎯 项目要求

创建一个响应式的项目展示页面，包含：

1. 导航栏（Flexbox 布局）
2. 项目卡片（自适应布局）
3. 响应式设计（移动端、平板、桌面）
4. 悬停效果

### 💻 完整代码示例

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>项目展示</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      background-color: #f4f4f4;
    }

    /* 导航栏 */
    header {
      background-color: #2c3e50;
      color: white;
      padding: 1rem 0;
      position: sticky;
      top: 0;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }

    nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: bold;
    }

    .nav-links {
      display: flex;
      gap: 2rem;
      list-style: none;
    }

    .nav-links a {
      color: white;
      text-decoration: none;
      transition: color 0.3s;
    }

    .nav-links a:hover {
      color: #3498db;
    }

    /* 主要内容 */
    main {
      max-width: 1200px;
      margin: 40px auto;
      padding: 0 20px;
    }

    h1 {
      text-align: center;
      margin-bottom: 40px;
      color: #2c3e50;
    }

    /* 卡片容器 */
    .cards {
      display: flex;
      flex-wrap: wrap;
      gap: 30px;
    }

    /* 卡片 */
    .card {
      background-color: white;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
      flex: 1 1 100%; /* 移动端：全宽 */
    }

    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 15px rgba(0,0,0,0.2);
    }

    .card img {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }

    .card-content {
      padding: 20px;
    }

    .card h2 {
      margin-bottom: 10px;
      color: #2c3e50;
    }

    .card p {
      color: #7f8c8d;
      margin-bottom: 15px;
    }

    .card .tags {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 15px;
    }

    .tag {
      background-color: #ecf0f1;
      padding: 5px 10px;
      border-radius: 15px;
      font-size: 0.85rem;
      color: #34495e;
    }

    .card a {
      display: inline-block;
      background-color: #3498db;
      color: white;
      padding: 10px 20px;
      border-radius: 5px;
      text-decoration: none;
      transition: background-color 0.3s;
    }

    .card a:hover {
      background-color: #2980b9;
    }

    /* 平板：2列 */
    @media (min-width: 768px) {
      .card {
        flex: 1 1 calc(50% - 15px);
      }
    }

    /* 桌面：3列 */
    @media (min-width: 1024px) {
      .card {
        flex: 1 1 calc(33.333% - 20px);
      }
    }

    /* 页脚 */
    footer {
      background-color: #2c3e50;
      color: white;
      text-align: center;
      padding: 20px;
      margin-top: 40px;
    }
  </style>
</head>
<body>
  <header>
    <nav>
      <div class="logo">我的作品集</div>
      <ul class="nav-links">
        <li><a href="#home">首页</a></li>
        <li><a href="#projects">项目</a></li>
        <li><a href="#about">关于</a></li>
        <li><a href="#contact">联系</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <h1>我的项目</h1>

    <div class="cards">
      <div class="card">
        <img src="https://picsum.photos/400/200?random=1" alt="项目1">
        <div class="card-content">
          <h2>微服务电商平台</h2>
          <p>基于 Go 和 Kubernetes 的大型电商系统</p>
          <div class="tags">
            <span class="tag">Go</span>
            <span class="tag">Kubernetes</span>
            <span class="tag">MySQL</span>
          </div>
          <a href="#" target="_blank">查看详情</a>
        </div>
      </div>

      <div class="card">
        <img src="https://picsum.photos/400/200?random=2" alt="项目2">
        <div class="card-content">
          <h2>实时数据分析</h2>
          <p>高性能实时数据处理平台</p>
          <div class="tags">
            <span class="tag">Go</span>
            <span class="tag">Kafka</span>
            <span class="tag">ClickHouse</span>
          </div>
          <a href="#" target="_blank">查看详情</a>
        </div>
      </div>

      <div class="card">
        <img src="https://picsum.photos/400/200?random=3" alt="项目3">
        <div class="card-content">
          <h2>API 网关</h2>
          <p>企业级 API 网关解决方案</p>
          <div class="tags">
            <span class="tag">Go</span>
            <span class="tag">Redis</span>
            <span class="tag">etcd</span>
          </div>
          <a href="#" target="_blank">查看详情</a>
        </div>
      </div>

      <div class="card">
        <img src="https://picsum.photos/400/200?random=4" alt="项目4">
        <div class="card-content">
          <h2>配置管理系统</h2>
          <p>分布式配置管理工具</p>
          <div class="tags">
            <span class="tag">Go</span>
            <span class="tag">gRPC</span>
          </div>
          <a href="#" target="_blank">查看详情</a>
        </div>
      </div>

      <div class="card">
        <img src="https://picsum.photos/400/200?random=5" alt="项目5">
        <div class="card-content">
          <h2>监控告警平台</h2>
          <p>微服务监控和告警系统</p>
          <div class="tags">
            <span class="tag">Go</span>
            <span class="tag">Prometheus</span>
            <span class="tag">Grafana</span>
          </div>
          <a href="#" target="_blank">查看详情</a>
        </div>
      </div>

      <div class="card">
        <img src="https://picsum.photos/400/200?random=6" alt="项目6">
        <div class="card-content">
          <h2>日志收集系统</h2>
          <p>分布式日志收集和分析</p>
          <div class="tags">
            <span class="tag">Go</span>
            <span class="tag">Elasticsearch</span>
          </div>
          <a href="#" target="_blank">查看详情</a>
        </div>
      </div>
    </div>
  </main>

  <footer>
    <p>&copy; 2024 我的作品集. 保留所有权利.</p>
  </footer>
</body>
</html>
```

### ✅ 项目检查清单

- [ ] 响应式布局（移动端、平板、桌面）
- [ ] Flexbox 布局
- [ ] 卡片悬停效果
- [ ] 固定导航栏
- [ ] 代码整洁，注释清晰

---

## 📝 Week 2 总结

### 本周掌握的技能

✅ CSS 基础语法和选择器
✅ 盒模型和布局
✅ Flexbox 布局（重点）
✅ 颜色、字体、文本样式
✅ 定位（relative, absolute, fixed, sticky）
✅ 响应式设计和媒体查询

### 下周预告

**Week 3: JavaScript 基础** - 让网页动起来！

---

👉 [返回主学习计划](frontend-learning-plan.md) | [开始 Week 3](week-03-javascript-fundamentals.md)
