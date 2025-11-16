# 第2天：函数与接口

## 学习目标
- 掌握 TypeScript 中的函数类型定义
- 理解接口（Interface）的概念和使用
- 学会使用可选属性和只读属性
- 了解函数重载

## 1. 函数类型

### 1.1 基本函数定义

```typescript
// 命名函数
function add(x: number, y: number): number {
  return x + y;
}

// 匿名函数
let myAdd = function(x: number, y: number): number {
  return x + y;
};

// 箭头函数
let myAdd2 = (x: number, y: number): number => {
  return x + y;
};

// 简写箭头函数
let myAdd3 = (x: number, y: number): number => x + y;
```

### 1.2 完整函数类型

```typescript
// 函数类型定义
let myAdd: (x: number, y: number) => number;

myAdd = function(x: number, y: number): number {
  return x + y;
};

// 使用类型别名
type AddFunction = (a: number, b: number) => number;

let add: AddFunction = (a, b) => a + b;
```

### 1.3 可选参数和默认参数

```typescript
// 可选参数（用 ? 标记）
function buildName(firstName: string, lastName?: string): string {
  if (lastName) {
    return `${firstName} ${lastName}`;
  }
  return firstName;
}

console.log(buildName("Bob")); // "Bob"
console.log(buildName("Bob", "Smith")); // "Bob Smith"

// 默认参数
function buildName2(firstName: string, lastName: string = "Smith"): string {
  return `${firstName} ${lastName}`;
}

console.log(buildName2("Bob")); // "Bob Smith"
console.log(buildName2("Bob", "Adams")); // "Bob Adams"
```

### 1.4 剩余参数

```typescript
function sum(...numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3, 4, 5)); // 15

// 混合使用
function buildFullName(firstName: string, ...otherNames: string[]): string {
  return [firstName, ...otherNames].join(" ");
}

console.log(buildFullName("Joseph", "Samuel", "Lucas"));
// "Joseph Samuel Lucas"
```

### 1.5 函数重载

TypeScript 允许声明函数重载，以支持多种调用方式。

```typescript
// 重载签名
function reverse(x: string): string;
function reverse(x: number): number;
function reverse(x: string[]): string[];

// 实现签名
function reverse(x: string | number | string[]): string | number | string[] {
  if (typeof x === "string") {
    return x.split("").reverse().join("");
  } else if (typeof x === "number") {
    return Number(x.toString().split("").reverse().join(""));
  } else {
    return x.slice().reverse();
  }
}

console.log(reverse("hello")); // "olleh"
console.log(reverse(12345));   // 54321
console.log(reverse(["a", "b", "c"])); // ["c", "b", "a"]
```

## 2. 接口（Interface）

接口是 TypeScript 的核心概念之一，用于定义对象的结构。

### 2.1 对象接口

```typescript
interface User {
  name: string;
  age: number;
}

function printUser(user: User): void {
  console.log(`Name: ${user.name}, Age: ${user.age}`);
}

let myUser: User = {
  name: "Alice",
  age: 30
};

printUser(myUser);
```

### 2.2 可选属性

```typescript
interface Config {
  color?: string;
  width?: number;
}

function createSquare(config: Config): { color: string; area: number } {
  let newSquare = { color: "white", area: 100 };

  if (config.color) {
    newSquare.color = config.color;
  }
  if (config.width) {
    newSquare.area = config.width * config.width;
  }

  return newSquare;
}

let mySquare = createSquare({ color: "black" });
```

### 2.3 只读属性

```typescript
interface Point {
  readonly x: number;
  readonly y: number;
}

let p1: Point = { x: 10, y: 20 };
// p1.x = 5; // Error: 不能修改只读属性

// 只读数组
let a: number[] = [1, 2, 3, 4];
let ro: ReadonlyArray<number> = a;

// ro[0] = 12;       // Error
// ro.push(5);       // Error
// a = ro;           // Error
```

### 2.4 函数接口

```typescript
interface SearchFunc {
  (source: string, subString: string): boolean;
}

let mySearch: SearchFunc;

mySearch = function(src: string, sub: string): boolean {
  return src.indexOf(sub) > -1;
};

console.log(mySearch("Hello TypeScript", "Type")); // true
```

### 2.5 类接口

```typescript
interface ClockInterface {
  currentTime: Date;
  setTime(d: Date): void;
}

class Clock implements ClockInterface {
  currentTime: Date = new Date();

  setTime(d: Date) {
    this.currentTime = d;
  }

  constructor(h: number, m: number) {}
}
```

### 2.6 接口继承

```typescript
interface Shape {
  color: string;
}

interface Square extends Shape {
  sideLength: number;
}

let square: Square = {
  color: "blue",
  sideLength: 10
};

// 多重继承
interface PenStroke {
  penWidth: number;
}

interface SquareWithPen extends Shape, PenStroke {
  sideLength: number;
}

let squareWithPen: SquareWithPen = {
  color: "blue",
  sideLength: 10,
  penWidth: 5.0
};
```

### 2.7 索引签名

```typescript
// 字符串索引
interface StringArray {
  [index: number]: string;
}

let myArray: StringArray = ["Bob", "Fred"];
let myStr: string = myArray[0];

// 对象索引
interface Dictionary {
  [key: string]: string;
}

let dict: Dictionary = {
  name: "Alice",
  city: "Beijing"
};

// 混合使用
interface Person {
  name: string;
  age: number;
  [key: string]: any; // 允许其他任意属性
}

let person: Person = {
  name: "Bob",
  age: 30,
  email: "bob@example.com",
  phone: "123456789"
};
```

## 3. Type vs Interface

```typescript
// Type 别名
type UserType = {
  name: string;
  age: number;
};

// Interface
interface UserInterface {
  name: string;
  age: number;
}

// 主要区别：
// 1. Interface 可以被扩展（extends）和实现（implements）
// 2. Type 可以表示联合类型、交叉类型等
// 3. Interface 可以声明合并

// Type 的高级用法
type ID = string | number;
type User = {
  id: ID;
  name: string;
};

// Interface 声明合并
interface Window {
  title: string;
}

interface Window {
  ts: number;
}

// 相当于
// interface Window {
//   title: string;
//   ts: number;
// }
```

## 4. 实践练习

创建 `exercises.ts` 文件：

```typescript
// 练习1：定义用户接口
// TODO: 创建 User 接口，包含 id(number), name(string), email(string), age(可选number)


// 练习2：函数类型
// TODO: 写一个函数 getUserInfo，接收 User 类型参数，返回格式化的用户信息字符串


// 练习3：带默认参数的函数
// TODO: 写一个函数 createUser，接收 name 和可选的 age(默认18)，返回 User 对象


// 练习4：函数重载
// TODO: 写一个 formatData 函数
// - 接收 string 返回大写
// - 接收 number 返回格式化的数字（保留2位小数）


// 练习5：接口继承
// TODO: 创建 Admin 接口，继承 User，添加 permissions 属性（string[]）
```

## 5. 项目实战示例

创建一个简单的任务管理系统的类型定义：

```typescript
// task.ts
interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt?: Date;
}

interface TaskFilter {
  completed?: boolean;
  searchText?: string;
}

type TaskAction = "create" | "update" | "delete" | "toggle";

interface TaskManager {
  tasks: Task[];
  addTask(title: string, description?: string): Task;
  updateTask(id: number, updates: Partial<Task>): boolean;
  deleteTask(id: number): boolean;
  filterTasks(filter: TaskFilter): Task[];
}

// 实现示例
const taskManager: TaskManager = {
  tasks: [],

  addTask(title: string, description?: string): Task {
    const task: Task = {
      id: Date.now(),
      title,
      description,
      completed: false,
      createdAt: new Date()
    };
    this.tasks.push(task);
    return task;
  },

  updateTask(id: number, updates: Partial<Task>): boolean {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      Object.assign(task, updates, { updatedAt: new Date() });
      return true;
    }
    return false;
  },

  deleteTask(id: number): boolean {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index > -1) {
      this.tasks.splice(index, 1);
      return true;
    }
    return false;
  },

  filterTasks(filter: TaskFilter): Task[] {
    return this.tasks.filter(task => {
      if (filter.completed !== undefined && task.completed !== filter.completed) {
        return false;
      }
      if (filter.searchText && !task.title.includes(filter.searchText)) {
        return false;
      }
      return true;
    });
  }
};
```

## 6. 总结

今天你学习了：
- ✅ 函数类型定义（参数、返回值）
- ✅ 可选参数、默认参数、剩余参数
- ✅ 函数重载
- ✅ 接口的定义和使用
- ✅ 可选属性和只读属性
- ✅ 接口继承和索引签名
- ✅ Type 与 Interface 的区别

## 7. 作业

1. 完成所有练习题
2. 为 ebpf-based-microsegment 项目设计网络流量数据的接口定义
3. 创建一个简单的 API 响应类型系统

## 下一步
明天我们将学习 [第3天：类与泛型](../day-03-classes-generics/README.md)
