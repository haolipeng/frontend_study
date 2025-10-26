# Week 7: Svelte 进阶

> **学习目标**：掌握 Svelte 高级特性（Store、生命周期、绑定）

---

## 📅 本周学习安排

| Day | 主题 | 时长 | 状态 |
|-----|------|------|------|
| 1 | 生命周期（onMount, onDestroy） | 1.5h | ⬜ |
| 2 | Store 状态管理（writable, readable） | 2h | ⬜ |
| 3 | 双向绑定（bind:） | 1.5h | ⬜ |
| 4 | 表单处理和验证 | 1.5h | ⬜ |
| 5 | 组件插槽（slot） | 1h | ⬜ |
| 6 | 过渡和动画基础 | 1.5h | ⬜ |
| 7 | 项目：购物车应用 | 2-3h | ⬜ |

---

## Day 1: 生命周期

```svelte
<script>
  import { onMount, onDestroy, beforeUpdate, afterUpdate } from 'svelte';

  let data = null;

  onMount(async () => {
    console.log('组件已挂载');
    const response = await fetch('/api/data');
    data = await response.json();

    return () => {
      console.log('清理函数');
    };
  });

  onDestroy(() => {
    console.log('组件即将销毁');
  });

  beforeUpdate(() => {
    console.log('DOM 更新前');
  });

  afterUpdate(() => {
    console.log('DOM 更新后');
  });
</script>
```

**类比 Go：**
```go
// Go 资源管理
func NewService() *Service {
    s := &Service{}
    s.init()
    return s
}
defer s.cleanup()

// Svelte 生命周期
onMount(() => {
    // 初始化
    return () => {
        // 清理
    };
});
```

---

## Day 2: Store 状态管理

### writable Store

```javascript
// stores.js
import { writable } from 'svelte/store';

export const count = writable(0);
export const user = writable(null);
```

```svelte
<!-- Counter.svelte -->
<script>
  import { count } from './stores.js';

  // 自动订阅（$前缀）
  // $count 自动订阅并解包
</script>

<p>Count: {$count}</p>
<button on:click={() => $count++}>+1</button>
<button on:click={() => count.set(0)}>Reset</button>
```

### readable Store

```javascript
import { readable } from 'svelte/store';

export const time = readable(new Date(), (set) => {
  const interval = setInterval(() => {
    set(new Date());
  }, 1000);

  return () => clearInterval(interval);
});
```

### derived Store

```javascript
import { derived } from 'svelte/store';
import { count } from './stores.js';

export const doubled = derived(count, $count => $count * 2);
```

**类比 Go：**
```go
// Go 全局状态
var globalCounter int

// Svelte Store（响应式）
export const count = writable(0);
```

---

## Day 3: 双向绑定

```svelte
<script>
  let name = '';
  let agreed = false;
  let selected = 'option1';
  let comments = '';
  let number = 0;

  let group = [];
</script>

<!-- 文本输入 -->
<input bind:value={name}>

<!-- 复选框 -->
<input type="checkbox" bind:checked={agreed}>

<!-- 单选框 -->
<input type="radio" bind:group={selected} value="option1">
<input type="radio" bind:group={selected} value="option2">

<!-- 下拉选择 -->
<select bind:value={selected}>
  <option value="a">A</option>
  <option value="b">B</option>
</select>

<!-- 文本域 -->
<textarea bind:value={comments}></textarea>

<!-- 数字输入（自动转换类型） -->
<input type="number" bind:value={number}>

<!-- 多选复选框 -->
<input type="checkbox" bind:group={group} value="1">
<input type="checkbox" bind:group={group} value="2">
```

---

## Day 4: 表单处理

```svelte
<script>
  let formData = {
    username: '',
    email: '',
    password: ''
  };

  let errors = {};

  function validate() {
    errors = {};

    if (formData.username.length < 3) {
      errors.username = '用户名至少3个字符';
    }

    if (!formData.email.includes('@')) {
      errors.email = '邮箱格式错误';
    }

    if (formData.password.length < 6) {
      errors.password = '密码至少6个字符';
    }

    return Object.keys(errors).length === 0;
  }

  function handleSubmit() {
    if (validate()) {
      console.log('提交：', formData);
    }
  }
</script>

<form on:submit|preventDefault={handleSubmit}>
  <div>
    <input bind:value={formData.username} placeholder="用户名">
    {#if errors.username}
      <span class="error">{errors.username}</span>
    {/if}
  </div>

  <div>
    <input type="email" bind:value={formData.email} placeholder="邮箱">
    {#if errors.email}
      <span class="error">{errors.email}</span>
    {/if}
  </div>

  <div>
    <input type="password" bind:value={formData.password} placeholder="密码">
    {#if errors.password}
      <span class="error">{errors.password}</span>
    {/if}
  </div>

  <button type="submit">提交</button>
</form>

<style>
  .error { color: red; font-size: 0.85rem; }
</style>
```

---

## Day 5: 组件插槽

```svelte
<!-- Card.svelte -->
<div class="card">
  <div class="header">
    <slot name="header">默认标题</slot>
  </div>

  <div class="body">
    <slot>默认内容</slot>
  </div>

  <div class="footer">
    <slot name="footer"></slot>
  </div>
</div>
```

```svelte
<!-- App.svelte -->
<Card>
  <h2 slot="header">自定义标题</h2>
  <p>主要内容</p>
  <button slot="footer">确定</button>
</Card>
```

---

## Day 6: 过渡和动画

```svelte
<script>
  import { fade, fly, slide } from 'svelte/transition';
  import { flip } from 'svelte/animate';

  let visible = false;
  let items = [1, 2, 3];
</script>

{#if visible}
  <div transition:fade>淡入淡出</div>
  <div transition:fly={{ y: 200 }}>飞入飞出</div>
  <div transition:slide>滑动</div>
{/if}

<!-- 列表动画 -->
{#each items as item (item)}
  <div animate:flip>{ item}</div>
{/each}
```

---

## Day 7: 周末项目 - 购物车

```svelte
<!-- stores.js -->
<script context="module">
  import { writable, derived } from 'svelte/store';

  export const cart = writable([]);

  export const total = derived(cart, $cart =>
    $cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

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

  export function removeFromCart(id) {
    cart.update(items => items.filter(i => i.id !== id));
  }
</script>
```

```svelte
<!-- App.svelte （精简版） -->
<script>
  import { cart, total, addToCart, removeFromCart } from './stores.js';

  const products = [
    { id: 1, name: 'Laptop', price: 5999 },
    { id: 2, name: 'Mouse', price: 99 },
    { id: 3, name: 'Keyboard', price: 299 }
  ];
</script>

<div>
  <h1>商品列表</h1>
  {#each products as product}
    <div>
      <span>{product.name} - ¥{product.price}</span>
      <button on:click={() => addToCart(product)}>加入购物车</button>
    </div>
  {/each}

  <h2>购物车</h2>
  {#each $cart as item}
    <div>
      <span>{item.name} x {item.quantity} = ¥{item.price * item.quantity}</span>
      <button on:click={() => removeFromCart(item.id)}>删除</button>
    </div>
  {/each}

  <p>总计：¥{$total}</p>
</div>
```

---

## 📝 Week 7 总结

✅ 生命周期钩子
✅ Store 状态管理
✅ 双向绑定
✅ 表单处理和验证
✅ 组件插槽
✅ 过渡和动画

---

👉 [返回主学习计划](frontend-learning-plan.md) | [开始 Week 8](week-08-data-display.md)
