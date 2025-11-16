# 第6天：模块系统与配置

## 学习目标
- 理解 ES6 模块系统
- 掌握模块导入导出
- 了解命名空间的使用
- 掌握 tsconfig.json 配置

## 1. ES6 模块

### 1.1 导出（Export）

```typescript
// math.ts - 命名导出
export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export const PI = 3.14159;

export class Calculator {
  multiply(a: number, b: number): number {
    return a * b;
  }
}

// 批量导出
function divide(a: number, b: number): number {
  return a / b;
}

function power(base: number, exponent: number): number {
  return Math.pow(base, exponent);
}

export { divide, power };

// 重命名导出
function sqrt(n: number): number {
  return Math.sqrt(n);
}

export { sqrt as squareRoot };
```

### 1.2 默认导出（Default Export）

```typescript
// user.ts
export default class User {
  constructor(public name: string, public age: number) {}

  greet(): string {
    return `Hello, I'm ${this.name}`;
  }
}

// 或者
class User {
  constructor(public name: string, public age: number) {}
}

export default User;

// 也可以导出值
export default {
  name: "Default Config",
  version: "1.0.0"
};
```

### 1.3 导入（Import）

```typescript
// 命名导入
import { add, subtract, PI } from "./math";

console.log(add(5, 3));
console.log(PI);

// 重命名导入
import { add as sum, subtract as minus } from "./math";

console.log(sum(5, 3));

// 导入所有
import * as MathUtils from "./math";

console.log(MathUtils.add(5, 3));
console.log(MathUtils.PI);

// 默认导入
import User from "./user";

const user = new User("Alice", 30);

// 混合导入
import User, { add, PI } from "./math-with-default";
```

### 1.4 重新导出（Re-export）

```typescript
// utils/index.ts - 聚合导出
export { add, subtract } from "./math";
export { default as User } from "./user";
export * from "./string-utils";

// 使用
import { add, User } from "./utils";
```

## 2. 类型导入导出

### 2.1 类型导出

```typescript
// types.ts
export interface User {
  id: number;
  name: string;
  email: string;
}

export type Status = "active" | "inactive" | "pending";

export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}
```

### 2.2 类型导入

```typescript
// 普通导入（包含类型和值）
import { User, Status } from "./types";

// 仅类型导入（TypeScript 3.8+）
import type { User, Status } from "./types";

// 混合导入
import { type User, someFunction } from "./module";

// 仅导入类型用于类型注解
import type * as Types from "./types";

let user: Types.User;
```

### 2.3 类型重新导出

```typescript
// types/index.ts
export type { User, Status } from "./user-types";
export type { Product, Category } from "./product-types";
```

## 3. 模块解析

### 3.1 相对导入

```typescript
// 相对路径
import { User } from "./models/user";
import { config } from "../config";
import { API } from "../../api";
```

### 3.2 非相对导入

```typescript
// 从 node_modules 导入
import React from "react";
import { Observable } from "rxjs";

// 使用路径映射（需要配置 tsconfig.json）
import { User } from "@/models/user";
import { API } from "@utils/api";
```

## 4. 命名空间（Namespace）

命名空间主要用于组织代码，现在更推荐使用模块。

```typescript
// shapes.ts
namespace Shapes {
  export interface Point {
    x: number;
    y: number;
  }

  export class Circle {
    constructor(public center: Point, public radius: number) {}

    getArea(): number {
      return Math.PI * this.radius ** 2;
    }
  }

  export class Rectangle {
    constructor(public topLeft: Point, public width: number, public height: number) {}

    getArea(): number {
      return this.width * this.height;
    }
  }
}

// 使用
const circle = new Shapes.Circle({ x: 0, y: 0 }, 10);
console.log(circle.getArea());
```

### 4.1 嵌套命名空间

```typescript
namespace Company {
  export namespace Employees {
    export class Developer {
      constructor(public name: string) {}
    }

    export class Designer {
      constructor(public name: string) {}
    }
  }

  export namespace Products {
    export class Software {
      constructor(public name: string) {}
    }
  }
}

const dev = new Company.Employees.Developer("Alice");
const product = new Company.Products.Software("App");
```

### 4.2 命名空间别名

```typescript
import Emp = Company.Employees;

const dev = new Emp.Developer("Bob");
```

## 5. tsconfig.json 配置

### 5.1 基础配置

```json
{
  "compilerOptions": {
    // 基本选项
    "target": "ES2020",              // 编译目标
    "module": "ESNext",              // 模块系统
    "lib": ["ES2020", "DOM"],        // 包含的库文件

    // 模块解析
    "moduleResolution": "node",      // 模块解析策略
    "baseUrl": ".",                  // 基础目录
    "paths": {                       // 路径映射
      "@/*": ["src/*"],
      "@utils/*": ["src/utils/*"],
      "@components/*": ["src/components/*"]
    },
    "rootDir": "./src",              // 源文件根目录
    "outDir": "./dist",              // 输出目录

    // 严格检查
    "strict": true,                  // 启用所有严格检查
    "noImplicitAny": true,          // 不允许隐式 any
    "strictNullChecks": true,       // 严格空检查
    "strictFunctionTypes": true,    // 严格函数类型
    "strictBindCallApply": true,    // 严格 bind/call/apply
    "strictPropertyInitialization": true, // 严格属性初始化
    "noImplicitThis": true,         // 不允许隐式 this

    // 额外检查
    "noUnusedLocals": true,         // 检查未使用的局部变量
    "noUnusedParameters": true,     // 检查未使用的参数
    "noImplicitReturns": true,      // 检查函数返回值
    "noFallthroughCasesInSwitch": true, // 检查 switch 穿透

    // 其他选项
    "esModuleInterop": true,        // ES 模块互操作
    "allowSyntheticDefaultImports": true, // 允许合成默认导入
    "skipLibCheck": true,           // 跳过库文件检查
    "forceConsistentCasingInFileNames": true, // 强制文件名大小写一致
    "resolveJsonModule": true,      // 允许导入 JSON
    "declaration": true,            // 生成 .d.ts 文件
    "declarationMap": true,         // 生成声明文件的 sourcemap
    "sourceMap": true               // 生成 sourcemap
  },
  "include": ["src/**/*"],          // 包含的文件
  "exclude": ["node_modules", "dist"] // 排除的文件
}
```

### 5.2 不同项目类型的配置

#### Node.js 项目

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "moduleResolution": "node"
  }
}
```

#### React 项目

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "allowJs": true,
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

## 6. 声明文件（.d.ts）

### 6.1 类型声明

```typescript
// types.d.ts
declare module "my-library" {
  export function doSomething(value: string): number;

  export interface Config {
    option1: string;
    option2: number;
  }

  export class MyClass {
    constructor(config: Config);
    method(): void;
  }
}
```

### 6.2 全局类型声明

```typescript
// global.d.ts
declare global {
  interface Window {
    myCustomProperty: string;
  }

  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: "development" | "production" | "test";
      API_URL: string;
      API_KEY: string;
    }
  }
}

export {};
```

### 6.3 环境声明

```typescript
// environment.d.ts
declare const API_URL: string;
declare const VERSION: string;

declare function gtag(...args: any[]): void;

// 使用
console.log(API_URL);
gtag("event", "page_view");
```

## 7. 实践项目结构

```
project/
├── src/
│   ├── types/
│   │   ├── index.ts          # 类型聚合
│   │   ├── user.ts           # 用户类型
│   │   └── api.ts            # API 类型
│   ├── utils/
│   │   ├── index.ts
│   │   ├── math.ts
│   │   └── string.ts
│   ├── models/
│   │   ├── User.ts
│   │   └── Product.ts
│   ├── services/
│   │   ├── api.ts
│   │   └── auth.ts
│   └── index.ts
├── @types/                   # 自定义声明文件
│   └── custom.d.ts
├── tsconfig.json
└── package.json
```

## 8. 实践练习

创建一个模块化的项目：

```typescript
// 练习1：创建用户模块
// TODO: types/user.ts - 定义用户相关类型
// TODO: models/User.ts - 创建 User 类
// TODO: services/userService.ts - 用户服务


// 练习2：创建工具模块
// TODO: utils/validation.ts - 验证工具
// TODO: utils/formatting.ts - 格式化工具
// TODO: utils/index.ts - 聚合导出


// 练习3：配置路径别名
// TODO: 修改 tsconfig.json，添加 @ 别名


// 练习4：创建类型声明
// TODO: 为第三方库创建类型声明文件
```

## 9. 总结

今天你学习了：
- ✅ ES6 模块的导入导出
- ✅ 类型的导入导出
- ✅ 模块解析策略
- ✅ 命名空间的使用
- ✅ tsconfig.json 配置
- ✅ 声明文件的编写
- ✅ 项目模块化组织

## 10. 作业

1. 创建一个模块化的项目结构
2. 配置合适的 tsconfig.json
3. 为项目创建类型声明文件
4. 使用路径别名优化导入

## 下一步
明天我们将学习 [第7天：框架集成（Svelte/React）](../day-07-framework-integration/README.md)
