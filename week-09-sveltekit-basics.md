# Week 9: SvelteKit 入门

> **学习目标**：使用 SvelteKit 构建多页面应用

---

## 📅 本周学习安排

| Day | 主题 | 时长 | 状态 |
|-----|------|------|------|
| 1 | SvelteKit 简介和项目搭建 | 1.5h | ⬜ |
| 2 | 文件系统路由 | 1.5h | ⬜ |
| 3 | 页面加载数据（load 函数） | 2h | ⬜ |
| 4 | API 路由 | 1.5h | ⬜ |
| 5 | 表单操作 | 1.5h | ⬜ |
| 6 | 错误处理和布局 | 1h | ⬜ |
| 7 | 项目：多页面数据应用 | 2-3h | ⬜ |

---

## Day 1: SvelteKit 简介

### 创建 SvelteKit 项目

```bash
npm create svelte@latest my-app

# 选择选项
# ✔ Which Svelte app template? › Skeleton project
# ✔ Add type checking with TypeScript? › No
# ✔ Select additional options › Add ESLint, Add Prettier

cd my-app
npm install
npm run dev
```

### 项目结构

```
my-app/
├── src/
│   ├── routes/            # 路由页面
│   │   ├── +page.svelte   # 首页
│   │   └── about/
│   │       └── +page.svelte
│   ├── lib/               # 共享代码
│   └── app.html           # HTML 模板
├── static/                # 静态资源
└── svelte.config.js       # 配置文件
```

**类比 Go：**
```
SvelteKit routes/ ≈ Go HTTP 路由
+page.svelte ≈ HTTP handler 函数
```

---

## Day 2: 文件系统路由

### 基础路由

```
src/routes/
├── +page.svelte          # /
├── about/
│   └── +page.svelte      # /about
├── blog/
│   ├── +page.svelte      # /blog
│   └── [slug]/
│       └── +page.svelte  # /blog/hello-world
└── user/
    └── [id]/
        └── +page.svelte  # /user/123
```

### 动态路由

```svelte
<!-- src/routes/blog/[slug]/+page.svelte -->
<script>
  export let data;
</script>

<h1>{data.post.title}</h1>
<div>{@html data.post.content}</div>
```

### 路由组

```
src/routes/
├── (marketing)/
│   ├── +layout.svelte
│   ├── about/+page.svelte
│   └── contact/+page.svelte
└── (app)/
    ├── +layout.svelte
    └── dashboard/+page.svelte
```

---

## Day 3: 数据加载

### +page.js (load 函数)

```javascript
// src/routes/blog/+page.js
export async function load({ fetch }) {
  const response = await fetch('/api/posts');
  const posts = await response.json();

  return {
    posts
  };
}
```

```svelte
<!-- src/routes/blog/+page.svelte -->
<script>
  export let data;
</script>

<h1>博客文章</h1>
{#each data.posts as post}
  <article>
    <h2>{post.title}</h2>
    <p>{post.excerpt}</p>
  </article>
{/each}
```

### 动态路由的数据加载

```javascript
// src/routes/blog/[slug]/+page.js
export async function load({ params, fetch }) {
  const response = await fetch(`/api/posts/${params.slug}`);
  const post = await response.json();

  return { post };
}
```

---

## Day 4: API 路由

### GET 请求

```javascript
// src/routes/api/posts/+server.js
import { json } from '@sveltejs/kit';

export async function GET() {
  const posts = [
    { id: 1, title: 'Post 1' },
    { id: 2, title: 'Post 2' }
  ];

  return json(posts);
}
```

### POST 请求

```javascript
// src/routes/api/posts/+server.js
import { json } from '@sveltejs/kit';

export async function POST({ request }) {
  const data = await request.json();

  // 处理数据（如保存到数据库）
  const newPost = {
    id: Date.now(),
    ...data
  };

  return json(newPost, { status: 201 });
}
```

### 动态 API 路由

```javascript
// src/routes/api/posts/[id]/+server.js
export async function GET({ params }) {
  const { id } = params;

  // 从数据库获取
  const post = await getPostById(id);

  if (!post) {
    return new Response('Not Found', { status: 404 });
  }

  return json(post);
}

export async function DELETE({ params }) {
  await deletePost(params.id);
  return new Response(null, { status: 204 });
}
```

**类比 Go：**
```go
// Go HTTP 处理器
func GetPosts(w http.ResponseWriter, r *http.Request) {
    posts := []Post{{ID: 1, Title: "Post 1"}}
    json.NewEncoder(w).Encode(posts)
}

// SvelteKit API 路由
export async function GET() {
    return json(posts);
}
```

---

## Day 5: 表单操作

### 基础表单

```svelte
<!-- src/routes/contact/+page.svelte -->
<script>
  import { enhance } from '$app/forms';

  export let form;
</script>

<form method="POST" use:enhance>
  <input name="name" required>
  <input name="email" type="email" required>
  <textarea name="message" required></textarea>

  {#if form?.success}
    <p class="success">提交成功！</p>
  {/if}

  {#if form?.error}
    <p class="error">{form.error}</p>
  {/if}

  <button type="submit">提交</button>
</form>
```

```javascript
// src/routes/contact/+page.server.js
export const actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const name = data.get('name');
    const email = data.get('email');
    const message = data.get('message');

    // 验证
    if (!name || !email) {
      return { error: '请填写所有字段' };
    }

    // 处理（如发送邮件）
    await sendEmail({ name, email, message });

    return { success: true };
  }
};
```

---

## Day 6: 布局和错误处理

### 布局

```svelte
<!-- src/routes/+layout.svelte -->
<nav>
  <a href="/">首页</a>
  <a href="/about">关于</a>
  <a href="/blog">博客</a>
</nav>

<main>
  <slot />
</main>

<footer>
  <p>&copy; 2024</p>
</footer>
```

### 错误页面

```svelte
<!-- src/routes/+error.svelte -->
<script>
  import { page } from '$app/stores';
</script>

<h1>错误 {$page.status}</h1>
<p>{$page.error.message}</p>
```

---

## Day 7: 周末项目 - 博客应用

### 项目结构

```
src/routes/
├── +layout.svelte
├── +page.svelte                    # 首页
├── blog/
│   ├── +page.js
│   ├── +page.svelte                # 文章列表
│   └── [slug]/
│       ├── +page.js
│       └── +page.svelte            # 文章详情
├── api/
│   └── posts/
│       ├── +server.js              # GET /api/posts
│       └── [id]/+server.js         # GET /api/posts/:id
└── admin/
    ├── +page.svelte                # 管理面板
    └── new/+page.svelte            # 新建文章
```

### 核心代码（精简版）

```javascript
// src/lib/posts.js
const posts = [
  {
    id: 1,
    slug: 'hello-sveltekit',
    title: 'Hello SvelteKit',
    content: 'This is a blog post...',
    date: '2024-01-15'
  }
];

export function getAllPosts() {
  return posts;
}

export function getPostBySlug(slug) {
  return posts.find(p => p.slug === slug);
}
```

```javascript
// src/routes/blog/+page.js
import { getAllPosts } from '$lib/posts.js';

export function load() {
  return {
    posts: getAllPosts()
  };
}
```

```svelte
<!-- src/routes/blog/+page.svelte -->
<script>
  export let data;
</script>

<h1>博客文章</h1>

{#each data.posts as post}
  <article>
    <h2><a href="/blog/{post.slug}">{post.title}</a></h2>
    <time>{post.date}</time>
  </article>
{/each}
```

---

## 📝 Week 9 总结

✅ SvelteKit 项目结构
✅ 文件系统路由
✅ 数据加载（load 函数）
✅ API 路由
✅ 表单处理
✅ 布局和错误处理

---

👉 [返回主学习计划](frontend-learning-plan.md) | [开始 Week 10](week-10-final-project.md)
