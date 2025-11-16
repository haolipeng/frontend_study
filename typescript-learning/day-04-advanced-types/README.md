# 第4天：高级类型

## 学习目标
- 掌握联合类型和交叉类型
- 理解类型守卫和类型断言
- 学会使用映射类型
- 掌握条件类型

## 1. 联合类型（Union Types）

联合类型表示值可以是几种类型之一。

```typescript
// 基本联合类型
let value: string | number;
value = "hello";
value = 42;
// value = true; // Error

// 函数参数联合类型
function formatInput(input: string | number): string {
  if (typeof input === "string") {
    return input.toUpperCase();
  } else {
    return input.toFixed(2);
  }
}

console.log(formatInput("hello")); // "HELLO"
console.log(formatInput(3.14159)); // "3.14"

// 字面量联合类型
type Status = "pending" | "approved" | "rejected";

function updateStatus(status: Status): void {
  console.log(`Status updated to: ${status}`);
}

updateStatus("approved"); // OK
// updateStatus("completed"); // Error
```

## 2. 交叉类型（Intersection Types）

交叉类型将多个类型合并为一个类型。

```typescript
interface Person {
  name: string;
  age: number;
}

interface Employee {
  employeeId: number;
  department: string;
}

// 交叉类型
type Staff = Person & Employee;

const staff: Staff = {
  name: "Alice",
  age: 30,
  employeeId: 12345,
  department: "Engineering"
};

// 函数中使用
function printStaffInfo(staff: Person & Employee): void {
  console.log(`${staff.name} (${staff.employeeId}) - ${staff.department}`);
}

// Mixin 模式
function extend<T, U>(first: T, second: U): T & U {
  return { ...first, ...second };
}

const person = { name: "Bob", age: 25 };
const employee = { employeeId: 67890, department: "Sales" };
const combined = extend(person, employee);
console.log(combined);
```

## 3. 类型守卫（Type Guards）

### 3.1 typeof 类型守卫

```typescript
function padLeft(value: string, padding: string | number): string {
  if (typeof padding === "number") {
    return " ".repeat(padding) + value;
  }
  if (typeof padding === "string") {
    return padding + value;
  }
  throw new Error("Expected string or number");
}

console.log(padLeft("Hello", 4));      // "    Hello"
console.log(padLeft("Hello", ">>> ")); // ">>> Hello"
```

### 3.2 instanceof 类型守卫

```typescript
class Bird {
  fly() {
    console.log("Flying...");
  }
}

class Fish {
  swim() {
    console.log("Swimming...");
  }
}

function move(animal: Bird | Fish): void {
  if (animal instanceof Bird) {
    animal.fly();
  } else {
    animal.swim();
  }
}

move(new Bird()); // "Flying..."
move(new Fish()); // "Swimming..."
```

### 3.3 in 类型守卫

```typescript
interface Car {
  brand: string;
  drive(): void;
}

interface Boat {
  brand: string;
  sail(): void;
}

function operate(vehicle: Car | Boat): void {
  if ("drive" in vehicle) {
    vehicle.drive();
  } else {
    vehicle.sail();
  }
}
```

### 3.4 自定义类型守卫

```typescript
interface Cat {
  meow(): void;
}

interface Dog {
  bark(): void;
}

// 自定义类型守卫函数
function isCat(pet: Cat | Dog): pet is Cat {
  return (pet as Cat).meow !== undefined;
}

function makeSound(pet: Cat | Dog): void {
  if (isCat(pet)) {
    pet.meow();
  } else {
    pet.bark();
  }
}
```

## 4. 类型断言

### 4.1 基本类型断言

```typescript
// as 语法（推荐）
let someValue: unknown = "this is a string";
let strLength: number = (someValue as string).length;

// 尖括号语法（在 JSX 中不可用）
let strLength2: number = (<string>someValue).length;

// 双重断言（谨慎使用）
const input = document.getElementById("input") as HTMLInputElement;
```

### 4.2 非空断言

```typescript
function processValue(value: string | null): void {
  // 使用 ! 断言值不为 null
  console.log(value!.toUpperCase());
}

// 更安全的方式
function processValueSafe(value: string | null): void {
  if (value !== null) {
    console.log(value.toUpperCase());
  }
}
```

### 4.3 const 断言

```typescript
// 普通对象
let obj1 = { name: "Alice", age: 30 };
obj1.age = 31; // OK

// 使用 const 断言
let obj2 = { name: "Alice", age: 30 } as const;
// obj2.age = 31; // Error: 只读属性

// 数组的 const 断言
let arr = [1, 2, 3] as const;
// arr[0] = 10; // Error
// arr.push(4);  // Error

// 字面量联合类型
const DIRECTIONS = ["north", "south", "east", "west"] as const;
type Direction = typeof DIRECTIONS[number]; // "north" | "south" | "east" | "west"
```

## 5. 映射类型（Mapped Types）

```typescript
// 基本映射类型
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Partial<T> = {
  [P in keyof T]?: T[P];
};

// 示例
interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

type ReadonlyTodo = Readonly<Todo>;
type PartialTodo = Partial<Todo>;

// 自定义映射类型
type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};

type NullableTodo = Nullable<Todo>;
// {
//   title: string | null;
//   description: string | null;
//   completed: boolean | null;
// }

// 添加或删除修饰符
type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

type Required<T> = {
  [P in keyof T]-?: T[P];
};
```

## 6. 条件类型（Conditional Types）

```typescript
// 基本条件类型
type TypeName<T> =
  T extends string ? "string" :
  T extends number ? "number" :
  T extends boolean ? "boolean" :
  T extends undefined ? "undefined" :
  T extends Function ? "function" :
  "object";

type T1 = TypeName<string>;  // "string"
type T2 = TypeName<number>;  // "number"
type T3 = TypeName<() => void>; // "function"

// 分布式条件类型
type ToArray<T> = T extends any ? T[] : never;
type T4 = ToArray<string | number>; // string[] | number[]

// infer 关键字
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : any;

function getUserInfo() {
  return { name: "Alice", age: 30 };
}

type UserInfo = ReturnType<typeof getUserInfo>; // { name: string; age: number }

// 提取数组元素类型
type ElementType<T> = T extends (infer U)[] ? U : never;
type T5 = ElementType<string[]>; // string
type T6 = ElementType<number[]>; // number

// 提取 Promise 类型
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;
type T7 = UnwrapPromise<Promise<string>>; // string
type T8 = UnwrapPromise<number>; // number
```

## 7. 模板字面量类型（Template Literal Types）

```typescript
// 基本模板字面量类型
type World = "world";
type Greeting = `hello ${World}`; // "hello world"

// 联合类型组合
type Color = "red" | "blue" | "green";
type Size = "small" | "medium" | "large";
type CombinedStyle = `${Color}-${Size}`;
// "red-small" | "red-medium" | "red-large" | "blue-small" | ...

// 实际应用：事件处理
type EventName = "click" | "scroll" | "mousemove";
type HandlerName = `on${Capitalize<EventName>}`;
// "onClick" | "onScroll" | "onMousemove"

// 字符串操作工具类型
type UppercaseGreeting = Uppercase<"hello">; // "HELLO"
type LowercaseGreeting = Lowercase<"HELLO">; // "hello"
type CapitalizedGreeting = Capitalize<"hello">; // "Hello"
type UncapitalizedGreeting = Uncapitalize<"Hello">; // "hello"
```

## 8. 索引访问类型

```typescript
interface Person {
  name: string;
  age: number;
  address: {
    street: string;
    city: string;
  };
}

// 访问属性类型
type NameType = Person["name"]; // string
type AgeType = Person["age"];   // number
type AddressType = Person["address"]; // { street: string; city: string }

// 访问嵌套属性
type CityType = Person["address"]["city"]; // string

// 访问所有值类型
type PersonValues = Person[keyof Person]; // string | number | { street: string; city: string }

// 数组索引访问
const MyArray = [
  { name: "Alice", age: 15 },
  { name: "Bob", age: 23 },
  { name: "Eve", age: 38 }
];

type Person2 = typeof MyArray[number]; // { name: string; age: number }
type Age = typeof MyArray[number]["age"]; // number
type Name = typeof MyArray[number]["name"]; // string
```

## 9. 实践练习

```typescript
// 练习1：创建一个函数，处理不同类型的 ID
// TODO: ID 可以是 string 或 number，返回格式化的字符串


// 练习2：类型守卫
// TODO: 创建接口 Rectangle 和 Circle，写一个函数计算面积


// 练习3：映射类型
// TODO: 创建一个 DeepPartial<T> 类型，使所有嵌套属性都变为可选


// 练习4：条件类型
// TODO: 创建 IsArray<T> 类型，检测 T 是否为数组


// 练习5：实际应用
// TODO: 创建一个类型安全的状态管理器，支持 get/set 操作
```

## 10. 实际应用：API 响应处理

```typescript
// API 响应类型
type ApiResponse<T> =
  | { status: "success"; data: T }
  | { status: "error"; error: string };

// 类型守卫
function isSuccess<T>(response: ApiResponse<T>): response is { status: "success"; data: T } {
  return response.status === "success";
}

// 使用示例
interface User {
  id: number;
  name: string;
  email: string;
}

async function fetchUser(id: number): Promise<ApiResponse<User>> {
  // 模拟 API 调用
  return { status: "success", data: { id, name: "Alice", email: "alice@example.com" } };
}

async function handleUserFetch(id: number): Promise<void> {
  const response = await fetchUser(id);

  if (isSuccess(response)) {
    console.log(`User: ${response.data.name}`);
  } else {
    console.error(`Error: ${response.error}`);
  }
}
```

## 11. 总结

今天你学习了：
- ✅ 联合类型和交叉类型
- ✅ 类型守卫（typeof, instanceof, in, 自定义）
- ✅ 类型断言和非空断言
- ✅ 映射类型
- ✅ 条件类型和 infer
- ✅ 模板字面量类型
- ✅ 索引访问类型

## 12. 作业

1. 完成所有练习题
2. 为项目的 API 响应创建类型定义
3. 使用条件类型创建一个类型工具库

## 下一步
明天我们将学习 [第5天：实用工具类型](../day-05-utility-types/README.md)
