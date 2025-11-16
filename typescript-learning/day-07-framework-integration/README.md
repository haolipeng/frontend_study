# 第7天：TypeScript 与前端框架集成

## 学习目标
- 掌握 TypeScript 在 Svelte 中的使用
- 了解 TypeScript 在 React 中的应用
- 学习框架特定的类型定义
- 实践组件类型安全

## 1. TypeScript + Svelte

### 1.1 Svelte 项目配置

```bash
# 创建 Svelte 项目
npm create svelte@latest my-app
# 选择 TypeScript 选项

# 或在现有项目中添加 TypeScript
node scripts/setupTypeScript.js
```

### 1.2 Svelte 组件类型

```svelte
<!-- Counter.svelte -->
<script lang="ts">
  // Props 定义
  export let initialCount: number = 0;
  export let step: number = 1;
  export let max: number = 100;

  // 状态
  let count: number = initialCount;

  // 计算属性
  $: isMax = count >= max;
  $: progress = (count / max) * 100;

  // 方法
  function increment(): void {
    if (count < max) {
      count += step;
    }
  }

  function decrement(): void {
    if (count > 0) {
      count -= step;
    }
  }

  function reset(): void {
    count = initialCount;
  }

  // 事件处理
  function handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const value = parseInt(target.value);
    if (!isNaN(value)) {
      count = Math.min(max, Math.max(0, value));
    }
  }
</script>

<div class="counter">
  <h2>Count: {count}</h2>
  <div class="progress" style="width: {progress}%"></div>

  <button on:click={decrement} disabled={count === 0}>-</button>
  <input type="number" value={count} on:input={handleInput} />
  <button on:click={increment} disabled={isMax}>+</button>
  <button on:click={reset}>Reset</button>

  {#if isMax}
    <p class="warning">Maximum reached!</p>
  {/if}
</div>

<style>
  .counter {
    padding: 1rem;
  }
  .progress {
    height: 4px;
    background: blue;
    transition: width 0.3s;
  }
</style>
```

### 1.3 Svelte Store 类型

```typescript
// stores/userStore.ts
import { writable, derived, readable, type Writable, type Readable } from 'svelte/store';

// 定义类型
export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

interface UserState {
  currentUser: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

// 创建类型化的 store
function createUserStore() {
  const initialState: UserState = {
    currentUser: null,
    isAuthenticated: false,
    loading: false
  };

  const { subscribe, set, update }: Writable<UserState> = writable(initialState);

  return {
    subscribe,
    login: (user: User) => {
      update(state => ({
        ...state,
        currentUser: user,
        isAuthenticated: true,
        loading: false
      }));
    },
    logout: () => {
      set(initialState);
    },
    setLoading: (loading: boolean) => {
      update(state => ({ ...state, loading }));
    }
  };
}

export const userStore = createUserStore();

// Derived store
export const userName: Readable<string> = derived(
  userStore,
  $user => $user.currentUser?.name ?? 'Guest'
);
```

### 1.4 Svelte 事件类型

```svelte
<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  // 定义事件类型
  type Events = {
    submit: { value: string };
    cancel: never;
    change: { fieldName: string; value: string };
  };

  const dispatch = createEventDispatcher<Events>();

  let inputValue = '';

  function handleSubmit() {
    dispatch('submit', { value: inputValue });
  }

  function handleCancel() {
    dispatch('cancel');
  }

  function handleChange(fieldName: string, value: string) {
    dispatch('change', { fieldName, value });
  }
</script>

<form on:submit|preventDefault={handleSubmit}>
  <input bind:value={inputValue} />
  <button type="submit">Submit</button>
  <button type="button" on:click={handleCancel}>Cancel</button>
</form>
```

### 1.5 SvelteKit 路由类型

```typescript
// src/routes/users/[id]/+page.ts
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, fetch }) => {
  const userId = parseInt(params.id);

  const response = await fetch(`/api/users/${userId}`);
  const user = await response.json();

  return {
    user
  };
};

// src/routes/users/[id]/+page.svelte
<script lang="ts">
  import type { PageData } from './$types';

  export let data: PageData;

  $: user = data.user;
</script>

<h1>{user.name}</h1>
<p>{user.email}</p>
```

## 2. TypeScript + React

### 2.1 React 组件类型

```typescript
// Button.tsx
import React from 'react';

// Props 接口
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
}

// 函数组件
export const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'medium'
}) => {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

// 或使用函数声明
export function Button2(props: ButtonProps): JSX.Element {
  return <button onClick={props.onClick}>{props.label}</button>;
}
```

### 2.2 React Hooks 类型

```typescript
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

function UserProfile() {
  // useState
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // useRef
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number>();

  // useEffect
  useEffect(() => {
    let mounted = true;

    async function fetchUser() {
      setLoading(true);
      try {
        const response = await fetch('/api/user');
        const data = await response.json();
        if (mounted) {
          setUser(data);
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    fetchUser();

    return () => {
      mounted = false;
    };
  }, []);

  // useCallback
  const handleUpdate = useCallback((newName: string) => {
    setUser(prev => prev ? { ...prev, name: newName } : null);
  }, []);

  // useMemo
  const displayName = useMemo(() => {
    return user?.name.toUpperCase() ?? 'Guest';
  }, [user?.name]);

  // 自定义 Hook
  function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      return () => {
        clearTimeout(handler);
      };
    }, [value, delay]);

    return debouncedValue;
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return <div>No user found</div>;

  return (
    <div>
      <h1>{displayName}</h1>
      <p>{user.email}</p>
    </div>
  );
}
```

### 2.3 React 事件类型

```typescript
import React from 'react';

function EventExamples() {
  // 表单事件
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Form submitted');
  };

  // 输入事件
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value);
  };

  // 点击事件
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log('Button clicked', event.clientX, event.clientY);
  };

  // 键盘事件
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      console.log('Enter pressed');
    }
  };

  // 焦点事件
  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    console.log('Input focused');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
      />
      <button onClick={handleClick}>Submit</button>
    </form>
  );
}
```

### 2.4 React Context 类型

```typescript
import React, { createContext, useContext, useState, ReactNode } from 'react';

// 定义上下文类型
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

// 创建上下文
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Provider 组件
interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 自定义 Hook
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

// 使用示例
function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={theme}>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'} mode
      </button>
    </div>
  );
}
```

## 3. 通用模式

### 3.1 API 类型定义

```typescript
// types/api.ts
export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

// api/client.ts
export async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }
  return response.json();
}

export async function postData<T, R>(url: string, data: T): Promise<ApiResponse<R>> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}
```

### 3.2 表单处理类型

```typescript
// types/forms.ts
export interface FormField<T> {
  value: T;
  error: string | null;
  touched: boolean;
  valid: boolean;
}

export type FormState<T> = {
  [K in keyof T]: FormField<T[K]>;
};

export type Validator<T> = (value: T) => string | null;

// hooks/useForm.ts
import { useState } from 'react';

export function useForm<T extends Record<string, any>>(
  initialValues: T,
  validators: Partial<Record<keyof T, Validator<any>>>
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const handleChange = <K extends keyof T>(field: K, value: T[K]) => {
    setValues(prev => ({ ...prev, [field]: value }));

    const validator = validators[field];
    if (validator) {
      const error = validator(value);
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const handleBlur = <K extends keyof T>(field: K) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const isValid = (): boolean => {
    return Object.values(errors).every(error => !error);
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    isValid
  };
}
```

## 4. 实践练习

```typescript
// 练习1：创建一个类型安全的 Svelte 组件
// TODO: UserCard.svelte - 显示用户信息


// 练习2：创建一个 React 自定义 Hook
// TODO: useFetch - 类型安全的数据获取 Hook


// 练习3：实现状态管理
// TODO: 使用 Svelte stores 或 React Context 创建购物车


// 练习4：表单验证
// TODO: 创建带验证的登录表单组件
```

## 5. 总结

今天你学习了：
- ✅ TypeScript 在 Svelte 中的应用
- ✅ Svelte Store 类型定义
- ✅ React 组件和 Hooks 类型
- ✅ 事件处理类型
- ✅ Context API 类型
- ✅ 通用模式和最佳实践

## 6. 作业

1. 创建一个类型安全的 Svelte 组件库
2. 实现一个 React 自定义 Hook 库
3. 为 ebpf-based-microsegment 项目创建组件类型定义

## 下一步
明天我们将学习 [第8天：项目实战](../day-08-project-practice/README.md)
