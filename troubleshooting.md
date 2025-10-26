# 常见问题解答

> 学习过程中可能遇到的常见问题和解决方案

---

## 📦 环境搭建问题

### Node.js 和 npm

#### Q: npm install 很慢或失败

**解决方案：**

```bash
# 使用淘宝 npm 镜像
npm config set registry https://registry.npmmirror.com

# 或使用 nrm 管理镜像源
npm install -g nrm
nrm use taobao

# 清除缓存
npm cache clean --force
```

#### Q: npm ERR! permission denied

**解决方案（不推荐使用 sudo）：**

```bash
# 修改 npm 默认目录
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'

# 添加到环境变量（添加到 ~/.bashrc 或 ~/.zshrc）
export PATH=~/.npm-global/bin:$PATH

# 重新加载配置
source ~/.bashrc
```

#### Q: Node.js 版本过低

**解决方案：**

```bash
# 使用 nvm 管理 Node.js 版本
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# 安装最新 LTS 版本
nvm install --lts
nvm use --lts

# 设置默认版本
nvm alias default node
```

---

## 🔧 Vite 相关问题

#### Q: npm create vite 失败

**解决方案：**

```bash
# 清除缓存
npm cache clean --force

# 使用完整命令
npm create vite@latest my-app -- --template svelte

# 或使用 yarn
yarn create vite my-app --template svelte
```

#### Q: Vite 开发服务器无法访问

**解决方案：**

```javascript
// vite.config.js
export default {
  server: {
    host: '0.0.0.0',  // 允许外部访问
    port: 5173,
    open: true         // 自动打开浏览器
  }
}
```

#### Q: Vite 热更新不工作

**解决方案：**

1. 检查文件保存是否成功
2. 重启开发服务器：`Ctrl+C` 然后 `npm run dev`
3. 清除浏览器缓存：`Ctrl+Shift+R`
4. 检查防火墙/杀毒软件是否阻止

---

## 💻 JavaScript 常见错误

#### Q: Cannot read property 'xxx' of undefined

**原因：** 尝试访问 undefined 或 null 的属性

**解决方案：**

```javascript
// ❌ 错误
const name = user.name;

// ✅ 正确 - 可选链
const name = user?.name;

// ✅ 正确 - 检查
const name = user && user.name;

// ✅ 正确 - 默认值
const name = user?.name || '匿名';
```

#### Q: Uncaught ReferenceError: xxx is not defined

**原因：** 变量未声明或拼写错误

**解决方案：**

```javascript
// ❌ 错误 - 使用未声明的变量
console.log(myVar);

// ✅ 正确 - 先声明
let myVar = 'value';
console.log(myVar);

// 检查拼写错误
let userName = 'John';
console.log(username);  // ❌ 大小写错误
console.log(userName);  // ✅ 正确
```

#### Q: Unexpected token

**原因：** 语法错误

**解决方案：**

```javascript
// ❌ 错误 - 缺少逗号
const obj = {
  name: 'John'
  age: 30
};

// ✅ 正确
const obj = {
  name: 'John',
  age: 30
};

// ❌ 错误 - 括号不匹配
function test() {
  console.log('test');

// ✅ 正确
function test() {
  console.log('test');
}
```

---

## 🎨 CSS 常见问题

#### Q: CSS 样式不生效

**排查步骤：**

1. 检查选择器是否正确
2. 检查 CSS 文件是否正确引入
3. 检查样式优先级（!important）
4. 使用浏览器开发者工具查看

```html
<!-- 检查 link 标签 -->
<link rel="stylesheet" href="style.css">

<!-- 检查路径是否正确 -->
<link rel="stylesheet" href="./css/style.css">
```

#### Q: Flexbox 布局不工作

**解决方案：**

```css
/* 确保父元素设置了 display: flex */
.container {
  display: flex;
  /* 其他 flex 属性才会生效 */
  justify-content: center;
  align-items: center;
}

/* 检查子元素是否有固定宽度冲突 */
.item {
  /* 移除固定宽度，让 flex 控制 */
  /* width: 100px; */
  flex: 1;
}
```

#### Q: 元素无法居中

**解决方案：**

```css
/* 方法1: Flexbox（推荐） */
.container {
  display: flex;
  justify-content: center;  /* 水平居中 */
  align-items: center;      /* 垂直居中 */
  height: 100vh;
}

/* 方法2: Grid */
.container {
  display: grid;
  place-items: center;
  height: 100vh;
}

/* 方法3: 传统方式（块级元素水平居中） */
.element {
  width: 300px;
  margin: 0 auto;
}
```

---

## ⚛️ Svelte 常见问题

#### Q: 响应式不工作

**问题：** 修改数组/对象后视图没有更新

**解决方案：**

```svelte
<script>
  let items = [1, 2, 3];

  // ❌ 错误 - 直接修改不会触发更新
  function addItem() {
    items.push(4);
  }

  // ✅ 正确 - 重新赋值触发更新
  function addItem() {
    items = [...items, 4];
  }

  // 对象也是同样
  let user = { name: 'John' };

  // ❌ 错误
  function updateName() {
    user.name = 'Jane';
  }

  // ✅ 正确
  function updateName() {
    user = { ...user, name: 'Jane' };
  }
</script>
```

#### Q: onMount 中的代码不执行

**原因：** onMount 只在浏览器环境执行（SSR 时不执行）

**解决方案：**

```svelte
<script>
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';  // SvelteKit

  onMount(() => {
    if (browser) {
      // 浏览器环境代码
      console.log(window.innerWidth);
    }
  });
</script>
```

#### Q: $ 自动订阅不工作

**原因：** 只能在组件顶层使用

**解决方案：**

```svelte
<script>
  import { writable } from 'svelte/store';

  const count = writable(0);

  // ✅ 正确 - 顶层使用
  $: doubled = $count * 2;

  function onClick() {
    // ❌ 错误 - 不能在函数内使用 $count
    // const value = $count;

    // ✅ 正确 - 使用 get
    const value = count;
    value.update(n => n + 1);
  }
</script>
```

---

## 🌐 API 和网络问题

#### Q: CORS 错误

**错误信息：** Access to fetch has been blocked by CORS policy

**解决方案：**

**后端（Go/Gin）：**
```go
import "github.com/gin-contrib/cors"

router := gin.Default()
router.Use(cors.New(cors.Config{
    AllowOrigins:     []string{"http://localhost:5173"},
    AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
    AllowHeaders:     []string{"Content-Type"},
    AllowCredentials: true,
}))
```

**开发时临时方案（Vite）：**
```javascript
// vite.config.js
export default {
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
}
```

#### Q: fetch 请求失败

**排查步骤：**

```javascript
async function fetchData() {
  try {
    const response = await fetch('/api/data');

    // 1. 检查 HTTP 状态
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // 2. 检查响应类型
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error('响应不是 JSON 格式');
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Fetch 错误:', error);
    // 3. 检查网络连接
    // 4. 检查 URL 是否正确
    // 5. 检查后端服务是否运行
  }
}
```

---

## 🐛 调试技巧

### 使用 console 调试

```javascript
// 基础输出
console.log('值:', value);

// 表格形式（数组/对象）
console.table(users);

// 分组
console.group('用户信息');
console.log('姓名:', user.name);
console.log('年龄:', user.age);
console.groupEnd();

// 计时
console.time('操作耗时');
// ... 代码
console.timeEnd('操作耗时');

// 条件输出
console.assert(value > 0, '值必须大于 0');
```

### 浏览器开发者工具

1. **断点调试**
   - 在 Sources 面板设置断点
   - 使用 `debugger;` 语句
   - 条件断点

2. **Network 面板**
   - 检查请求/响应
   - 查看请求头和响应头
   - 查看请求耗时

3. **Elements 面板**
   - 实时编辑 HTML/CSS
   - 查看计算后的样式
   - 查看事件监听器

---

## 📱 移动端和响应式问题

#### Q: 移动端页面缩放问题

**解决方案：**

```html
<!-- 确保 viewport meta 标签正确 -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

#### Q: 移动端点击延迟

**解决方案：**

```css
/* 禁用点击延迟 */
* {
  touch-action: manipulation;
}
```

---

## 🚀 性能优化

#### Q: 页面加载慢

**解决方案：**

1. **优化图片**
   - 使用合适的图片格式（WebP）
   - 压缩图片
   - 使用懒加载

2. **代码分割**
   ```javascript
   // 动态导入
   const module = await import('./heavy-module.js');
   ```

3. **使用 Lighthouse 分析**
   - Chrome DevTools > Lighthouse
   - 查看性能报告
   - 按建议优化

---

## 💡 学习建议

### 遇到错误时的步骤

1. **仔细阅读错误信息** - 通常会告诉你问题所在
2. **检查拼写和语法** - 很多错误是简单的拼写错误
3. **查看浏览器控制台** - 完整的错误堆栈信息
4. **Google 搜索错误信息** - 使用英文关键词
5. **查看官方文档** - MDN、Svelte 文档
6. **在社区提问** - Stack Overflow、掘金、SegmentFault

### 提问的技巧

好的提问包含：
1. **问题描述** - 清晰说明遇到什么问题
2. **期望结果** - 你期望发生什么
3. **实际结果** - 实际发生了什么
4. **最小复现代码** - 能重现问题的最简代码
5. **环境信息** - Node.js 版本、浏览器版本等

---

## 📞 还有问题？

- 查看 [resources.md](resources.md) 获取更多学习资源
- 在 GitHub Issues 提问
- 加入 Svelte Discord 社区
- 在掘金、SegmentFault 提问

---

记住：**遇到问题是学习的一部分，不要气馁！** 💪
