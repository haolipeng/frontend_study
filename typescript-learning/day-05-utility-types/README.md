# 第5天：实用工具类型与装饰器

## 学习目标
- 掌握 TypeScript 内置工具类型
- 学会创建自定义工具类型
- 了解装饰器的基本使用
- 实践类型编程技巧

## 1. TypeScript 内置工具类型

### 1.1 Partial<T>

将所有属性变为可选。

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

// 使用 Partial
function updateUser(user: User, updates: Partial<User>): User {
  return { ...user, ...updates };
}

const user: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  age: 30
};

const updated = updateUser(user, { age: 31 }); // 只更新 age
```

### 1.2 Required<T>

将所有属性变为必选。

```typescript
interface Props {
  a?: number;
  b?: string;
}

const obj: Props = { a: 5 }; // OK

const obj2: Required<Props> = { a: 5 }; // Error: 缺少 'b'
const obj3: Required<Props> = { a: 5, b: "hello" }; // OK
```

### 1.3 Readonly<T>

将所有属性变为只读。

```typescript
interface Todo {
  title: string;
  completed: boolean;
}

const todo: Readonly<Todo> = {
  title: "Learn TypeScript",
  completed: false
};

// todo.completed = true; // Error: 只读属性
```

### 1.4 Pick<T, K>

从 T 中选择一组属性 K。

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  age: number;
}

// 只选择公开信息
type PublicUser = Pick<User, "id" | "name" | "email">;

const publicUser: PublicUser = {
  id: 1,
  name: "Alice",
  email: "alice@example.com"
};
```

### 1.5 Omit<T, K>

从 T 中排除一组属性 K。

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

// 排除敏感信息
type UserWithoutPassword = Omit<User, "password">;

const safeUser: UserWithoutPassword = {
  id: 1,
  name: "Alice",
  email: "alice@example.com"
};
```

### 1.6 Record<K, T>

创建一个对象类型，键为 K，值为 T。

```typescript
type PageName = "home" | "about" | "contact";

interface PageInfo {
  title: string;
  url: string;
  description: string;
}

const pages: Record<PageName, PageInfo> = {
  home: {
    title: "Home",
    url: "/",
    description: "Home page"
  },
  about: {
    title: "About",
    url: "/about",
    description: "About us"
  },
  contact: {
    title: "Contact",
    url: "/contact",
    description: "Contact us"
  }
};

// 简单用法
type Scores = Record<string, number>;
const testScores: Scores = {
  math: 95,
  english: 88,
  science: 92
};
```

### 1.7 Exclude<T, U>

从 T 中排除可以赋值给 U 的类型。

```typescript
type T0 = Exclude<"a" | "b" | "c", "a">; // "b" | "c"
type T1 = Exclude<"a" | "b" | "c", "a" | "b">; // "c"
type T2 = Exclude<string | number | (() => void), Function>; // string | number
```

### 1.8 Extract<T, U>

从 T 中提取可以赋值给 U 的类型。

```typescript
type T0 = Extract<"a" | "b" | "c", "a" | "f">; // "a"
type T1 = Extract<string | number | (() => void), Function>; // () => void
```

### 1.9 NonNullable<T>

从 T 中排除 null 和 undefined。

```typescript
type T0 = NonNullable<string | number | undefined>; // string | number
type T1 = NonNullable<string[] | null | undefined>; // string[]
```

### 1.10 ReturnType<T>

获取函数返回类型。

```typescript
function getUser() {
  return { name: "Alice", age: 30 };
}

type User = ReturnType<typeof getUser>; // { name: string; age: number }

type T0 = ReturnType<() => string>; // string
type T1 = ReturnType<(s: string) => void>; // void
```

### 1.11 Parameters<T>

获取函数参数类型。

```typescript
function createUser(name: string, age: number, isAdmin: boolean) {
  return { name, age, isAdmin };
}

type Params = Parameters<typeof createUser>; // [string, number, boolean]

// 使用
function callCreateUser(...args: Parameters<typeof createUser>) {
  return createUser(...args);
}
```

### 1.12 ConstructorParameters<T>

获取构造函数参数类型。

```typescript
class Person {
  constructor(public name: string, public age: number) {}
}

type PersonParams = ConstructorParameters<typeof Person>; // [string, number]
```

### 1.13 InstanceType<T>

获取构造函数的实例类型。

```typescript
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

type PersonInstance = InstanceType<typeof Person>; // Person
```

## 2. 自定义工具类型

### 2.1 DeepPartial

```typescript
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

interface Config {
  server: {
    host: string;
    port: number;
    ssl: {
      enabled: boolean;
      cert: string;
    };
  };
  database: {
    host: string;
    port: number;
  };
}

// 可以只提供部分嵌套配置
const partialConfig: DeepPartial<Config> = {
  server: {
    port: 3000,
    ssl: {
      enabled: true
    }
  }
};
```

### 2.2 DeepReadonly

```typescript
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

interface MutableConfig {
  settings: {
    theme: string;
    options: {
      autoSave: boolean;
    };
  };
}

const config: DeepReadonly<MutableConfig> = {
  settings: {
    theme: "dark",
    options: {
      autoSave: true
    }
  }
};

// 所有层级都是只读
// config.settings.theme = "light"; // Error
// config.settings.options.autoSave = false; // Error
```

### 2.3 Mutable

```typescript
type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

interface ReadonlyUser {
  readonly id: number;
  readonly name: string;
}

type MutableUser = Mutable<ReadonlyUser>;
// { id: number; name: string }
```

### 2.4 PickByType

```typescript
type PickByType<T, U> = {
  [P in keyof T as T[P] extends U ? P : never]: T[P];
};

interface Example {
  name: string;
  age: number;
  isActive: boolean;
  score: number;
}

type StringProps = PickByType<Example, string>; // { name: string }
type NumberProps = PickByType<Example, number>; // { age: number; score: number }
```

### 2.5 OmitByType

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : P]: T[P];
};

type NonStringProps = OmitByType<Example, string>;
// { age: number; isActive: boolean; score: number }
```

## 3. 装饰器（Decorators）

装饰器是实验性特性，需要在 `tsconfig.json` 中启用：

```json
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  }
}
```

### 3.1 类装饰器

```typescript
function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class Greeter {
  greeting: string;
  constructor(message: string) {
    this.greeting = message;
  }
  greet() {
    return `Hello, ${this.greeting}`;
  }
}
```

### 3.2 方法装饰器

```typescript
function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;

  descriptor.value = function(...args: any[]) {
    console.log(`Calling ${propertyKey} with args:`, args);
    const result = originalMethod.apply(this, args);
    console.log(`Result:`, result);
    return result;
  };

  return descriptor;
}

class Calculator {
  @log
  add(a: number, b: number): number {
    return a + b;
  }
}

const calc = new Calculator();
calc.add(2, 3);
// 输出:
// Calling add with args: [2, 3]
// Result: 5
```

### 3.3 属性装饰器

```typescript
function readonly(target: any, propertyKey: string) {
  Object.defineProperty(target, propertyKey, {
    writable: false
  });
}

class Person {
  @readonly
  name: string = "Alice";
}

const person = new Person();
// person.name = "Bob"; // 在严格模式下会报错
```

## 4. 实践练习

```typescript
// 练习1：创建一个类型，提取接口中所有函数类型的属性
// TODO: FunctionProperties<T>


// 练习2：创建一个类型，将接口的所有属性变为 Promise
// TODO: Promisify<T>


// 练习3：创建一个类型，获取数组元素类型
// TODO: ArrayElement<T>


// 练习4：创建一个类型安全的事件系统
// TODO: 使用 Record 和泛型


// 练习5：实现一个简单的验证装饰器
// TODO: @validate 装饰器，验证方法参数
```

## 5. 实际应用示例

### 表单类型管理

```typescript
interface UserForm {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  age: number;
  terms: boolean;
}

// 表单值类型
type FormValues = UserForm;

// 表单错误类型
type FormErrors = Partial<Record<keyof UserForm, string>>;

// 表单字段状态
type FieldStatus = "pristine" | "touched" | "dirty" | "valid" | "invalid";

type FormFieldState = Record<keyof UserForm, FieldStatus>;

// 使用示例
class FormManager<T extends Record<string, any>> {
  private values: Partial<T> = {};
  private errors: Partial<Record<keyof T, string>> = {};

  setValue<K extends keyof T>(field: K, value: T[K]): void {
    this.values[field] = value;
  }

  getValue<K extends keyof T>(field: K): T[K] | undefined {
    return this.values[field];
  }

  setError<K extends keyof T>(field: K, error: string): void {
    this.errors[field] = error;
  }

  getError<K extends keyof T>(field: K): string | undefined {
    return this.errors[field];
  }

  isValid(): boolean {
    return Object.keys(this.errors).length === 0;
  }
}

const userForm = new FormManager<UserForm>();
userForm.setValue("username", "alice");
userForm.setValue("email", "alice@example.com");
```

## 6. 总结

今天你学习了：
- ✅ 13 种 TypeScript 内置工具类型
- ✅ 自定义工具类型的创建
- ✅ 装饰器的基本使用
- ✅ 类型编程实践技巧

## 7. 作业

1. 完成所有练习题
2. 为项目创建一套完整的类型工具库
3. 使用装饰器实现日志、缓存等功能

## 下一步
明天我们将学习 [第6天:模块与命名空间](../day-06-modules-namespaces/README.md)
