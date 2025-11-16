# 第1天：TypeScript 基础类型

## 学习目标
- 理解 TypeScript 是什么以及为什么使用它
- 掌握基本数据类型
- 学会配置 TypeScript 开发环境
- 完成第一个 TypeScript 程序

## 1. TypeScript 简介

TypeScript 是 JavaScript 的超集，添加了静态类型系统。它可以在编译时发现错误，提供更好的代码提示和重构支持。

### 为什么使用 TypeScript？
- **类型安全**：在编译时捕获错误
- **更好的 IDE 支持**：智能提示、自动补全
- **代码可维护性**：大型项目更易维护
- **现代 JavaScript 特性**：支持最新的 ES 特性

## 2. 环境配置

### 安装 TypeScript
```bash
# 全局安装
npm install -g typescript

# 项目内安装
npm install --save-dev typescript

# 查看版本
tsc --version
```

### 初始化 TypeScript 配置
```bash
tsc --init
```

这会创建 `tsconfig.json` 文件。

## 3. 基础类型

### 3.1 原始类型

```typescript
// 布尔值
let isDone: boolean = false;

// 数字
let decimal: number = 6;
let hex: number = 0xf00d;
let binary: number = 0b1010;
let octal: number = 0o744;

// 字符串
let color: string = "blue";
let fullName: string = `Bob Smith`;
let sentence: string = `Hello, my name is ${fullName}.`;

// undefined 和 null
let u: undefined = undefined;
let n: null = null;
```

### 3.2 数组

```typescript
// 方式1：类型[]
let list1: number[] = [1, 2, 3];

// 方式2：Array<类型>
let list2: Array<number> = [1, 2, 3];

// 字符串数组
let names: string[] = ["Alice", "Bob", "Charlie"];
```

### 3.3 元组（Tuple）

元组允许表示一个已知元素数量和类型的数组。

```typescript
// 声明一个元组类型
let x: [string, number];

// 正确初始化
x = ["hello", 10];

// 错误初始化
// x = [10, "hello"]; // Error

// 访问元素
console.log(x[0].substring(1)); // "ello"
console.log(x[1].toFixed(2));   // "10.00"
```

### 3.4 枚举（Enum）

```typescript
// 数字枚举
enum Color {
  Red,
  Green,
  Blue
}
let c: Color = Color.Green;

// 手动赋值
enum Status {
  Success = 200,
  NotFound = 404,
  ServerError = 500
}

// 字符串枚举
enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT"
}
```

### 3.5 Any 类型

当不确定类型时可以使用 `any`，但应该尽量避免使用。

```typescript
let notSure: any = 4;
notSure = "maybe a string";
notSure = false;

let list: any[] = [1, true, "free"];
```

### 3.6 Unknown 类型

`unknown` 是 `any` 的类型安全版本。

```typescript
let value: unknown;

value = true;
value = 42;
value = "hello";

// 使用前需要类型检查
if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

### 3.7 Void

表示没有任何类型，通常用于函数没有返回值。

```typescript
function warnUser(): void {
  console.log("This is a warning message");
}

// void 类型变量只能赋值 undefined
let unusable: void = undefined;
```

### 3.8 Never

表示永不存在的值的类型。

```typescript
// 抛出异常的函数
function error(message: string): never {
  throw new Error(message);
}

// 无限循环
function infiniteLoop(): never {
  while (true) {}
}
```

### 3.9 Object

```typescript
let obj: object = { name: "Alice" };

// 更具体的对象类型
let person: { name: string; age: number } = {
  name: "Bob",
  age: 30
};
```

## 4. 类型断言

当你比 TypeScript 更了解某个值的类型时，可以使用类型断言。

```typescript
// 尖括号语法
let someValue: any = "this is a string";
let strLength: number = (<string>someValue).length;

// as 语法（推荐，特别是在 JSX 中）
let someValue2: any = "this is a string";
let strLength2: number = (someValue2 as string).length;
```

## 5. 实践练习

创建 `exercises.ts` 文件，完成以下练习：

```typescript
// 练习1：声明不同类型的变量
// TODO: 声明一个布尔类型变量 isStudent，值为 true

// TODO: 声明一个数字类型变量 age，值为 25

// TODO: 声明一个字符串类型变量 username，值为你的名字


// 练习2：数组操作
// TODO: 声明一个数字数组 scores，包含 [85, 90, 78, 92]

// TODO: 声明一个字符串数组 courses，包含 ["TypeScript", "React", "Node.js"]


// 练习3：元组
// TODO: 声明一个元组 userInfo，包含用户名（字符串）和年龄（数字）


// 练习4：枚举
// TODO: 创建一个枚举 UserRole，包含 Admin, User, Guest


// 练习5：函数返回类型
// TODO: 写一个函数 greet，接收 name (string) 参数，返回问候语（string）

// TODO: 写一个函数 logMessage，接收 message (string) 参数，无返回值
```

## 6. 编译和运行

```bash
# 编译 TypeScript 文件
tsc exercises.ts

# 运行编译后的 JavaScript
node exercises.js

# 或使用 ts-node 直接运行
npm install -g ts-node
ts-node exercises.ts
```

## 7. 总结

今天你学习了：
- ✅ TypeScript 的基本概念
- ✅ 开发环境配置
- ✅ 9 种基础类型：boolean, number, string, array, tuple, enum, any, unknown, void, never, object
- ✅ 类型断言

## 8. 作业

1. 完成所有练习题
2. 创建一个 `student.ts` 文件，定义学生信息（姓名、年龄、成绩数组、是否毕业）
3. 尝试故意写一些类型错误的代码，观察 TypeScript 的错误提示

## 下一步
明天我们将学习 [第2天：函数与接口](../day-02-functions-interfaces/README.md)
