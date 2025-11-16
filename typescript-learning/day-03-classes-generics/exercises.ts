// ===== 第3天：类与泛型练习 =====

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


// ===== 参考答案 =====
/*
// 答案1：BankAccount 类
class BankAccount {
  private balance: number;
  public accountNumber: string;

  constructor(accountNumber: string, initialBalance: number = 0) {
    this.accountNumber = accountNumber;
    this.balance = initialBalance;
  }

  deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Deposited ${amount}. New balance: ${this.balance}`);
    }
  }

  withdraw(amount: number): boolean {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      console.log(`Withdrew ${amount}. New balance: ${this.balance}`);
      return true;
    }
    console.log("Insufficient funds");
    return false;
  }

  getBalance(): number {
    return this.balance;
  }
}

// 答案2：Vehicle 抽象类
abstract class Vehicle {
  constructor(public brand: string, public model: string) {}

  abstract start(): void;
  abstract stop(): void;

  getInfo(): string {
    return `${this.brand} ${this.model}`;
  }
}

class Car extends Vehicle {
  constructor(brand: string, model: string, private fuelType: string) {
    super(brand, model);
  }

  start(): void {
    console.log(`${this.getInfo()} is starting with ${this.fuelType}...`);
  }

  stop(): void {
    console.log(`${this.getInfo()} is stopping.`);
  }
}

// 答案3：泛型栈
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }
}

// 答案4：泛型过滤函数
function filterArray<T>(arr: T[], predicate: (item: T) => boolean): T[] {
  return arr.filter(predicate);
}

// 答案5：类型安全的事件处理器
class EventEmitter<T> {
  private listeners: Array<(data: T) => void> = [];

  on(listener: (data: T) => void): void {
    this.listeners.push(listener);
  }

  emit(data: T): void {
    this.listeners.forEach(listener => listener(data));
  }

  off(listener: (data: T) => void): void {
    const index = this.listeners.indexOf(listener);
    if (index > -1) {
      this.listeners.splice(index, 1);
    }
  }
}

// 测试代码
const account = new BankAccount("ACC001", 1000);
account.deposit(500);
account.withdraw(200);
console.log(`Balance: ${account.getBalance()}`);

const car = new Car("Toyota", "Camry", "gasoline");
car.start();
car.stop();

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
numberStack.push(3);
console.log(numberStack.pop()); // 3
console.log(numberStack.peek()); // 2

const numbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = filterArray(numbers, n => n % 2 === 0);
console.log(evenNumbers); // [2, 4, 6]

interface MessageEvent {
  message: string;
  timestamp: number;
}

const emitter = new EventEmitter<MessageEvent>();
emitter.on(data => console.log(`Message: ${data.message} at ${data.timestamp}`));
emitter.emit({ message: "Hello", timestamp: Date.now() });
*/
