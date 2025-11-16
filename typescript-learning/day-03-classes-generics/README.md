# 第3天：类与泛型

## 学习目标
- 掌握 TypeScript 中的类定义和使用
- 理解访问修饰符（public、private、protected）
- 学会使用抽象类
- 掌握泛型的基本概念和应用

## 1. 类（Class）

### 1.1 基本类定义

```typescript
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet(): string {
    return `Hello, my name is ${this.name}`;
  }
}

const person = new Person("Alice", 30);
console.log(person.greet()); // "Hello, my name is Alice"
```

### 1.2 访问修饰符

```typescript
class Employee {
  public name: string;        // 公开（默认）
  private salary: number;     // 私有
  protected department: string; // 受保护

  constructor(name: string, salary: number, department: string) {
    this.name = name;
    this.salary = salary;
    this.department = department;
  }

  public getInfo(): string {
    return `${this.name} works in ${this.department}`;
  }

  private calculateBonus(): number {
    return this.salary * 0.1;
  }

  public getTotalCompensation(): number {
    return this.salary + this.calculateBonus();
  }
}

const emp = new Employee("Bob", 50000, "Engineering");
console.log(emp.name);        // OK: public
// console.log(emp.salary);   // Error: private
// console.log(emp.department); // Error: protected
```

### 1.3 简化构造函数

```typescript
// 使用参数属性
class User {
  constructor(
    public name: string,
    private age: number,
    protected email: string
  ) {}

  getInfo(): string {
    return `${this.name}, ${this.age} years old`;
  }
}

const user = new User("Alice", 25, "alice@example.com");
```

### 1.4 只读属性

```typescript
class Animal {
  readonly species: string;
  readonly legs: number;

  constructor(species: string, legs: number) {
    this.species = species;
    this.legs = legs;
  }
}

const dog = new Animal("Dog", 4);
console.log(dog.species); // "Dog"
// dog.species = "Cat";   // Error: 只读属性
```

### 1.5 Getter 和 Setter

```typescript
class Circle {
  private _radius: number;

  constructor(radius: number) {
    this._radius = radius;
  }

  get radius(): number {
    return this._radius;
  }

  set radius(value: number) {
    if (value < 0) {
      throw new Error("Radius cannot be negative");
    }
    this._radius = value;
  }

  get area(): number {
    return Math.PI * this._radius ** 2;
  }
}

const circle = new Circle(5);
console.log(circle.radius);  // 5
console.log(circle.area);    // 78.54
circle.radius = 10;
console.log(circle.area);    // 314.16
```

### 1.6 静态成员

```typescript
class MathUtils {
  static PI: number = 3.14159;

  static calculateCircleArea(radius: number): number {
    return this.PI * radius ** 2;
  }

  static max(...numbers: number[]): number {
    return Math.max(...numbers);
  }
}

console.log(MathUtils.PI);
console.log(MathUtils.calculateCircleArea(5));
console.log(MathUtils.max(1, 5, 3, 9, 2));
```

### 1.7 继承

```typescript
class Animal {
  constructor(public name: string) {}

  move(distance: number = 0): void {
    console.log(`${this.name} moved ${distance}m.`);
  }
}

class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name);
  }

  bark(): void {
    console.log("Woof! Woof!");
  }

  // 方法重写
  move(distance: number = 5): void {
    console.log("Running...");
    super.move(distance);
  }
}

const dog = new Dog("Buddy", "Golden Retriever");
dog.bark();
dog.move(10);
```

### 1.8 抽象类

```typescript
abstract class Shape {
  constructor(public color: string) {}

  // 抽象方法
  abstract getArea(): number;
  abstract getPerimeter(): number;

  // 具体方法
  describe(): string {
    return `A ${this.color} shape with area ${this.getArea()}`;
  }
}

class Rectangle extends Shape {
  constructor(
    color: string,
    private width: number,
    private height: number
  ) {
    super(color);
  }

  getArea(): number {
    return this.width * this.height;
  }

  getPerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

class Circle2 extends Shape {
  constructor(color: string, private radius: number) {
    super(color);
  }

  getArea(): number {
    return Math.PI * this.radius ** 2;
  }

  getPerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

const rect = new Rectangle("blue", 10, 5);
const circle = new Circle2("red", 7);

console.log(rect.describe());
console.log(circle.describe());
```

## 2. 泛型（Generics）

泛型允许我们创建可重用的组件，可以支持多种类型。

### 2.1 基本泛型函数

```typescript
// 不使用泛型
function identityNumber(arg: number): number {
  return arg;
}

function identityString(arg: string): string {
  return arg;
}

// 使用泛型
function identity<T>(arg: T): T {
  return arg;
}

// 使用
let output1 = identity<string>("myString");
let output2 = identity<number>(100);
let output3 = identity(true); // 类型推断
```

### 2.2 泛型数组

```typescript
function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

const numbers = [1, 2, 3];
const strings = ["a", "b", "c"];

console.log(getFirst(numbers)); // 1
console.log(getFirst(strings)); // "a"

// 使用 Array<T> 语法
function reverse<T>(arr: Array<T>): Array<T> {
  return arr.slice().reverse();
}
```

### 2.3 泛型接口

```typescript
interface GenericIdentityFn<T> {
  (arg: T): T;
}

let myIdentity: GenericIdentityFn<number> = identity;

// 泛型接口用于对象
interface KeyValuePair<K, V> {
  key: K;
  value: V;
}

const kv1: KeyValuePair<string, number> = {
  key: "age",
  value: 30
};

const kv2: KeyValuePair<number, string> = {
  key: 1,
  value: "first"
};
```

### 2.4 泛型类

```typescript
class GenericNumber<T> {
  zeroValue: T;
  add: (x: T, y: T) => T;

  constructor(zeroValue: T, addFn: (x: T, y: T) => T) {
    this.zeroValue = zeroValue;
    this.add = addFn;
  }
}

let myGenericNumber = new GenericNumber<number>(0, (x, y) => x + y);
console.log(myGenericNumber.add(5, 10)); // 15

let myGenericString = new GenericNumber<string>("", (x, y) => x + y);
console.log(myGenericString.add("Hello ", "World")); // "Hello World"
```

### 2.5 泛型约束

```typescript
// 约束泛型必须有 length 属性
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);
  return arg;
}

logLength("hello");        // OK
logLength([1, 2, 3]);      // OK
logLength({ length: 10, value: 3 }); // OK
// logLength(3);           // Error: number 没有 length 属性

// 使用类型参数约束
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

let person = { name: "Alice", age: 30 };
console.log(getProperty(person, "name")); // OK
// console.log(getProperty(person, "unknown")); // Error
```

### 2.6 泛型实用工具类型

```typescript
// Partial<T> - 所有属性可选
interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

function updateTodo(todo: Todo, updates: Partial<Todo>): Todo {
  return { ...todo, ...updates };
}

// Readonly<T> - 所有属性只读
const todo: Readonly<Todo> = {
  title: "Learn TypeScript",
  description: "Study generics",
  completed: false
};

// todo.completed = true; // Error

// Pick<T, K> - 选择特定属性
type TodoPreview = Pick<Todo, "title" | "completed">;

const preview: TodoPreview = {
  title: "Learn TypeScript",
  completed: false
};

// Omit<T, K> - 排除特定属性
type TodoWithoutDescription = Omit<Todo, "description">;

const simpleTodo: TodoWithoutDescription = {
  title: "Learn TypeScript",
  completed: false
};

// Record<K, T> - 创建对象类型
type PageInfo = {
  title: string;
  url: string;
};

type Pages = Record<"home" | "about" | "contact", PageInfo>;

const pages: Pages = {
  home: { title: "Home", url: "/" },
  about: { title: "About", url: "/about" },
  contact: { title: "Contact", url: "/contact" }
};
```

### 2.7 实际应用：数据存储类

```typescript
class DataStore<T> {
  private data: T[] = [];

  add(item: T): void {
    this.data.push(item);
  }

  remove(item: T): boolean {
    const index = this.data.indexOf(item);
    if (index > -1) {
      this.data.splice(index, 1);
      return true;
    }
    return false;
  }

  find(predicate: (item: T) => boolean): T | undefined {
    return this.data.find(predicate);
  }

  getAll(): T[] {
    return [...this.data];
  }

  clear(): void {
    this.data = [];
  }
}

// 使用
interface Product {
  id: number;
  name: string;
  price: number;
}

const productStore = new DataStore<Product>();
productStore.add({ id: 1, name: "Laptop", price: 999 });
productStore.add({ id: 2, name: "Mouse", price: 29 });

const laptop = productStore.find(p => p.id === 1);
console.log(laptop);
```

## 3. 实践练习

```typescript
// 练习1：创建一个 BankAccount 类
// TODO: 包含 private balance, public accountNumber
// TODO: 实现 deposit, withdraw, getBalance 方法


// 练习2：创建抽象类 Vehicle
// TODO: 包含 brand, model 属性
// TODO: 定义抽象方法 start(), stop()
// TODO: 创建 Car 类继承 Vehicle


// 练习3：泛型栈（Stack）
// TODO: 实现 push, pop, peek, isEmpty 方法


// 练习4：泛型过滤函数
// TODO: 写一个 filterArray<T> 函数，接收数组和过滤函数，返回过滤后的数组


// 练习5：类型安全的事件处理器
// TODO: 创建 EventEmitter<T> 类，支持 on, emit, off 方法
```

## 4. 总结

今天你学习了：
- ✅ 类的定义和使用
- ✅ 访问修饰符（public, private, protected）
- ✅ Getter/Setter、静态成员
- ✅ 继承和抽象类
- ✅ 泛型函数、接口、类
- ✅ 泛型约束
- ✅ 实用工具类型

## 5. 作业

1. 完成所有练习题
2. 设计一个用户管理系统的类结构
3. 使用泛型创建一个简单的缓存系统

## 下一步
明天我们将学习 [第4天：高级类型](../day-04-advanced-types/README.md)
