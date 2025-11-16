# 第9天：TypeScript 最佳实践与性能优化

## 学习目标
- 掌握 TypeScript 最佳实践
- 学习代码组织和架构模式
- 了解性能优化技巧
- 掌握调试和故障排查

## 1. 代码组织最佳实践

### 1.1 项目结构

```
src/
├── @types/              # 全局类型声明
│   ├── global.d.ts
│   └── env.d.ts
├── types/               # 业务类型定义
│   ├── index.ts
│   ├── models/
│   │   ├── user.ts
│   │   ├── network.ts
│   │   └── policy.ts
│   └── api/
│       ├── request.ts
│       └── response.ts
├── utils/               # 工具函数
│   ├── validators.ts
│   ├── formatters.ts
│   └── helpers.ts
├── services/            # 服务层
│   ├── api/
│   │   ├── client.ts
│   │   ├── flowApi.ts
│   │   └── policyApi.ts
│   └── storage.ts
├── stores/              # 状态管理
│   ├── flowStore.ts
│   └── authStore.ts
├── components/          # 组件
│   ├── common/
│   ├── flows/
│   └── policies/
├── hooks/               # 自定义 Hooks (React)
│   ├── useFetch.ts
│   └── useDebounce.ts
└── lib/                 # 第三方库封装
    └── axios.ts
```

### 1.2 命名规范

```typescript
// 接口：PascalCase，通常以 I 开头或直接用名词
interface User {}
interface IUser {} // 可选前缀

// 类型别名：PascalCase
type UserRole = 'admin' | 'user' | 'guest';

// 枚举：PascalCase
enum UserStatus {
  Active,
  Inactive,
  Pending
}

// 类：PascalCase
class UserService {}

// 函数：camelCase
function getUserById(id: number): User {}

// 常量：UPPER_SNAKE_CASE
const MAX_RETRY_COUNT = 3;
const API_BASE_URL = '/api';

// 变量：camelCase
let userName: string;
const isActive: boolean;

// 泛型参数：单个大写字母或 PascalCase
function identity<T>(arg: T): T {}
function merge<TFirst, TSecond>(a: TFirst, b: TSecond) {}

// 私有属性：下划线前缀（可选）
class User {
  private _password: string;
}
```

## 2. 类型设计原则

### 2.1 优先使用类型推断

```typescript
// ❌ 不必要的类型标注
let name: string = "Alice";
let age: number = 30;

// ✅ 使用类型推断
let name = "Alice";
let age = 30;

// ✅ 必要时才标注
let value: string | number;
value = "hello";
value = 42;
```

### 2.2 使用 const 断言

```typescript
// ❌ 类型过于宽泛
const config = {
  api: "/api",
  timeout: 3000
};
// config 类型: { api: string; timeout: number }

// ✅ 使用 const 断言
const config = {
  api: "/api",
  timeout: 3000
} as const;
// config 类型: { readonly api: "/api"; readonly timeout: 3000 }

// ✅ 字面量数组
const COLORS = ["red", "green", "blue"] as const;
type Color = typeof COLORS[number]; // "red" | "green" | "blue"
```

### 2.3 避免 any，使用 unknown

```typescript
// ❌ 使用 any 失去类型安全
function processValue(value: any) {
  return value.toUpperCase(); // 运行时可能出错
}

// ✅ 使用 unknown 保持类型安全
function processValue(value: unknown) {
  if (typeof value === "string") {
    return value.toUpperCase();
  }
  throw new Error("Value must be a string");
}
```

### 2.4 优先组合而非继承

```typescript
// ❌ 深层继承
class Animal {}
class Mammal extends Animal {}
class Dog extends Mammal {}

// ✅ 使用组合和接口
interface Movable {
  move(): void;
}

interface Eatable {
  eat(): void;
}

class Dog implements Movable, Eatable {
  move() {}
  eat() {}
}

// ✅ 使用交叉类型
type Animal = Movable & Eatable & {
  name: string;
};
```

### 2.5 使用判别联合类型

```typescript
// ✅ 判别联合类型
type Success<T> = {
  status: 'success';
  data: T;
};

type Error = {
  status: 'error';
  error: string;
};

type Result<T> = Success<T> | Error;

function handleResult<T>(result: Result<T>) {
  if (result.status === 'success') {
    // TypeScript 知道这里 result 有 data 属性
    console.log(result.data);
  } else {
    // TypeScript 知道这里 result 有 error 属性
    console.log(result.error);
  }
}
```

## 3. 函数设计最佳实践

### 3.1 函数重载

```typescript
// ✅ 清晰的函数重载
function format(value: string): string;
function format(value: number, decimals: number): string;
function format(value: Date, pattern: string): string;
function format(value: string | number | Date, arg?: number | string): string {
  if (typeof value === 'string') {
    return value.toUpperCase();
  } else if (typeof value === 'number') {
    return value.toFixed(arg as number);
  } else {
    return value.toLocaleDateString();
  }
}
```

### 3.2 使用可选参数和默认值

```typescript
// ✅ 合理使用可选参数
interface FetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  timeout?: number;
}

function fetchData(url: string, options: FetchOptions = {}) {
  const {
    method = 'GET',
    headers = {},
    timeout = 5000
  } = options;

  // ...
}
```

### 3.3 返回类型要明确

```typescript
// ❌ 缺少返回类型
function getUser(id: number) {
  return fetch(`/api/users/${id}`).then(r => r.json());
}

// ✅ 明确返回类型
async function getUser(id: number): Promise<User> {
  const response = await fetch(`/api/users/${id}`);
  return response.json();
}
```

## 4. 性能优化

### 4.1 类型缓存

```typescript
// ❌ 重复计算类型
type A = SomeComplexType<Foo & Bar & Baz>;
type B = SomeComplexType<Foo & Bar & Baz>;
type C = SomeComplexType<Foo & Bar & Baz>;

// ✅ 缓存复杂类型
type Base = Foo & Bar & Baz;
type A = SomeComplexType<Base>;
type B = SomeComplexType<Base>;
type C = SomeComplexType<Base>;
```

### 4.2 避免过度泛型

```typescript
// ❌ 过度泛型化
function process<T, U, V, W>(
  a: T,
  b: U,
  c: V,
  d: W
): SomeComplexType<T, U, V, W> {
  // ...
}

// ✅ 简化泛型
interface ProcessInput {
  a: string;
  b: number;
  c: boolean;
  d: object;
}

function process(input: ProcessInput): ProcessResult {
  // ...
}
```

### 4.3 使用类型守卫优化性能

```typescript
// ✅ 类型守卫避免重复检查
function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value
  );
}

function processValue(value: unknown) {
  if (isUser(value)) {
    // TypeScript 知道这里 value 是 User 类型
    console.log(value.name);
    console.log(value.id);
    // 不需要重复检查
  }
}
```

## 5. 错误处理模式

### 5.1 Result 模式

```typescript
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function divide(a: number, b: number): Result<number, string> {
  if (b === 0) {
    return { ok: false, error: 'Division by zero' };
  }
  return { ok: true, value: a / b };
}

// 使用
const result = divide(10, 2);
if (result.ok) {
  console.log(result.value);
} else {
  console.error(result.error);
}
```

### 5.2 Option 模式

```typescript
type Option<T> = T | null | undefined;

function findUser(id: number): Option<User> {
  // ...
  return user ?? null;
}

// 使用可选链
const userName = findUser(1)?.name ?? 'Unknown';
```

### 5.3 Try-Catch 包装

```typescript
async function tryCatch<T>(
  promise: Promise<T>
): Promise<[Error, null] | [null, T]> {
  try {
    const data = await promise;
    return [null, data];
  } catch (error) {
    return [error as Error, null];
  }
}

// 使用
const [error, data] = await tryCatch(fetchUser(1));
if (error) {
  console.error(error);
} else {
  console.log(data);
}
```

## 6. 调试技巧

### 6.1 使用类型断言辅助调试

```typescript
// 开发时的类型检查
function assertNever(x: never): never {
  throw new Error(`Unexpected value: ${x}`);
}

type Action =
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'RESET' };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case 'INCREMENT':
      return state + 1;
    case 'DECREMENT':
      return state - 1;
    case 'RESET':
      return 0;
    default:
      return assertNever(action); // 确保处理所有情况
  }
}
```

### 6.2 使用类型日志

```typescript
// 类型级别的日志
type Debug<T> = T & { __debug?: never };

// 在类型中查看中间结果
type Step1 = Debug<SomeType>;
type Step2 = Debug<SomeTransformation<Step1>>;
```

### 6.3 启用严格模式

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  }
}
```

## 7. 工具和配置

### 7.1 ESLint 配置

```json
// .eslintrc.json
{
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint"],
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:@typescript-eslint/recommended-requiring-type-checking"
  ],
  "rules": {
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/explicit-function-return-type": "warn",
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/strict-boolean-expressions": "warn"
  }
}
```

### 7.2 Prettier 配置

```json
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "arrowParens": "avoid"
}
```

## 8. 实践练习

```typescript
// 练习1：重构代码
// TODO: 将以下代码重构为类型安全的版本
function processData(data: any) {
  return data.map((item: any) => ({
    id: item.id,
    name: item.name.toUpperCase()
  }));
}

// 练习2：实现 Result 模式
// TODO: 创建一个类型安全的文件读取函数

// 练习3：性能优化
// TODO: 优化复杂的泛型类型定义

// 练习4：错误处理
// TODO: 实现一个完整的错误处理系统
```

## 9. 常见陷阱

### 9.1 类型断言滥用

```typescript
// ❌ 危险的类型断言
const value = JSON.parse(jsonString) as User;

// ✅ 使用类型守卫
function isUser(value: unknown): value is User {
  // 实现验证逻辑
  return true;
}

const parsed = JSON.parse(jsonString);
if (isUser(parsed)) {
  const user = parsed; // 安全的类型
}
```

### 9.2 枚举 vs 联合类型

```typescript
// ❌ 使用枚举（运行时代码）
enum Status {
  Pending,
  Approved,
  Rejected
}

// ✅ 使用联合类型（零运行时开销）
type Status = 'pending' | 'approved' | 'rejected';
```

## 10. 总结

今天你学习了：
- ✅ 代码组织和命名规范
- ✅ 类型设计最佳实践
- ✅ 性能优化技巧
- ✅ 错误处理模式
- ✅ 调试技巧
- ✅ 工具配置
- ✅ 常见陷阱

## 11. 作业

1. 审查你的项目代码，应用最佳实践
2. 配置 ESLint 和 Prettier
3. 实现完整的错误处理系统
4. 创建项目编码规范文档

## 下一步
明天我们将进行 [第10天：综合复习与总结](../day-10-review/README.md)
