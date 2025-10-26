# Week 3: JavaScript 基础

> **学习目标**：掌握 JavaScript 核心语法和 DOM 操作

**本周学习时长**：7-10 小时
**周末项目**：简单计算器

---

## 📅 本周学习安排

| 天数 | 主题 | 学习时长 | 状态 |
|------|------|----------|------|
| Day 1 | JS 基础、变量、数据类型 | 1-1.5h | ⬜ |
| Day 2 | 函数、箭头函数、作用域 | 1.5-2h | ⬜ |
| Day 3 | 对象和数组 | 1-1.5h | ⬜ |
| Day 4 | 数组方法（map, filter, reduce） | 1.5-2h | ⬜ |
| Day 5 | DOM 操作、querySelector | 1-1.5h | ⬜ |
| Day 6 | 事件处理 | 1-1.5h | ⬜ |
| Day 7 | 周末项目：计算器 | 2-3h | ⬜ |

---

## Day 1: JS 基础、变量、数据类型

### 📚 核心知识点

#### JavaScript 简介

JavaScript 是网页的编程语言，用于实现交互功能。

**引入方式：**

```html
<!-- 外部 JS 文件 -->
<script src="script.js"></script>

<!-- 内联 JS -->
<script>
  console.log('Hello, JavaScript!');
</script>
```

#### 变量声明

```javascript
// var（不推荐，作用域问题）
var name = '张三';

// let（推荐，块级作用域）
let age = 25;
age = 26; // 可以重新赋值

// const（常量，不可重新赋值）
const PI = 3.14159;
// PI = 3.14; // 错误！
```

**类比 Go：**
```
let ≈ Go 中的 var（可变）
const ≈ Go 中的 const（常量）
```

#### 数据类型

```javascript
// 1. Number（数字）
let age = 25;
let price = 19.99;

// 2. String（字符串）
let name = '张三';
let greeting = "你好";
let message = `我是 ${name}`; // 模板字符串

// 3. Boolean（布尔值）
let isActive = true;
let isCompleted = false;

// 4. Undefined（未定义）
let x;
console.log(x); // undefined

// 5. Null（空值）
let y = null;

// 6. Object（对象）
let person = {
  name: '张三',
  age: 25
};

// 7. Array（数组）
let numbers = [1, 2, 3, 4, 5];

// 类型检查
console.log(typeof age);      // "number"
console.log(typeof name);     // "string"
console.log(typeof isActive); // "boolean"
```

### 💻 实践练习

```javascript
// 练习1：变量和类型
let userName = '张三';
const userAge = 30;
let isLoggedIn = true;

console.log(`用户：${userName}，年龄：${userAge}岁`);

// 练习2：类型转换
let numStr = '123';
let num = Number(numStr);     // 字符串转数字
let str = String(456);        // 数字转字符串
let bool = Boolean(0);        // 转布尔值（0 为 false）

// 练习3：简单计算
let width = 10;
let height = 5;
let area = width * height;
console.log(`面积：${area}`);
```

---

## Day 2: 函数、箭头函数、作用域

### 📚 核心知识点

#### 函数声明

```javascript
// 函数声明
function greet(name) {
  return `你好，${name}！`;
}

// 函数调用
let message = greet('张三');
console.log(message); // "你好，张三！"

// 函数表达式
const add = function(a, b) {
  return a + b;
};

console.log(add(5, 3)); // 8
```

#### 箭头函数

```javascript
// 传统函数
function double(x) {
  return x * 2;
}

// 箭头函数
const double = (x) => {
  return x * 2;
};

// 简写（单个参数，单行返回）
const double = x => x * 2;

// 多个参数
const add = (a, b) => a + b;

// 无参数
const sayHello = () => console.log('Hello!');
```

**类比 Go：**
```go
// Go 函数
func add(a int, b int) int {
    return a + b
}

// JS 箭头函数
const add = (a, b) => a + b;
```

#### 作用域

```javascript
// 全局作用域
let globalVar = 'global';

function myFunction() {
  // 函数作用域
  let functionVar = 'function';

  if (true) {
    // 块级作用域
    let blockVar = 'block';
    console.log(globalVar);   // 可访问
    console.log(functionVar); // 可访问
    console.log(blockVar);    // 可访问
  }

  // console.log(blockVar); // 错误！不可访问
}
```

### 💻 实践练习

```javascript
// 练习1：创建多个函数
const square = x => x * x;
const cube = x => x * x * x;
const isEven = num => num % 2 === 0;

console.log(square(5));    // 25
console.log(cube(3));      // 27
console.log(isEven(4));    // true

// 练习2：函数组合
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

const calculate = (a, b, operation) => {
  return operation(a, b);
};

console.log(calculate(10, 2, multiply)); // 20
console.log(calculate(10, 2, divide));   // 5
```

---

## Day 3: 对象和数组

### 📚 核心知识点

#### 对象

```javascript
// 创建对象
const person = {
  name: '张三',
  age: 30,
  job: 'Go Developer',
  skills: ['Go', 'Docker', 'Kubernetes'],

  // 方法
  greet: function() {
    return `你好，我是 ${this.name}`;
  },

  // 箭头函数方法（简写）
  introduce: () => {
    return `我是一名 ${person.job}`;
  }
};

// 访问属性
console.log(person.name);        // "张三"
console.log(person['age']);      // 30

// 调用方法
console.log(person.greet());     // "你好，我是张三"

// 添加/修改属性
person.email = 'zhangsan@example.com';
person.age = 31;

// 删除属性
delete person.job;

// 对象解构
const { name, age } = person;
console.log(name); // "张三"
```

**类比 Go：**
```go
// Go 结构体
type Person struct {
    Name string
    Age  int
}

// JS 对象
const person = {
  name: '张三',
  age: 30
};
```

#### 数组

```javascript
// 创建数组
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, 'two', true, { name: '张三' }];

// 访问元素
console.log(numbers[0]);  // 1

// 修改元素
numbers[0] = 10;

// 数组长度
console.log(numbers.length); // 5

// 添加元素
numbers.push(6);          // 末尾添加
numbers.unshift(0);       // 开头添加

// 删除元素
numbers.pop();            // 删除末尾
numbers.shift();          // 删除开头

// 数组解构
const [first, second, ...rest] = numbers;
console.log(first);  // 第一个元素
console.log(rest);   // 剩余元素
```

### 💻 实践练习

```javascript
// 练习1：用户管理
const users = [
  { id: 1, name: '张三', role: 'admin' },
  { id: 2, name: '李四', role: 'user' },
  { id: 3, name: '王五', role: 'user' }
];

// 查找用户
const findUser = (id) => {
  return users.find(user => user.id === id);
};

console.log(findUser(2)); // { id: 2, name: '李四', role: 'user' }

// 练习2：商品对象
const product = {
  id: 101,
  name: 'Laptop',
  price: 5999,
  stock: 50,

  buy: function(quantity) {
    if (quantity <= this.stock) {
      this.stock -= quantity;
      return `购买成功！剩余库存：${this.stock}`;
    }
    return '库存不足！';
  }
};

console.log(product.buy(5));
```

---

## Day 4: 数组方法（map, filter, reduce）

### 📚 核心知识点

#### map - 转换数组

```javascript
const numbers = [1, 2, 3, 4, 5];

// 每个元素乘以 2
const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// 提取对象属性
const users = [
  { name: '张三', age: 30 },
  { name: '李四', age: 25 }
];

const names = users.map(user => user.name);
console.log(names); // ['张三', '李四']
```

#### filter - 过滤数组

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

// 过滤偶数
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens); // [2, 4, 6]

// 过滤用户
const users = [
  { name: '张三', age: 30 },
  { name: '李四', age: 17 },
  { name: '王五', age: 25 }
];

const adults = users.filter(user => user.age >= 18);
console.log(adults);
```

#### reduce - 归约数组

```javascript
const numbers = [1, 2, 3, 4, 5];

// 求和
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum); // 15

// 求最大值
const max = numbers.reduce((acc, num) => Math.max(acc, num), -Infinity);
console.log(max); // 5

// 统计
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(count); // { apple: 3, banana: 2, orange: 1 }
```

**类比 Go：**
```go
// Go 中需要手写循环
total := 0
for _, num := range numbers {
    total += num
}

// JS 使用 reduce
const total = numbers.reduce((acc, num) => acc + num, 0);
```

### 💻 实践练习

```javascript
// 练习：综合使用
const products = [
  { name: 'Laptop', price: 5999, category: 'electronics' },
  { name: 'Phone', price: 3999, category: 'electronics' },
  { name: 'Book', price: 49, category: 'books' },
  { name: 'Desk', price: 899, category: 'furniture' }
];

// 1. 获取所有电子产品
const electronics = products.filter(p => p.category === 'electronics');

// 2. 获取所有产品名称
const productNames = products.map(p => p.name);

// 3. 计算总价
const totalPrice = products.reduce((sum, p) => sum + p.price, 0);

// 4. 链式调用：电子产品总价
const electronicsTotal = products
  .filter(p => p.category === 'electronics')
  .reduce((sum, p) => sum + p.price, 0);

console.log(electronicsTotal); // 9998
```

---

## Day 5: DOM 操作

### 📚 核心知识点

#### 选择元素

```javascript
// 通过 ID
const header = document.getElementById('header');

// 通过类名
const items = document.getElementsByClassName('item');

// 通过标签名
const paragraphs = document.getElementsByTagName('p');

// querySelector（推荐）
const firstItem = document.querySelector('.item');
const allItems = document.querySelectorAll('.item');
```

#### 修改内容和属性

```javascript
// 修改文本
const title = document.querySelector('h1');
title.textContent = '新标题';
title.innerHTML = '<strong>粗体标题</strong>';

// 修改属性
const link = document.querySelector('a');
link.href = 'https://example.com';
link.setAttribute('target', '_blank');

// 修改样式
title.style.color = 'blue';
title.style.fontSize = '24px';

// 修改类
title.classList.add('highlight');
title.classList.remove('old-class');
title.classList.toggle('active');
```

#### 创建和删除元素

```javascript
// 创建元素
const div = document.createElement('div');
div.textContent = 'Hello!';
div.classList.add('box');

// 添加到页面
document.body.appendChild(div);

// 删除元素
const oldElement = document.querySelector('.old');
oldElement.remove();
```

### 💻 实践练习

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>DOM 练习</title>
</head>
<body>
  <h1 id="title">原标题</h1>
  <button id="changeBtn">改变标题</button>
  <ul id="list"></ul>
  <button id="addBtn">添加项目</button>

  <script>
    // 改变标题
    const changeBtn = document.getElementById('changeBtn');
    changeBtn.addEventListener('click', () => {
      document.getElementById('title').textContent = '新标题';
    });

    // 添加列表项
    const addBtn = document.getElementById('addBtn');
    const list = document.getElementById('list');
    let counter = 1;

    addBtn.addEventListener('click', () => {
      const li = document.createElement('li');
      li.textContent = `项目 ${counter++}`;
      list.appendChild(li);
    });
  </script>
</body>
</html>
```

---

## Day 6: 事件处理

### 📚 核心知识点

#### 事件监听

```javascript
// 点击事件
const button = document.querySelector('button');
button.addEventListener('click', function() {
  console.log('按钮被点击了！');
});

// 箭头函数
button.addEventListener('click', () => {
  console.log('按钮被点击了！');
});

// 事件对象
button.addEventListener('click', (event) => {
  console.log('点击位置：', event.clientX, event.clientY);
  event.target.style.backgroundColor = 'blue';
});
```

#### 常用事件

```javascript
// 表单事件
input.addEventListener('input', (e) => {
  console.log('输入内容：', e.target.value);
});

input.addEventListener('change', (e) => {
  console.log('值已改变：', e.target.value);
});

form.addEventListener('submit', (e) => {
  e.preventDefault(); // 阻止表单提交
  console.log('表单提交');
});

// 鼠标事件
element.addEventListener('mouseenter', () => {
  console.log('鼠标进入');
});

element.addEventListener('mouseleave', () => {
  console.log('鼠标离开');
});

// 键盘事件
document.addEventListener('keydown', (e) => {
  console.log('按键：', e.key);
});
```

### 💻 实践练习

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>事件练习</title>
  <style>
    .box {
      width: 200px;
      height: 200px;
      background-color: #3498db;
      margin: 20px;
      cursor: pointer;
      transition: background-color 0.3s;
    }
  </style>
</head>
<body>
  <div class="box"></div>
  <input type="text" id="nameInput" placeholder="输入姓名">
  <p id="output"></p>

  <script>
    // 鼠标悬停改变颜色
    const box = document.querySelector('.box');
    box.addEventListener('mouseenter', () => {
      box.style.backgroundColor = '#e74c3c';
    });

    box.addEventListener('mouseleave', () => {
      box.style.backgroundColor = '#3498db';
    });

    // 实时显示输入
    const input = document.getElementById('nameInput');
    const output = document.getElementById('output');

    input.addEventListener('input', (e) => {
      output.textContent = `你好，${e.target.value}！`;
    });
  </script>
</body>
</html>
```

---

## Day 7: 周末项目 - 计算器

### 🎯 项目要求

创建一个简单的计算器，支持基本运算（+、-、×、÷）

### 💻 完整代码

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>简单计算器</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-family: Arial, sans-serif;
    }

    .calculator {
      background-color: #2c3e50;
      border-radius: 15px;
      padding: 20px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }

    .display {
      background-color: #34495e;
      color: white;
      font-size: 2rem;
      padding: 20px;
      text-align: right;
      border-radius: 10px;
      margin-bottom: 15px;
      min-height: 60px;
      word-wrap: break-word;
    }

    .buttons {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }

    button {
      padding: 20px;
      font-size: 1.2rem;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.2s;
      font-weight: bold;
    }

    button:hover {
      transform: scale(1.05);
    }

    button:active {
      transform: scale(0.95);
    }

    .number {
      background-color: #ecf0f1;
      color: #2c3e50;
    }

    .operator {
      background-color: #3498db;
      color: white;
    }

    .equals {
      background-color: #2ecc71;
      color: white;
      grid-column: span 2;
    }

    .clear {
      background-color: #e74c3c;
      color: white;
      grid-column: span 2;
    }
  </style>
</head>
<body>
  <div class="calculator">
    <div class="display" id="display">0</div>
    <div class="buttons">
      <button class="clear" onclick="clearDisplay()">C</button>
      <button class="operator" onclick="appendOperator('/')">/</button>
      <button class="operator" onclick="appendOperator('*')">×</button>

      <button class="number" onclick="appendNumber('7')">7</button>
      <button class="number" onclick="appendNumber('8')">8</button>
      <button class="number" onclick="appendNumber('9')">9</button>
      <button class="operator" onclick="appendOperator('-')">-</button>

      <button class="number" onclick="appendNumber('4')">4</button>
      <button class="number" onclick="appendNumber('5')">5</button>
      <button class="number" onclick="appendNumber('6')">6</button>
      <button class="operator" onclick="appendOperator('+')">+</button>

      <button class="number" onclick="appendNumber('1')">1</button>
      <button class="number" onclick="appendNumber('2')">2</button>
      <button class="number" onclick="appendNumber('3')">3</button>
      <button class="number" onclick="appendNumber('0')">0</button>

      <button class="number" onclick="appendNumber('.')">.</button>
      <button class="equals" onclick="calculate()">=</button>
    </div>
  </div>

  <script>
    let currentInput = '';
    let operator = '';
    let previousInput = '';

    const display = document.getElementById('display');

    function updateDisplay(value) {
      display.textContent = value || '0';
    }

    function appendNumber(number) {
      if (currentInput === '0' && number !== '.') {
        currentInput = number;
      } else {
        currentInput += number;
      }
      updateDisplay(currentInput);
    }

    function appendOperator(op) {
      if (currentInput === '') return;

      if (previousInput !== '') {
        calculate();
      }

      operator = op;
      previousInput = currentInput;
      currentInput = '';
    }

    function calculate() {
      if (previousInput === '' || currentInput === '' || operator === '') return;

      const prev = parseFloat(previousInput);
      const current = parseFloat(currentInput);
      let result;

      switch(operator) {
        case '+':
          result = prev + current;
          break;
        case '-':
          result = prev - current;
          break;
        case '*':
          result = prev * current;
          break;
        case '/':
          result = current !== 0 ? prev / current : 'Error';
          break;
      }

      currentInput = result.toString();
      operator = '';
      previousInput = '';
      updateDisplay(currentInput);
    }

    function clearDisplay() {
      currentInput = '';
      operator = '';
      previousInput = '';
      updateDisplay('0');
    }
  </script>
</body>
</html>
```

### ✅ 项目检查清单

- [ ] 支持基本运算（+、-、×、÷）
- [ ] 清除功能
- [ ] 小数点支持
- [ ] 防止除以零
- [ ] 美观的 UI
- [ ] 按钮悬停效果

---

## 📝 Week 3 总结

✅ JavaScript 基础语法
✅ 函数和箭头函数
✅ 对象和数组
✅ 数组方法（map, filter, reduce）
✅ DOM 操作
✅ 事件处理

---

👉 [返回主学习计划](frontend-learning-plan.md) | [开始 Week 4](week-04-javascript-advanced.md)
