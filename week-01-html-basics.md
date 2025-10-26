# Week 1: HTML 基础

> **学习目标**：掌握 HTML 核心标签和页面结构，能够手写一个完整的 HTML 页面

**本周学习时长**：7-10 小时
**周末项目**：个人简介页面

---

## 📅 本周学习安排

| 天数 | 主题 | 学习时长 | 状态 |
|------|------|----------|------|
| Day 1 | HTML 基础概念、文档结构 | 1-1.5h | ⬜ |
| Day 2 | 文本标签 | 1-1.5h | ⬜ |
| Day 3 | 链接与图片 | 1-1.5h | ⬜ |
| Day 4 | 列表 | 1-1.5h | ⬜ |
| Day 5 | 表单元素 | 1.5-2h | ⬜ |
| Day 6 | 语义化标签 | 1-1.5h | ⬜ |
| Day 7 | 周末项目：个人简介页面 | 2-3h | ⬜ |

---

## Day 1: HTML 基础概念、文档结构

### 📅 学习目标 (5分钟)
- 理解什么是 HTML
- 了解 HTML 文档的基本结构
- 学会创建第一个 HTML 文件

### 📚 核心知识点 (30-40分钟)

#### 知识点1：什么是 HTML？

**HTML (HyperText Markup Language)** 是用于创建网页的标记语言。它不是编程语言，而是一种描述网页内容和结构的方式。

**关键概念：**
- **标签（Tag）**：用尖括号包裹的关键字，如 `<p>`, `<div>`
- **元素（Element）**：开始标签 + 内容 + 结束标签
- **属性（Attribute）**：给标签添加额外信息，如 `<a href="...">`

**类比 Go：**
```
HTML 标签 ≈ Go 中的结构体字段标签
HTML 元素 ≈ Go 中的结构体实例
HTML 属性 ≈ Go 结构体的字段值
```

#### 知识点2：HTML 文档基本结构

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>我的第一个网页</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>这是我的第一个 HTML 页面。</p>
</body>
</html>
```

**结构说明：**
- `<!DOCTYPE html>` - 声明文档类型（HTML5）
- `<html>` - 根元素，包含整个页面
- `<head>` - 头部，包含元数据（不会在页面上显示）
- `<meta charset="UTF-8">` - 设置字符编码
- `<meta name="viewport" ...>` - 响应式设计必需（移动端适配）
- `<title>` - 页面标题（显示在浏览器标签页）
- `<body>` - 主体，包含页面可见内容

**关键要点：**
- 所有 HTML 标签都要闭合（除了自闭合标签如 `<img>`, `<br>`）
- 标签可以嵌套，但要正确嵌套
- HTML 对大小写不敏感，但推荐使用小写

#### 知识点3：HTML 注释

```html
<!-- 这是一个注释，不会在页面上显示 -->
<p>这会显示</p>
```

**快捷键（VS Code）**：
- Windows/Linux: `Ctrl + /`
- Mac: `Cmd + /`

### 💻 实践练习 (40-50分钟)

#### 练习1：创建第一个 HTML 文件

**任务描述：**
1. 在你的工作目录创建一个文件 `day1-practice.html`
2. 编写一个包含基本结构的 HTML 文件
3. 在 body 中添加一个标题和一段文字
4. 用浏览器打开这个文件

**提示：**
- 使用 VS Code 的快捷键：输入 `!` 然后按 `Tab`，自动生成 HTML 模板
- 在 VS Code 中右键点击文件，选择 "Open with Live Server"（需要安装 Live Server 扩展）

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Day 1 练习</title>
</head>
<body>
    <h1>欢迎来到前端世界</h1>
    <p>我是一名 Golang 后端程序员，现在开始学习前端开发。</p>
    <p>这是我的第一个 HTML 页面！</p>
</body>
</html>
```

#### 练习2：理解标签嵌套

**任务描述：**
修改上面的 HTML 文件，添加以下嵌套结构：
- 在 body 中创建一个 `<div>`
- 在 `<div>` 中添加一个标题和两段文字
- 添加注释标注不同的区域

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>标签嵌套练习</title>
</head>
<body>
    <!-- 主要内容区域 -->
    <div>
        <h1>关于我</h1>
        <p>我叫张三，是一名后端开发工程师。</p>
        <p>我主要使用 Go 语言开发后端服务。</p>
    </div>

    <!-- 技能区域 -->
    <div>
        <h2>我的技能</h2>
        <p>Go、Docker、Kubernetes</p>
    </div>
</body>
</html>
```

#### 练习3：实验不同的标题级别

**任务描述：**
创建一个新文件，展示 h1 到 h6 的所有标题级别

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>标题级别</title>
</head>
<body>
    <h1>一级标题 - 最重要</h1>
    <h2>二级标题</h2>
    <h3>三级标题</h3>
    <h4>四级标题</h4>
    <h5>五级标题</h5>
    <h6>六级标题 - 最不重要</h6>

    <p>注意：每个页面只应该有一个 h1 标签（SEO 最佳实践）</p>
</body>
</html>
```

### ✅ 今日检查清单
- [ ] 理解 HTML 是什么
- [ ] 知道 HTML 文档的基本结构
- [ ] 能够创建并在浏览器中打开 HTML 文件
- [ ] 了解 `<head>` 和 `<body>` 的区别
- [ ] 会使用 h1-h6 标题标签
- [ ] 会使用 HTML 注释

### 📖 拓展资源
- [MDN: HTML 入门](https://developer.mozilla.org/zh-CN/docs/Learn/HTML/Introduction_to_HTML)
- [MDN: HTML 元素参考](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element)

### 💡 小贴士
- **VS Code 扩展推荐**：安装 "Live Server" 扩展，可以实时预览 HTML 文件
- **快捷键**：学会使用 `!` + `Tab` 快速生成 HTML 模板
- **调试**：使用浏览器的"查看源代码"功能（右键 → 查看网页源代码）查看 HTML 结构

---

## Day 2: 文本标签

### 📅 学习目标 (5分钟)
- 掌握常用的文本标签
- 理解块级元素和内联元素的区别
- 能够格式化文本内容

### 📚 核心知识点 (30-40分钟)

#### 知识点1：常用文本标签

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>文本标签示例</title>
</head>
<body>
    <!-- 段落 -->
    <p>这是一个段落。段落之间会有间距。</p>
    <p>这是另一个段落。</p>

    <!-- 换行 -->
    <p>第一行<br>第二行</p>

    <!-- 文本强调 -->
    <p>这是<strong>重要文本</strong>（粗体，语义化强调）</p>
    <p>这是<b>粗体文本</b>（仅样式，无语义）</p>

    <p>这是<em>强调文本</em>（斜体，语义化强调）</p>
    <p>这是<i>斜体文本</i>（仅样式，无语义）</p>

    <!-- 其他文本格式 -->
    <p>这是<mark>高亮文本</mark></p>
    <p>这是<small>小号文本</small></p>
    <p>这是<del>删除文本</del></p>
    <p>这是<ins>插入文本</ins></p>
    <p>这是<sub>下标</sub>和<sup>上标</sup></p>

    <!-- 代码和预格式化 -->
    <p>使用 <code>console.log()</code> 输出日志</p>

    <pre>
    这是预格式化文本
    保留    空格和
    换行
    </pre>
</body>
</html>
```

**标签说明：**

| 标签 | 用途 | 类型 | 说明 |
|------|------|------|------|
| `<p>` | 段落 | 块级 | 段落之间自动有间距 |
| `<br>` | 换行 | 内联 | 单标签，无需闭合 |
| `<strong>` | 重要文本 | 内联 | 语义化强调，默认粗体 |
| `<b>` | 粗体 | 内联 | 仅样式，无语义 |
| `<em>` | 强调 | 内联 | 语义化强调，默认斜体 |
| `<i>` | 斜体 | 内联 | 仅样式，无语义 |
| `<mark>` | 高亮 | 内联 | 标记重要内容 |
| `<code>` | 代码 | 内联 | 显示代码片段 |
| `<pre>` | 预格式化 | 块级 | 保留空格和换行 |

**关键要点：**
- **块级元素**：独占一行（如 `<p>`, `<div>`, `<h1>`）
- **内联元素**：不换行（如 `<span>`, `<strong>`, `<a>`）
- **语义化**：优先使用 `<strong>` 和 `<em>` 而不是 `<b>` 和 `<i>`

#### 知识点2：块级 vs 内联元素

**代码示例：**
```html
<!-- 块级元素：独占一行 -->
<div>这是一个 div（块级）</div>
<div>这是另一个 div</div>

<!-- 内联元素：不换行 -->
<span>这是一个 span（内联）</span>
<span>这是另一个 span</span>
```

**浏览器显示效果：**
```
这是一个 div（块级）
这是另一个 div
这是一个 span（内联）这是另一个 span
```

**类比 Go：**
```
块级元素 ≈ Go 中的独立语句（每行一个）
内联元素 ≈ Go 中的表达式（可以组合在一行）
```

#### 知识点3：div 和 span

**代码示例：**
```html
<!-- div: 通用块级容器 -->
<div>
    <h2>区域标题</h2>
    <p>这是一个内容区域</p>
</div>

<!-- span: 通用内联容器 -->
<p>这是一个包含<span>特殊文本</span>的段落</p>
```

**用途：**
- `<div>` - 用于页面布局和分组块级内容
- `<span>` - 用于标记和样式化文本的一部分

### 💻 实践练习 (40-50分钟)

#### 练习1：创建个人介绍

**任务描述：**
创建一个 HTML 文件，介绍你自己，要求：
- 使用 h1 作为页面标题
- 至少 3 个段落
- 使用 strong 和 em 强调关键词
- 使用 br 在段落中换行

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>关于我</title>
</head>
<body>
    <h1>张三 - 后端工程师</h1>

    <p>
        你好！我是<strong>张三</strong>，一名<em>Golang 后端工程师</em>。<br>
        我有 5 年的后端开发经验。
    </p>

    <p>
        我主要从事<strong>微服务架构</strong>的设计和开发。<br>
        熟悉 Go、Docker、Kubernetes 等技术栈。
    </p>

    <p>
        目前我正在学习<em>前端开发</em>，希望成为一名<strong>全栈工程师</strong>。
    </p>
</body>
</html>
```

#### 练习2：技术博客文章

**任务描述：**
创建一个技术文章页面，包含：
- 文章标题（h1）
- 作者和日期
- 多个段落
- 代码示例（使用 `<code>` 标签）
- 重要提示（使用 `<mark>` 标签）

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>Go 语言入门</title>
</head>
<body>
    <h1>Go 语言快速入门</h1>

    <p>
        <strong>作者：</strong>张三<br>
        <strong>日期：</strong>2024-01-15
    </p>

    <h2>Hello World</h2>
    <p>
        在 Go 中，最简单的程序是 Hello World。<br>
        使用 <code>fmt.Println()</code> 函数可以输出文本。
    </p>

    <p>
        <mark>注意：</mark>Go 程序必须在 <code>main</code> 包中定义 <code>main</code> 函数。
    </p>

    <h2>变量声明</h2>
    <p>
        Go 支持多种变量声明方式：<br>
        使用 <code>var</code> 关键字或短变量声明 <code>:=</code>
    </p>
</body>
</html>
```

#### 练习3：实验块级和内联元素

**任务描述：**
创建一个页面，对比块级元素和内联元素的显示效果

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>块级 vs 内联</title>
</head>
<body>
    <h1>块级元素示例</h1>
    <div>第一个 div</div>
    <div>第二个 div</div>
    <div>第三个 div</div>

    <h1>内联元素示例</h1>
    <span>第一个 span</span>
    <span>第二个 span</span>
    <span>第三个 span</span>

    <h1>混合使用</h1>
    <div>
        这是一个 div，包含
        <span>第一个 span</span>、
        <span>第二个 span</span>和
        <span>第三个 span</span>
    </div>
</body>
</html>
```

### ✅ 今日检查清单
- [ ] 掌握 p, strong, em, code 等文本标签
- [ ] 理解块级元素和内联元素的区别
- [ ] 知道何时使用 div 和 span
- [ ] 能够使用标签格式化文本内容

### 📖 拓展资源
- [MDN: HTML 文本基础](https://developer.mozilla.org/zh-CN/docs/Learn/HTML/Introduction_to_HTML/HTML_text_fundamentals)
- [MDN: 块级元素](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Block-level_elements)
- [MDN: 内联元素](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Inline_elements)

### 💡 小贴士
- **语义化优先**：使用有语义的标签（strong, em）而不是纯样式标签（b, i）
- **div 和 span**：div 用于布局分组，span 用于标记文本
- **代码格式**：适当的缩进让 HTML 更易读

---

## Day 3: 链接与图片

### 📅 学习目标 (5分钟)
- 掌握 `<a>` 标签创建链接
- 掌握 `<img>` 标签显示图片
- 了解相对路径和绝对路径

### 📚 核心知识点 (30-40分钟)

#### 知识点1：链接（`<a>` 标签）

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>链接示例</title>
</head>
<body>
    <h1>链接示例</h1>

    <!-- 外部链接 -->
    <p>
        访问 <a href="https://golang.org">Go 官网</a>
    </p>

    <!-- 在新标签页打开 -->
    <p>
        <a href="https://github.com" target="_blank">GitHub</a>（新标签页打开）
    </p>

    <!-- 相对路径链接 -->
    <p>
        <a href="day1-practice.html">返回 Day 1 练习</a>
    </p>

    <!-- 邮件链接 -->
    <p>
        <a href="mailto:zhangsan@example.com">发邮件给我</a>
    </p>

    <!-- 页面锚点 -->
    <p>
        <a href="#section2">跳转到第二部分</a>
    </p>

    <h2 id="section2">第二部分</h2>
    <p>这是页面的第二部分内容...</p>
</body>
</html>
```

**属性说明：**
- `href` - 链接地址（必需）
- `target="_blank"` - 在新标签页打开
- `title` - 鼠标悬停时的提示文本

**链接类型：**
1. **外部链接**：完整 URL（`https://...`）
2. **相对链接**：同一网站内的其他页面
3. **邮件链接**：`mailto:email@example.com`
4. **电话链接**：`tel:13800138000`
5. **锚点链接**：`#id` 跳转到页面内的元素

#### 知识点2：图片（`<img>` 标签）

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>图片示例</title>
</head>
<body>
    <h1>图片示例</h1>

    <!-- 基本图片 -->
    <img src="avatar.jpg" alt="我的头像">

    <!-- 设置宽度和高度 -->
    <img src="logo.png" alt="Logo" width="200" height="100">

    <!-- 网络图片 -->
    <img src="https://picsum.photos/300/200" alt="随机图片">

    <!-- 图片 + 链接 -->
    <a href="https://example.com">
        <img src="banner.jpg" alt="点击查看详情">
    </a>
</body>
</html>
```

**属性说明：**
- `src` - 图片路径（必需）
- `alt` - 替代文本（必需，accessibility）
- `width` - 宽度（可选，单位像素）
- `height` - 高度（可选，单位像素）
- `title` - 鼠标悬停提示

**关键要点：**
- **alt 属性非常重要**：
  - 图片加载失败时显示
  - 屏幕阅读器会读取 alt 文本
  - 对 SEO 有帮助
- **图片格式选择**：
  - JPEG/JPG：照片、复杂图像
  - PNG：需要透明背景
  - SVG：图标、Logo（矢量图）
  - WebP：现代格式，体积小

#### 知识点3：路径（相对路径 vs 绝对路径）

**目录结构示例：**
```
project/
├── index.html
├── about.html
├── images/
│   ├── avatar.jpg
│   └── logo.png
└── pages/
    └── contact.html
```

**路径示例：**
```html
<!-- 在 index.html 中 -->

<!-- 相对路径：同级目录 -->
<a href="about.html">关于我们</a>

<!-- 相对路径：子目录 -->
<img src="images/avatar.jpg" alt="头像">

<!-- 相对路径：父目录（../ 表示上一级） -->
<!-- 在 pages/contact.html 中引用图片 -->
<img src="../images/logo.png" alt="Logo">

<!-- 绝对路径：从根目录开始 -->
<img src="/images/avatar.jpg" alt="头像">

<!-- 完整 URL -->
<img src="https://example.com/images/avatar.jpg" alt="头像">
```

**路径规则：**
- `.` - 当前目录
- `..` - 上一级目录
- `/` - 根目录
- `相对路径` - 相对于当前文件的位置
- `绝对路径` - 从网站根目录开始

**类比 Go：**
```
相对路径 ≈ Go 中的相对包导入（import "./utils"）
绝对路径 ≈ Go 中的绝对包导入（import "github.com/..."）
```

### 💻 实践练习 (40-50分钟)

#### 练习1：创建导航栏

**任务描述：**
创建一个包含导航栏的页面，导航栏包含：
- 首页
- 关于（新标签页打开）
- GitHub 链接（外部链接）
- 联系方式（邮件链接）

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>我的网站</title>
</head>
<body>
    <h1>欢迎来到我的网站</h1>

    <!-- 导航栏 -->
    <nav>
        <a href="index.html">首页</a> |
        <a href="about.html" target="_blank">关于</a> |
        <a href="https://github.com/yourname" target="_blank">GitHub</a> |
        <a href="mailto:your@email.com">联系我</a>
    </nav>

    <hr> <!-- 水平线 -->

    <h2>主要内容</h2>
    <p>这是网站的主要内容...</p>
</body>
</html>
```

#### 练习2：图片画廊

**任务描述：**
创建一个简单的图片画廊页面：
- 显示 3-5 张图片
- 每张图片有描述文字
- 点击图片可以打开大图（使用链接）

**提示：**
- 可以使用 https://picsum.photos/ 获取测试图片
- 格式：`https://picsum.photos/宽/高`

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>我的图片画廊</title>
</head>
<body>
    <h1>我的图片画廊</h1>

    <div>
        <h2>风景照片</h2>
        <a href="https://picsum.photos/800/600?random=1" target="_blank">
            <img src="https://picsum.photos/300/200?random=1" alt="风景1">
        </a>
        <p>美丽的自然风光</p>
    </div>

    <div>
        <h2>城市夜景</h2>
        <a href="https://picsum.photos/800/600?random=2" target="_blank">
            <img src="https://picsum.photos/300/200?random=2" alt="城市">
        </a>
        <p>繁华的都市夜景</p>
    </div>

    <div>
        <h2>山川河流</h2>
        <a href="https://picsum.photos/800/600?random=3" target="_blank">
            <img src="https://picsum.photos/300/200?random=3" alt="山川">
        </a>
        <p>壮丽的山川景色</p>
    </div>
</body>
</html>
```

#### 练习3：个人名片

**任务描述：**
创建一个个人名片页面，包含：
- 头像（可以用 https://ui-avatars.com/api/?name=Your+Name&size=200 生成）
- 姓名
- 职位
- 社交媒体链接（GitHub, 邮箱等）

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>张三的名片</title>
</head>
<body>
    <h1>个人名片</h1>

    <!-- 头像 -->
    <div>
        <img src="https://ui-avatars.com/api/?name=Zhang+San&size=200"
             alt="张三的头像"
             width="200"
             height="200">
    </div>

    <!-- 个人信息 -->
    <div>
        <h2>张三</h2>
        <p><strong>职位：</strong>Golang 后端工程师</p>
        <p><strong>经验：</strong>5年</p>
    </div>

    <!-- 联系方式 -->
    <div>
        <h3>联系我</h3>
        <p>
            <a href="https://github.com/zhangsan" target="_blank">GitHub</a> |
            <a href="mailto:zhangsan@example.com">Email</a> |
            <a href="tel:13800138000">Phone</a>
        </p>
    </div>

    <!-- 简介 -->
    <div>
        <h3>关于我</h3>
        <p>
            我是一名专注于微服务架构的后端工程师，<br>
            熟悉 Go、Docker、Kubernetes 等技术。<br>
            目前正在学习前端开发，希望成为全栈工程师。
        </p>
    </div>
</body>
</html>
```

### ✅ 今日检查清单
- [ ] 掌握 `<a>` 标签的基本用法
- [ ] 知道如何在新标签页打开链接
- [ ] 掌握 `<img>` 标签显示图片
- [ ] 理解 alt 属性的重要性
- [ ] 了解相对路径和绝对路径的区别
- [ ] 能够创建图片链接

### 📖 拓展资源
- [MDN: 创建超链接](https://developer.mozilla.org/zh-CN/docs/Learn/HTML/Introduction_to_HTML/Creating_hyperlinks)
- [MDN: HTML 中的图片](https://developer.mozilla.org/zh-CN/docs/Learn/HTML/Multimedia_and_embedding/Images_in_HTML)

### 💡 小贴士
- **测试图片服务**：
  - Picsum Photos: https://picsum.photos/
  - UI Avatars: https://ui-avatars.com/
  - Placeholder.com: https://placeholder.com/
- **图片优化**：在正式项目中，注意压缩图片以提升加载速度
- **无障碍性**：始终为图片添加有意义的 alt 文本

---

## Day 4: 列表

### 📅 学习目标 (5分钟)
- 掌握无序列表（ul）和有序列表（ol）
- 学会嵌套列表
- 了解描述列表（dl）

### 📚 核心知识点 (30-40分钟)

#### 知识点1：无序列表（Unordered List）

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>无序列表</title>
</head>
<body>
    <h1>我的技能</h1>

    <ul>
        <li>Go 语言</li>
        <li>Docker</li>
        <li>Kubernetes</li>
        <li>MySQL</li>
        <li>Redis</li>
    </ul>
</body>
</html>
```

**说明：**
- `<ul>` - Unordered List（无序列表）
- `<li>` - List Item（列表项）
- 默认显示为圆点标记（可通过 CSS 修改）

#### 知识点2：有序列表（Ordered List）

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>有序列表</title>
</head>
<body>
    <h1>学习步骤</h1>

    <ol>
        <li>学习 HTML 基础</li>
        <li>学习 CSS 样式</li>
        <li>学习 JavaScript</li>
        <li>学习 Svelte 框架</li>
        <li>开发实战项目</li>
    </ol>

    <h2>自定义起始编号</h2>
    <ol start="5">
        <li>这是第 5 项</li>
        <li>这是第 6 项</li>
    </ol>

    <h2>反向编号</h2>
    <ol reversed>
        <li>第一项（显示为 3）</li>
        <li>第二项（显示为 2）</li>
        <li>第三项（显示为 1）</li>
    </ol>
</body>
</html>
```

**属性：**
- `start` - 起始编号
- `reversed` - 反向编号
- `type` - 编号类型（1, A, a, I, i）

#### 知识点3：嵌套列表

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>嵌套列表</title>
</head>
<body>
    <h1>前端技术栈</h1>

    <ul>
        <li>HTML
            <ul>
                <li>语义化标签</li>
                <li>表单元素</li>
                <li>多媒体元素</li>
            </ul>
        </li>

        <li>CSS
            <ul>
                <li>选择器</li>
                <li>Flexbox 布局</li>
                <li>Grid 布局</li>
                <li>响应式设计</li>
            </ul>
        </li>

        <li>JavaScript
            <ul>
                <li>ES6+ 语法</li>
                <li>DOM 操作</li>
                <li>异步编程
                    <ul>
                        <li>Promise</li>
                        <li>async/await</li>
                    </ul>
                </li>
            </ul>
        </li>
    </ul>
</body>
</html>
```

**关键要点：**
- 嵌套列表要放在 `<li>` 标签内
- 可以无限嵌套（但实际使用不建议超过 3 层）
- 可以混合使用 `<ul>` 和 `<ol>`

#### 知识点4：描述列表（Description List）

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>描述列表</title>
</head>
<body>
    <h1>技术术语表</h1>

    <dl>
        <dt>HTML</dt>
        <dd>超文本标记语言，用于创建网页结构</dd>

        <dt>CSS</dt>
        <dd>层叠样式表，用于控制网页样式</dd>

        <dt>JavaScript</dt>
        <dd>编程语言，用于网页交互和逻辑</dd>

        <dt>Svelte</dt>
        <dd>现代前端框架，编译时优化</dd>
        <dd>响应式系统简单直观</dd> <!-- 一个术语可以有多个描述 -->
    </dl>
</body>
</html>
```

**说明：**
- `<dl>` - Description List（描述列表）
- `<dt>` - Description Term（术语）
- `<dd>` - Description Detail（描述）
- 适用于术语表、FAQ、元数据等

**类比 Go：**
```
<ul>/<ol> ≈ Go 中的 slice/array
<li> ≈ slice 中的元素
<dl> ≈ Go 中的 map（键值对）
<dt> ≈ map 的 key
<dd> ≈ map 的 value
```

### 💻 实践练习 (40-50分钟)

#### 练习1：技能清单

**任务描述：**
创建一个页面，展示你的技能分类：
- 编程语言（无序列表）
- 框架和工具（无序列表）
- 数据库（无序列表）

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>我的技能清单</title>
</head>
<body>
    <h1>我的技能清单</h1>

    <h2>编程语言</h2>
    <ul>
        <li>Go</li>
        <li>Python</li>
        <li>JavaScript</li>
        <li>SQL</li>
    </ul>

    <h2>框架和工具</h2>
    <ul>
        <li>Gin (Go Web 框架)</li>
        <li>Docker</li>
        <li>Kubernetes</li>
        <li>Git</li>
    </ul>

    <h2>数据库</h2>
    <ul>
        <li>MySQL</li>
        <li>PostgreSQL</li>
        <li>Redis</li>
        <li>MongoDB</li>
    </ul>
</body>
</html>
```

#### 练习2：学习计划

**任务描述：**
创建一个前端学习计划页面，使用有序列表和嵌套列表：
- 第一阶段：基础知识
  - HTML
  - CSS
  - JavaScript
- 第二阶段：框架学习
  - Svelte
  - SvelteKit
- 第三阶段：实战项目

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>前端学习计划</title>
</head>
<body>
    <h1>我的前端学习计划</h1>

    <ol>
        <li>第一阶段：基础知识（4周）
            <ul>
                <li>HTML 基础（1周）</li>
                <li>CSS 基础与布局（1周）</li>
                <li>JavaScript 基础（1周）</li>
                <li>JavaScript 进阶（1周）</li>
            </ul>
        </li>

        <li>第二阶段：框架学习（3周）
            <ul>
                <li>Node.js 与工具链（1周）</li>
                <li>Svelte 基础（1周）</li>
                <li>Svelte 进阶（1周）</li>
            </ul>
        </li>

        <li>第三阶段：实战项目（3周）
            <ul>
                <li>数据展示专项训练（1周）</li>
                <li>SvelteKit 入门（1周）</li>
                <li>综合实战项目（1周）</li>
            </ul>
        </li>
    </ol>

    <p><strong>总计：</strong>10 周完成前端学习</p>
</body>
</html>
```

#### 练习3：技术词汇表

**任务描述：**
使用描述列表创建一个前端技术词汇表，解释至少 5 个术语

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>前端技术词汇表</title>
</head>
<body>
    <h1>前端技术词汇表</h1>

    <dl>
        <dt>DOM (Document Object Model)</dt>
        <dd>文档对象模型，是 HTML 和 XML 文档的编程接口</dd>
        <dd>允许 JavaScript 动态访问和修改文档内容、结构和样式</dd>

        <dt>SPA (Single Page Application)</dt>
        <dd>单页应用，整个应用只有一个 HTML 页面</dd>
        <dd>通过 JavaScript 动态更新内容，无需重新加载页面</dd>

        <dt>响应式设计</dt>
        <dd>网页能够适应不同屏幕尺寸和设备的设计方法</dd>

        <dt>Flexbox</dt>
        <dd>CSS 弹性盒子布局模型</dd>
        <dd>用于创建灵活的响应式布局</dd>

        <dt>API (Application Programming Interface)</dt>
        <dd>应用程序编程接口</dd>
        <dd>前端通过 API 与后端进行数据交互</dd>

        <dt>npm (Node Package Manager)</dt>
        <dd>Node.js 的包管理器</dd>
        <dd>用于安装和管理前端项目的依赖</dd>
    </dl>
</body>
</html>
```

### ✅ 今日检查清单
- [ ] 掌握 `<ul>` 无序列表的用法
- [ ] 掌握 `<ol>` 有序列表的用法
- [ ] 能够创建嵌套列表
- [ ] 了解 `<dl>` 描述列表的用法
- [ ] 知道何时使用不同类型的列表

### 📖 拓展资源
- [MDN: HTML 列表](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/ul)
- [MDN: 有序列表](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/ol)

### 💡 小贴士
- **列表的选择**：
  - 顺序重要？用 `<ol>`
  - 顺序不重要？用 `<ul>`
  - 键值对关系？用 `<dl>`
- **导航菜单**：通常使用 `<ul>` + `<li>` + `<a>` 组合
- **缩进**：嵌套列表要注意代码缩进，保持结构清晰

---

## Day 5: 表单元素

### 📅 学习目标 (5分钟)
- 掌握常用表单元素
- 理解表单的基本结构
- 学会使用不同类型的输入框

### 📚 核心知识点 (30-40分钟)

#### 知识点1：表单基础

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>表单基础</title>
</head>
<body>
    <h1>用户注册</h1>

    <form action="/register" method="POST">
        <!-- 表单内容 -->
        <label for="username">用户名：</label>
        <input type="text" id="username" name="username">

        <br><br>

        <label for="password">密码：</label>
        <input type="password" id="password" name="password">

        <br><br>

        <button type="submit">注册</button>
    </form>
</body>
</html>
```

**关键概念：**
- `<form>` - 表单容器
  - `action` - 提交到的 URL（类似 Go 中的 HTTP 路由）
  - `method` - HTTP 方法（GET 或 POST）
- `<label>` - 标签，`for` 属性关联 input 的 `id`
- `<input>` - 输入框
  - `type` - 输入类型
  - `id` - 元素标识（与 label 关联）
  - `name` - 提交时的字段名（类似 Go 结构体的字段名）
- `<button>` - 按钮
  - `type="submit"` - 提交表单
  - `type="button"` - 普通按钮（需要 JS 处理）
  - `type="reset"` - 重置表单

**类比 Go：**
```go
// HTML 表单提交 ≈ Go 中的结构体
type RegisterForm struct {
    Username string `form:"username"`
    Password string `form:"password"`
}

// name="username" ≈ `form:"username"`
```

#### 知识点2：输入框类型

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>输入框类型</title>
</head>
<body>
    <h1>各种输入框类型</h1>

    <form>
        <!-- 文本输入 -->
        <label for="text">文本：</label>
        <input type="text" id="text" name="text" placeholder="输入文本">
        <br><br>

        <!-- 密码输入 -->
        <label for="pwd">密码：</label>
        <input type="password" id="pwd" name="password" placeholder="输入密码">
        <br><br>

        <!-- 邮箱（自动验证） -->
        <label for="email">邮箱：</label>
        <input type="email" id="email" name="email" placeholder="your@email.com">
        <br><br>

        <!-- 数字（带加减按钮） -->
        <label for="age">年龄：</label>
        <input type="number" id="age" name="age" min="1" max="120">
        <br><br>

        <!-- 日期 -->
        <label for="date">日期：</label>
        <input type="date" id="date" name="date">
        <br><br>

        <!-- 颜色选择器 -->
        <label for="color">颜色：</label>
        <input type="color" id="color" name="color">
        <br><br>

        <!-- 文件上传 -->
        <label for="file">文件：</label>
        <input type="file" id="file" name="file">
        <br><br>

        <!-- URL -->
        <label for="url">网址：</label>
        <input type="url" id="url" name="website" placeholder="https://example.com">
        <br><br>

        <!-- 电话 -->
        <label for="tel">电话：</label>
        <input type="tel" id="tel" name="phone" placeholder="138-0013-8000">
        <br><br>

        <button type="submit">提交</button>
    </form>
</body>
</html>
```

**常用属性：**
- `placeholder` - 占位符文本
- `required` - 必填字段
- `min`, `max` - 数字/日期的范围
- `maxlength` - 最大字符数
- `readonly` - 只读
- `disabled` - 禁用

#### 知识点3：其他表单元素

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>其他表单元素</title>
</head>
<body>
    <h1>完整表单示例</h1>

    <form>
        <!-- 文本域（多行文本） -->
        <label for="bio">个人简介：</label><br>
        <textarea id="bio" name="bio" rows="4" cols="50" placeholder="介绍一下你自己..."></textarea>
        <br><br>

        <!-- 单选按钮 -->
        <p>性别：</p>
        <input type="radio" id="male" name="gender" value="male">
        <label for="male">男</label>

        <input type="radio" id="female" name="gender" value="female">
        <label for="female">女</label>
        <br><br>

        <!-- 复选框 -->
        <p>兴趣爱好：</p>
        <input type="checkbox" id="coding" name="hobbies" value="coding">
        <label for="coding">编程</label>

        <input type="checkbox" id="reading" name="hobbies" value="reading">
        <label for="reading">阅读</label>

        <input type="checkbox" id="sports" name="hobbies" value="sports">
        <label for="sports">运动</label>
        <br><br>

        <!-- 下拉选择 -->
        <label for="city">城市：</label>
        <select id="city" name="city">
            <option value="">请选择</option>
            <option value="beijing">北京</option>
            <option value="shanghai">上海</option>
            <option value="guangzhou">广州</option>
            <option value="shenzhen">深圳</option>
        </select>
        <br><br>

        <!-- 下拉选择（分组） -->
        <label for="lang">编程语言：</label>
        <select id="lang" name="language">
            <optgroup label="后端语言">
                <option value="go">Go</option>
                <option value="java">Java</option>
                <option value="python">Python</option>
            </optgroup>
            <optgroup label="前端语言">
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
            </optgroup>
        </select>
        <br><br>

        <!-- 隐藏字段 -->
        <input type="hidden" name="user_id" value="12345">

        <!-- 按钮 -->
        <button type="submit">提交</button>
        <button type="reset">重置</button>
        <button type="button">取消</button>
    </form>
</body>
</html>
```

**关键要点：**
- **单选按钮**：同一组的 `name` 必须相同
- **复选框**：可以选多个，`name` 通常相同
- **下拉选择**：`<option>` 的 `value` 是提交的值
- **textarea**：使用 `rows` 和 `cols` 控制大小

### 💻 实践练习 (40-50分钟)

#### 练习1：注册表单

**任务描述：**
创建一个用户注册表单，包含：
- 用户名（必填）
- 邮箱（必填，邮箱格式）
- 密码（必填，最少6位）
- 确认密码（必填）
- 同意条款（复选框）
- 提交和重置按钮

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>用户注册</title>
</head>
<body>
    <h1>用户注册</h1>

    <form action="/register" method="POST">
        <label for="username">用户名：</label>
        <input type="text" id="username" name="username" required minlength="3" maxlength="20">
        <br><br>

        <label for="email">邮箱：</label>
        <input type="email" id="email" name="email" required placeholder="your@email.com">
        <br><br>

        <label for="password">密码：</label>
        <input type="password" id="password" name="password" required minlength="6">
        <br><br>

        <label for="confirm">确认密码：</label>
        <input type="password" id="confirm" name="confirm_password" required minlength="6">
        <br><br>

        <input type="checkbox" id="agree" name="agree" required>
        <label for="agree">我同意服务条款</label>
        <br><br>

        <button type="submit">注册</button>
        <button type="reset">重置</button>
    </form>
</body>
</html>
```

#### 练习2：个人信息表单

**任务描述：**
创建一个个人信息收集表单，包含：
- 姓名
- 性别（单选）
- 出生日期
- 职业（下拉选择）
- 技能（复选框：Go, JavaScript, Python, Docker）
- 个人简介（文本域）

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>个人信息</title>
</head>
<body>
    <h1>个人信息表</h1>

    <form action="/profile" method="POST">
        <label for="name">姓名：</label>
        <input type="text" id="name" name="name" required>
        <br><br>

        <p>性别：</p>
        <input type="radio" id="male" name="gender" value="male" required>
        <label for="male">男</label>

        <input type="radio" id="female" name="gender" value="female">
        <label for="female">女</label>
        <br><br>

        <label for="birthday">出生日期：</label>
        <input type="date" id="birthday" name="birthday">
        <br><br>

        <label for="job">职业：</label>
        <select id="job" name="job">
            <option value="">请选择</option>
            <option value="backend">后端工程师</option>
            <option value="frontend">前端工程师</option>
            <option value="fullstack">全栈工程师</option>
            <option value="devops">DevOps 工程师</option>
            <option value="other">其他</option>
        </select>
        <br><br>

        <p>技能：</p>
        <input type="checkbox" id="go" name="skills" value="go">
        <label for="go">Go</label>

        <input type="checkbox" id="js" name="skills" value="javascript">
        <label for="js">JavaScript</label>

        <input type="checkbox" id="python" name="skills" value="python">
        <label for="python">Python</label>

        <input type="checkbox" id="docker" name="skills" value="docker">
        <label for="docker">Docker</label>
        <br><br>

        <label for="bio">个人简介：</label><br>
        <textarea id="bio" name="bio" rows="5" cols="40" placeholder="简单介绍一下你自己..."></textarea>
        <br><br>

        <button type="submit">提交</button>
        <button type="reset">重置</button>
    </form>
</body>
</html>
```

#### 练习3：反馈表单

**任务描述：**
创建一个用户反馈表单，包含：
- 姓名
- 邮箱
- 反馈类型（下拉：建议、问题、其他）
- 满意度（单选：1-5星）
- 详细反馈（文本域）

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>用户反馈</title>
</head>
<body>
    <h1>用户反馈表单</h1>

    <form action="/feedback" method="POST">
        <label for="name">姓名：</label>
        <input type="text" id="name" name="name" required>
        <br><br>

        <label for="email">邮箱：</label>
        <input type="email" id="email" name="email" required>
        <br><br>

        <label for="type">反馈类型：</label>
        <select id="type" name="feedback_type" required>
            <option value="">请选择</option>
            <option value="suggestion">建议</option>
            <option value="problem">问题</option>
            <option value="bug">Bug 报告</option>
            <option value="other">其他</option>
        </select>
        <br><br>

        <p>满意度：</p>
        <input type="radio" id="star1" name="rating" value="1" required>
        <label for="star1">1星</label>

        <input type="radio" id="star2" name="rating" value="2">
        <label for="star2">2星</label>

        <input type="radio" id="star3" name="rating" value="3">
        <label for="star3">3星</label>

        <input type="radio" id="star4" name="rating" value="4">
        <label for="star4">4星</label>

        <input type="radio" id="star5" name="rating" value="5">
        <label for="star5">5星</label>
        <br><br>

        <label for="message">详细反馈：</label><br>
        <textarea id="message" name="message" rows="6" cols="50" placeholder="请详细描述你的反馈..." required></textarea>
        <br><br>

        <button type="submit">提交反馈</button>
    </form>
</body>
</html>
```

### ✅ 今日检查清单
- [ ] 理解表单的基本结构（form, label, input, button）
- [ ] 掌握各种 input 类型（text, email, password, number, date 等）
- [ ] 掌握 textarea, select, radio, checkbox
- [ ] 了解表单验证属性（required, min, max, minlength 等）
- [ ] 知道 label 的 for 属性和 input 的 id 的关联

### 📖 拓展资源
- [MDN: HTML 表单指南](https://developer.mozilla.org/zh-CN/docs/Learn/Forms)
- [MDN: Input 元素](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/input)

### 💡 小贴士
- **标签关联**：始终为 input 添加 label，并关联 id
- **表单验证**：使用 HTML5 内置验证（required, pattern, min, max 等）
- **用户体验**：使用合适的 input type（email, tel, url 等）会在移动端显示对应键盘
- **后端对接**：注意 input 的 `name` 属性，这是提交给后端的字段名

---

## Day 6: 语义化标签

### 📅 学习目标 (5分钟)
- 理解什么是语义化 HTML
- 掌握 HTML5 语义化标签
- 学会使用语义化标签构建页面结构

### 📚 核心知识点 (30-40分钟)

#### 知识点1：什么是语义化 HTML？

**语义化 HTML** 是指使用有意义的标签来描述内容，而不是仅仅用于样式。

**好处：**
1. **SEO 优化**：搜索引擎更好地理解页面结构
2. **可访问性**：屏幕阅读器能更好地解析内容
3. **代码可读性**：开发者更容易理解页面结构
4. **维护性**：结构清晰，易于维护

**对比示例：**

❌ **非语义化（不推荐）：**
```html
<div class="header">
    <div class="nav">...</div>
</div>
<div class="main">
    <div class="article">...</div>
</div>
<div class="footer">...</div>
```

✅ **语义化（推荐）：**
```html
<header>
    <nav>...</nav>
</header>
<main>
    <article>...</article>
</main>
<footer>...</footer>
```

#### 知识点2：HTML5 语义化标签

**代码示例：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>语义化标签示例</title>
</head>
<body>
    <!-- 页头 -->
    <header>
        <h1>我的网站</h1>
        <p>网站标语或描述</p>

        <!-- 导航 -->
        <nav>
            <ul>
                <li><a href="#home">首页</a></li>
                <li><a href="#about">关于</a></li>
                <li><a href="#contact">联系</a></li>
            </ul>
        </nav>
    </header>

    <!-- 主要内容 -->
    <main>
        <!-- 章节 -->
        <section>
            <h2>最新文章</h2>

            <!-- 文章 -->
            <article>
                <header>
                    <h3>Go 语言入门</h3>
                    <p>作者：张三 | 日期：2024-01-15</p>
                </header>

                <p>文章内容...</p>

                <footer>
                    <p>标签：Go, 编程</p>
                </footer>
            </article>

            <article>
                <header>
                    <h3>Docker 容器化实践</h3>
                    <p>作者：张三 | 日期：2024-01-10</p>
                </header>

                <p>文章内容...</p>

                <footer>
                    <p>标签：Docker, DevOps</p>
                </footer>
            </article>
        </section>

        <!-- 侧边栏 -->
        <aside>
            <h3>关于作者</h3>
            <p>我是一名 Go 后端工程师...</p>
        </aside>
    </main>

    <!-- 页脚 -->
    <footer>
        <p>&copy; 2024 我的网站. 保留所有权利.</p>
    </footer>
</body>
</html>
```

**常用语义化标签：**

| 标签 | 用途 | 说明 |
|------|------|------|
| `<header>` | 页头/区块头部 | 通常包含标题、Logo、导航 |
| `<nav>` | 导航 | 主要导航链接 |
| `<main>` | 主要内容 | 页面的主体内容，每页只能有一个 |
| `<article>` | 文章/独立内容 | 可以独立分发的完整内容 |
| `<section>` | 章节 | 主题性的内容分组 |
| `<aside>` | 侧边栏/附加内容 | 与主内容相关但不是主要内容 |
| `<footer>` | 页脚/区块底部 | 版权、联系方式等 |
| `<figure>` | 图片/图表 | 包含图片和说明 |
| `<figcaption>` | 图片说明 | figure 的标题 |
| `<time>` | 时间/日期 | 标记时间相关内容 |
| `<mark>` | 高亮文本 | 需要强调的文本 |

#### 知识点3：实际应用示例

**完整页面结构：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>技术博客</title>
</head>
<body>
    <header>
        <h1>我的技术博客</h1>
        <nav>
            <ul>
                <li><a href="#home">首页</a></li>
                <li><a href="#articles">文章</a></li>
                <li><a href="#about">关于</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section id="articles">
            <h2>最新文章</h2>

            <article>
                <header>
                    <h3>Go 并发编程</h3>
                    <p>
                        作者：张三 |
                        <time datetime="2024-01-15">2024年1月15日</time>
                    </p>
                </header>

                <p>Go 语言的并发模型基于 <mark>goroutine</mark> 和 <mark>channel</mark>...</p>

                <figure>
                    <img src="goroutine.png" alt="Goroutine 示意图" width="400">
                    <figcaption>图1：Goroutine 工作原理</figcaption>
                </figure>

                <p>更多内容...</p>

                <footer>
                    <p>分类：Go语言 | 标签：并发、goroutine</p>
                </footer>
            </article>
        </section>

        <aside>
            <h3>热门标签</h3>
            <ul>
                <li><a href="#go">Go</a></li>
                <li><a href="#docker">Docker</a></li>
                <li><a href="#k8s">Kubernetes</a></li>
            </ul>
        </aside>
    </main>

    <footer>
        <p>&copy; 2024 我的技术博客</p>
        <p>联系方式：<a href="mailto:zhangsan@example.com">zhangsan@example.com</a></p>
    </footer>
</body>
</html>
```

**关键要点：**
- `<header>` 和 `<footer>` 可以用于整个页面，也可以用于 `<article>` 或 `<section>`
- `<main>` 每个页面只能有一个
- `<article>` 适合博客文章、新闻报道等独立内容
- `<section>` 用于主题性分组
- `<aside>` 适合侧边栏、相关链接等

**类比 Go：**
```
语义化标签 ≈ Go 中有意义的变量/函数命名
<div> ≈ 使用 var a, var b（无意义的命名）
<header>, <article> ≈ 使用 pageHeader, blogArticle（有意义的命名）
```

### 💻 实践练习 (40-50分钟)

#### 练习1：个人博客首页

**任务描述：**
创建一个个人博客首页，使用语义化标签，包含：
- 页头（网站标题 + 导航）
- 主要内容（2-3 篇文章摘要）
- 侧边栏（关于作者）
- 页脚（版权信息）

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>张三的博客</title>
</head>
<body>
    <header>
        <h1>张三的技术博客</h1>
        <p>分享 Go 开发和云原生技术</p>

        <nav>
            <ul>
                <li><a href="#home">首页</a></li>
                <li><a href="#articles">文章</a></li>
                <li><a href="#projects">项目</a></li>
                <li><a href="#about">关于</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section id="latest-posts">
            <h2>最新文章</h2>

            <article>
                <header>
                    <h3><a href="article1.html">Go 微服务实践</a></h3>
                    <p>
                        <time datetime="2024-01-15">2024-01-15</time> |
                        阅读时间：5 分钟
                    </p>
                </header>
                <p>本文介绍如何使用 Go 构建微服务架构...</p>
                <a href="article1.html">阅读更多 &rarr;</a>
            </article>

            <article>
                <header>
                    <h3><a href="article2.html">Docker 容器优化</a></h3>
                    <p>
                        <time datetime="2024-01-10">2024-01-10</time> |
                        阅读时间：8 分钟
                    </p>
                </header>
                <p>分享 Docker 容器镜像优化的实用技巧...</p>
                <a href="article2.html">阅读更多 &rarr;</a>
            </article>

            <article>
                <header>
                    <h3><a href="article3.html">Kubernetes 入门</a></h3>
                    <p>
                        <time datetime="2024-01-05">2024-01-05</time> |
                        阅读时间：10 分钟
                    </p>
                </header>
                <p>从零开始学习 Kubernetes 容器编排...</p>
                <a href="article3.html">阅读更多 &rarr;</a>
            </article>
        </section>

        <aside>
            <h3>关于作者</h3>
            <p>
                我是张三，一名 Go 后端工程师，<br>
                专注于微服务架构和云原生技术。<br>
                目前正在学习前端开发。
            </p>

            <h3>热门标签</h3>
            <ul>
                <li><a href="#go">Go</a></li>
                <li><a href="#docker">Docker</a></li>
                <li><a href="#k8s">Kubernetes</a></li>
                <li><a href="#microservices">微服务</a></li>
            </ul>
        </aside>
    </main>

    <footer>
        <p>&copy; 2024 张三的博客. 保留所有权利.</p>
        <p>
            <a href="mailto:zhangsan@example.com">Email</a> |
            <a href="https://github.com/zhangsan">GitHub</a> |
            <a href="https://twitter.com/zhangsan">Twitter</a>
        </p>
    </footer>
</body>
</html>
```

#### 练习2：文章详情页

**任务描述：**
创建一个文章详情页，包含：
- 文章标题、作者、发布时间
- 文章内容（多个段落、代码示例）
- 图片 + 图片说明（使用 figure 和 figcaption）
- 相关文章（侧边栏）

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>Go 并发编程 - 张三的博客</title>
</head>
<body>
    <header>
        <h1>张三的技术博客</h1>
        <nav>
            <ul>
                <li><a href="index.html">首页</a></li>
                <li><a href="#articles">文章</a></li>
                <li><a href="#about">关于</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <article>
            <header>
                <h2>Go 并发编程最佳实践</h2>
                <p>
                    作者：张三 |
                    发布于：<time datetime="2024-01-15">2024年1月15日</time> |
                    阅读时间：10 分钟
                </p>
            </header>

            <section>
                <h3>引言</h3>
                <p>
                    Go 语言的并发模型是其最大的特色之一。
                    通过 <mark>goroutine</mark> 和 <mark>channel</mark>，
                    我们可以轻松实现高效的并发程序。
                </p>
            </section>

            <section>
                <h3>Goroutine 基础</h3>
                <p>Goroutine 是 Go 中的轻量级线程，创建成本非常低。</p>

                <figure>
                    <img src="https://picsum.photos/600/300" alt="Goroutine 示意图" width="600">
                    <figcaption>图1：Goroutine 的工作原理</figcaption>
                </figure>

                <p>使用 <code>go</code> 关键字可以启动一个新的 goroutine：</p>
                <pre><code>go func() {
    fmt.Println("Hello from goroutine")
}()</code></pre>
            </section>

            <section>
                <h3>Channel 通信</h3>
                <p>Channel 是 goroutine 之间通信的管道...</p>
            </section>

            <footer>
                <p>
                    <strong>分类：</strong>Go语言 |
                    <strong>标签：</strong>并发, goroutine, channel
                </p>
            </footer>
        </article>

        <aside>
            <h3>相关文章</h3>
            <ul>
                <li><a href="#">Go Context 使用指南</a></li>
                <li><a href="#">Go 内存模型详解</a></li>
                <li><a href="#">并发编程常见陷阱</a></li>
            </ul>
        </aside>
    </main>

    <footer>
        <p>&copy; 2024 张三的博客</p>
    </footer>
</body>
</html>
```

#### 练习3：项目展示页

**任务描述：**
创建一个项目展示页面，展示你的开源项目，包含：
- 页头（标题 + 导航）
- 多个项目（每个项目用 article）
- 每个项目包含：标题、描述、技术栈、链接

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>我的项目 - 张三</title>
</head>
<body>
    <header>
        <h1>我的开源项目</h1>
        <nav>
            <ul>
                <li><a href="index.html">首页</a></li>
                <li><a href="articles.html">文章</a></li>
                <li><a href="projects.html">项目</a></li>
                <li><a href="about.html">关于</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section id="projects">
            <h2>开源项目</h2>

            <article>
                <header>
                    <h3>Go Web 框架</h3>
                </header>

                <p>一个轻量级的 Go Web 框架，专注于简洁和性能。</p>

                <p><strong>技术栈：</strong>Go, HTTP, JSON</p>

                <p><strong>功能特性：</strong></p>
                <ul>
                    <li>路由系统</li>
                    <li>中间件支持</li>
                    <li>JSON 序列化</li>
                    <li>日志记录</li>
                </ul>

                <footer>
                    <a href="https://github.com/zhangsan/go-web-framework" target="_blank">
                        查看源码 &rarr;
                    </a>
                </footer>
            </article>

            <article>
                <header>
                    <h3>微服务监控系统</h3>
                </header>

                <p>基于 Prometheus 和 Grafana 的微服务监控解决方案。</p>

                <p><strong>技术栈：</strong>Go, Prometheus, Grafana, Docker</p>

                <p><strong>功能特性：</strong></p>
                <ul>
                    <li>实时监控</li>
                    <li>告警通知</li>
                    <li>数据可视化</li>
                    <li>多服务支持</li>
                </ul>

                <footer>
                    <a href="https://github.com/zhangsan/microservice-monitor" target="_blank">
                        查看源码 &rarr;
                    </a>
                </footer>
            </article>

            <article>
                <header>
                    <h3>配置管理工具</h3>
                </header>

                <p>分布式配置管理工具，支持热更新。</p>

                <p><strong>技术栈：</strong>Go, etcd, gRPC</p>

                <p><strong>功能特性：</strong></p>
                <ul>
                    <li>配置热更新</li>
                    <li>版本管理</li>
                    <li>权限控制</li>
                    <li>API 接口</li>
                </ul>

                <footer>
                    <a href="https://github.com/zhangsan/config-manager" target="_blank">
                        查看源码 &rarr;
                    </a>
                </footer>
            </article>
        </section>
    </main>

    <footer>
        <p>&copy; 2024 张三. 保留所有权利.</p>
        <p>
            <a href="https://github.com/zhangsan" target="_blank">GitHub</a> |
            <a href="mailto:zhangsan@example.com">Email</a>
        </p>
    </footer>
</body>
</html>
```

### ✅ 今日检查清单
- [ ] 理解什么是语义化 HTML
- [ ] 掌握常用语义化标签（header, nav, main, article, section, aside, footer）
- [ ] 知道何时使用不同的语义化标签
- [ ] 能够使用语义化标签构建完整页面结构

### 📖 拓展资源
- [MDN: HTML5 语义化元素](https://developer.mozilla.org/zh-CN/docs/Glossary/Semantics#%E8%AF%AD%E4%B9%89%E5%8C%96%E5%85%83%E7%B4%A0)
- [MDN: 使用 HTML 段落和章节](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/Heading_Elements)

### 💡 小贴士
- **优先使用语义化标签**：能用 `<header>` 就不用 `<div class="header">`
- **SEO 优化**：搜索引擎会优先抓取语义化标签中的内容
- **可访问性**：语义化标签让屏幕阅读器更容易解析内容
- **结构清晰**：语义化标签让代码更易读、易维护

---

## Day 7: 周末项目 - 个人简介页面

### 📅 学习目标 (5分钟)
- 综合运用本周所学知识
- 创建一个完整的个人简介页面
- 巩固 HTML 基础

### 🎯 项目要求 (2-3小时)

创建一个个人简介页面，展示你的个人信息、技能、项目和联系方式。

#### 必须包含的内容：

1. **页头（Header）**
   - 你的姓名
   - 职位/标语
   - 导航栏（链接到页面的不同部分）

2. **关于我（About）**
   - 个人照片/头像
   - 简短的自我介绍（2-3段）
   - 技能列表（无序列表）

3. **工作经历（Experience）**
   - 至少 2 个工作经历
   - 包含公司、职位、时间
   - 使用有序列表或单独的区块

4. **技能（Skills）**
   - 技术栈分类（后端、工具、数据库等）
   - 使用嵌套列表

5. **项目展示（Projects）**
   - 至少 3 个项目
   - 每个项目包含：名称、描述、技术栈、链接
   - 可以包含项目截图

6. **联系方式（Contact）**
   - 联系表单
   - 社交媒体链接
   - 邮箱、电话等

7. **页脚（Footer）**
   - 版权信息
   - 其他链接

#### 技术要求：
- ✅ 使用语义化标签（header, nav, main, section, article, aside, footer）
- ✅ 包含文本格式化标签（strong, em, code 等）
- ✅ 包含链接和图片
- ✅ 包含列表（ul, ol, 嵌套列表）
- ✅ 包含表单
- ✅ 代码格式规范，缩进正确
- ✅ 添加适当的注释

### 💻 项目模板

**参考答案：**
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>张三 - Golang 后端工程师</title>
</head>
<body>
    <!-- 页头 -->
    <header>
        <h1>张三</h1>
        <p>Golang 后端工程师 | 微服务架构师</p>

        <!-- 导航 -->
        <nav>
            <ul>
                <li><a href="#about">关于我</a></li>
                <li><a href="#experience">工作经历</a></li>
                <li><a href="#skills">技能</a></li>
                <li><a href="#projects">项目</a></li>
                <li><a href="#contact">联系我</a></li>
            </ul>
        </nav>
    </header>

    <!-- 主要内容 -->
    <main>
        <!-- 关于我 -->
        <section id="about">
            <h2>关于我</h2>

            <div>
                <!-- 头像 -->
                <img src="https://ui-avatars.com/api/?name=Zhang+San&size=200"
                     alt="张三的头像"
                     width="200"
                     height="200">
            </div>

            <div>
                <p>
                    你好！我是<strong>张三</strong>，一名拥有 <mark>5年经验</mark> 的 Golang 后端工程师。
                    我专注于<em>微服务架构</em>的设计和开发，对云原生技术充满热情。
                </p>

                <p>
                    在我的职业生涯中，我参与过多个大型项目的架构设计和开发，
                    擅长使用 Go 语言构建高性能、可扩展的后端服务。
                </p>

                <p>
                    目前，我正在学习<strong>前端开发</strong>，希望成为一名全栈工程师，
                    能够独立完成从前端到后端的完整产品开发。
                </p>

                <h3>核心技能</h3>
                <ul>
                    <li>微服务架构设计与实现</li>
                    <li>RESTful API 和 gRPC 服务开发</li>
                    <li>容器化和云原生技术</li>
                    <li>数据库设计和优化</li>
                    <li>系统性能调优</li>
                </ul>
            </div>
        </section>

        <!-- 工作经历 -->
        <section id="experience">
            <h2>工作经历</h2>

            <article>
                <h3>高级后端工程师 - ABC 科技公司</h3>
                <p>
                    <time datetime="2021-01">2021年1月</time> - 至今
                </p>

                <p><strong>主要职责：</strong></p>
                <ul>
                    <li>负责公司核心业务的微服务架构设计</li>
                    <li>使用 Go 和 Kubernetes 构建云原生应用</li>
                    <li>优化系统性能，提升服务吞吐量 300%</li>
                    <li>指导初级工程师，进行代码审查</li>
                </ul>
            </article>

            <article>
                <h3>后端工程师 - XYZ 互联网公司</h3>
                <p>
                    <time datetime="2019-06">2019年6月</time> -
                    <time datetime="2020-12">2020年12月</time>
                </p>

                <p><strong>主要职责：</strong></p>
                <ul>
                    <li>开发和维护公司电商平台的后端服务</li>
                    <li>设计并实现订单处理系统</li>
                    <li>优化数据库查询性能</li>
                    <li>参与技术选型和架构评审</li>
                </ul>
            </article>
        </section>

        <!-- 技能 -->
        <section id="skills">
            <h2>技能清单</h2>

            <div>
                <h3>后端开发</h3>
                <ul>
                    <li>编程语言
                        <ul>
                            <li>Go（精通）</li>
                            <li>Python（熟悉）</li>
                            <li>JavaScript/Node.js（学习中）</li>
                        </ul>
                    </li>
                    <li>Web 框架
                        <ul>
                            <li>Gin</li>
                            <li>Echo</li>
                            <li>gRPC</li>
                        </ul>
                    </li>
                </ul>

                <h3>数据库</h3>
                <ul>
                    <li>关系型数据库
                        <ul>
                            <li>MySQL</li>
                            <li>PostgreSQL</li>
                        </ul>
                    </li>
                    <li>NoSQL 数据库
                        <ul>
                            <li>Redis</li>
                            <li>MongoDB</li>
                            <li>Elasticsearch</li>
                        </ul>
                    </li>
                </ul>

                <h3>DevOps 和工具</h3>
                <ul>
                    <li>容器化
                        <ul>
                            <li>Docker</li>
                            <li>Kubernetes</li>
                        </ul>
                    </li>
                    <li>CI/CD
                        <ul>
                            <li>GitLab CI</li>
                            <li>GitHub Actions</li>
                            <li>Jenkins</li>
                        </ul>
                    </li>
                    <li>版本控制
                        <ul>
                            <li>Git</li>
                        </ul>
                    </li>
                </ul>
            </div>
        </section>

        <!-- 项目展示 -->
        <section id="projects">
            <h2>项目展示</h2>

            <article>
                <header>
                    <h3>微服务电商平台</h3>
                </header>

                <figure>
                    <img src="https://picsum.photos/600/300?random=1"
                         alt="电商平台架构图"
                         width="600">
                    <figcaption>微服务架构示意图</figcaption>
                </figure>

                <p>
                    使用 Go 和 Kubernetes 构建的大型电商平台，
                    支持日均 <mark>100万+</mark> 订单处理。
                </p>

                <p><strong>技术栈：</strong></p>
                <ul>
                    <li>Go, Gin, gRPC</li>
                    <li>MySQL, Redis</li>
                    <li>Kubernetes, Docker</li>
                    <li>RabbitMQ</li>
                </ul>

                <p><strong>主要功能：</strong></p>
                <ul>
                    <li>用户服务</li>
                    <li>商品服务</li>
                    <li>订单服务</li>
                    <li>支付服务</li>
                    <li>库存服务</li>
                </ul>

                <footer>
                    <a href="https://github.com/zhangsan/ecommerce-microservices" target="_blank">
                        查看源码 &rarr;
                    </a>
                </footer>
            </article>

            <article>
                <header>
                    <h3>实时数据分析平台</h3>
                </header>

                <figure>
                    <img src="https://picsum.photos/600/300?random=2"
                         alt="数据分析平台截图"
                         width="600">
                    <figcaption>数据可视化看板</figcaption>
                </figure>

                <p>
                    基于 Go 的实时数据处理和分析平台，
                    支持<mark>百万级</mark>并发数据流处理。
                </p>

                <p><strong>技术栈：</strong></p>
                <ul>
                    <li>Go, Apache Kafka</li>
                    <li>ClickHouse, Redis</li>
                    <li>Grafana</li>
                </ul>

                <p><strong>核心特性：</strong></p>
                <ul>
                    <li>实时数据采集</li>
                    <li>流式数据处理</li>
                    <li>数据聚合分析</li>
                    <li>可视化报表</li>
                </ul>

                <footer>
                    <a href="https://github.com/zhangsan/realtime-analytics" target="_blank">
                        查看源码 &rarr;
                    </a>
                </footer>
            </article>

            <article>
                <header>
                    <h3>API 网关</h3>
                </header>

                <p>
                    高性能的 API 网关，提供统一的入口管理、
                    限流、认证、日志等功能。
                </p>

                <p><strong>技术栈：</strong></p>
                <ul>
                    <li>Go, Redis</li>
                    <li>etcd</li>
                    <li>Prometheus</li>
                </ul>

                <p><strong>核心功能：</strong></p>
                <ul>
                    <li>路由转发</li>
                    <li>限流熔断</li>
                    <li>JWT 认证</li>
                    <li>请求日志</li>
                    <li>监控告警</li>
                </ul>

                <footer>
                    <a href="https://github.com/zhangsan/api-gateway" target="_blank">
                        查看源码 &rarr;
                    </a>
                </footer>
            </article>
        </section>

        <!-- 联系我 -->
        <section id="contact">
            <h2>联系我</h2>

            <p>如果你有任何问题或合作意向，欢迎通过以下方式联系我：</p>

            <div>
                <h3>联系方式</h3>
                <ul>
                    <li><strong>邮箱：</strong><a href="mailto:zhangsan@example.com">zhangsan@example.com</a></li>
                    <li><strong>电话：</strong><a href="tel:13800138000">138-0013-8000</a></li>
                    <li><strong>GitHub：</strong><a href="https://github.com/zhangsan" target="_blank">github.com/zhangsan</a></li>
                    <li><strong>LinkedIn：</strong><a href="https://linkedin.com/in/zhangsan" target="_blank">linkedin.com/in/zhangsan</a></li>
                </ul>
            </div>

            <div>
                <h3>发送消息</h3>
                <form action="/contact" method="POST">
                    <label for="name">姓名：</label><br>
                    <input type="text" id="name" name="name" required>
                    <br><br>

                    <label for="email">邮箱：</label><br>
                    <input type="email" id="email" name="email" required>
                    <br><br>

                    <label for="subject">主题：</label><br>
                    <input type="text" id="subject" name="subject" required>
                    <br><br>

                    <label for="message">消息：</label><br>
                    <textarea id="message" name="message" rows="5" cols="40" required></textarea>
                    <br><br>

                    <button type="submit">发送</button>
                    <button type="reset">重置</button>
                </form>
            </div>
        </section>
    </main>

    <!-- 页脚 -->
    <footer>
        <p>&copy; 2024 张三. 保留所有权利.</p>
        <p>
            <a href="#about">关于</a> |
            <a href="#experience">经历</a> |
            <a href="#skills">技能</a> |
            <a href="#projects">项目</a> |
            <a href="#contact">联系</a>
        </p>
    </footer>
</body>
</html>
```

### ✅ 项目检查清单

#### HTML 结构
- [ ] 正确的 HTML5 文档声明（`<!DOCTYPE html>`）
- [ ] 设置了字符编码（`<meta charset="UTF-8">`）
- [ ] 设置了 viewport（响应式必需）
- [ ] 有意义的页面标题

#### 语义化标签
- [ ] 使用 `<header>` 作为页头
- [ ] 使用 `<nav>` 作为导航
- [ ] 使用 `<main>` 包裹主要内容
- [ ] 使用 `<section>` 分组内容
- [ ] 使用 `<article>` 展示项目/经历
- [ ] 使用 `<footer>` 作为页脚

#### 内容完整性
- [ ] 包含个人信息和照片
- [ ] 包含技能列表（使用列表标签）
- [ ] 包含工作经历（至少2个）
- [ ] 包含项目展示（至少3个）
- [ ] 包含联系表单
- [ ] 包含社交媒体链接

#### 代码质量
- [ ] 代码缩进正确
- [ ] 标签正确闭合
- [ ] 添加了适当的注释
- [ ] 图片有 alt 属性
- [ ] 链接有意义的文字

### 💡 扩展建议

完成基础版本后，可以尝试以下扩展：

1. **内容丰富**
   - 添加更多项目
   - 添加博客文章链接
   - 添加教育背景

2. **多媒体**
   - 添加项目演示视频（使用 `<video>` 标签）
   - 添加技能图标

3. **交互元素**
   - 添加下载简历按钮
   - 添加"返回顶部"链接

### 📖 下周预告

恭喜你完成了 Week 1 的学习！你已经掌握了 HTML 的核心知识。

**下周学习内容：CSS 基础与布局**
- CSS 基础语法
- 选择器和盒模型
- Flexbox 布局（重点）
- 响应式设计

到时候我们会为这个个人简介页面添加样式，让它变得更美观！

---

## 📝 Week 1 总结

### 本周学到了什么？

✅ **Day 1**: HTML 基础概念和文档结构
✅ **Day 2**: 文本标签（p, strong, em, code 等）
✅ **Day 3**: 链接（`<a>`）和图片（`<img>`）
✅ **Day 4**: 列表（ul, ol, dl）
✅ **Day 5**: 表单元素（form, input, textarea, select）
✅ **Day 6**: 语义化标签（header, nav, main, section, article, footer）
✅ **Day 7**: 综合项目 - 个人简介页面

### 下周准备

在开始 Week 2 之前，确保：
- [ ] 完成所有每日练习
- [ ] 完成周末项目
- [ ] 理解所有核心概念
- [ ] 如果有不清楚的地方，回顾相应章节

---

👉 [**返回主学习计划**](frontend-learning-plan.md) | [**开始 Week 2**](week-02-css-basics.md)
