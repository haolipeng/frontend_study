# Week 4: JavaScript 进阶

> **学习目标**：掌握异步编程和 API 调用

**本周学习时长**：7-10 小时
**周末项目**：天气查询应用

---

## 📅 本周学习安排

| 天数 | 主题 | 学习时长 | 状态 |
|------|------|----------|------|
| Day 1 | ES6+ 特性（解构、展开运算符） | 1-1.5h | ⬜ |
| Day 2 | Promise 基础 | 1.5-2h | ⬜ |
| Day 3 | async/await | 1-1.5h | ⬜ |
| Day 4 | fetch API 调用 | 1.5-2h | ⬜ |
| Day 5 | 错误处理和 loading 状态 | 1-1.5h | ⬜ |
| Day 6 | 本地存储（localStorage） | 1-1.5h | ⬜ |
| Day 7 | 周末项目：天气查询应用 | 2-3h | ⬜ |

---

## Day 1: ES6+ 特性

### 📚 核心知识点

#### 解构赋值

```javascript
// 数组解构
const arr = [1, 2, 3, 4, 5];
const [first, second, ...rest] = arr;
console.log(first);  // 1
console.log(rest);   // [3, 4, 5]

// 对象解构
const user = { name: '张三', age: 30, job: 'Go Developer' };
const { name, age } = user;
console.log(name);   // "张三"

// 重命名
const { name: userName, age: userAge } = user;

// 默认值
const { city = '北京' } = user;
```

**类比 Go：**
```go
// Go 中的多返回值
name, age := getUser()

// JS 解构
const { name, age } = getUser();
```

#### 展开运算符

```javascript
// 数组展开
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];  // [1, 2, 3, 4, 5, 6]

// 对象展开
const obj1 = { name: '张三', age: 30 };
const obj2 = { job: 'Developer' };
const merged = { ...obj1, ...obj2 };

// 函数参数
const numbers = [1, 5, 3, 9, 2];
console.log(Math.max(...numbers));  // 9
```

#### 模板字符串

```javascript
const name = '张三';
const age = 30;

// 多行字符串
const message = `
  你好，我是 ${name}
  我今年 ${age} 岁
  我是一名开发者
`;

// 表达式
const total = `总价：${price * quantity} 元`;
```

### 💻 实践练习

```javascript
// 练习：用户信息处理
const users = [
  { id: 1, name: '张三', skills: ['Go', 'Docker'] },
  { id: 2, name: '李四', skills: ['Python', 'Django'] }
];

// 使用解构和展开
const processUsers = (users) => {
  return users.map(({ id, name, skills }) => ({
    userId: id,
    fullName: name,
    allSkills: [...skills, 'Git']
  }));
};

console.log(processUsers(users));
```

---

## Day 2-3: Promise 和 async/await

### 📚 核心知识点

#### Promise 基础

```javascript
// 创建 Promise
const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;
      if (success) {
        resolve({ data: 'Hello' });
      } else {
        reject('Error occurred');
      }
    }, 1000);
  });
};

// 使用 Promise
fetchData()
  .then(result => {
    console.log(result.data);
    return 'next step';
  })
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.error(error);
  });
```

**类比 Go：**
```go
// Go 中的错误处理
data, err := fetchData()
if err != nil {
    log.Error(err)
    return
}

// Promise 链式调用类似于逐步处理
```

#### async/await

```javascript
// async 函数
async function getData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

// 调用
getData().then(data => console.log(data));

// 或在另一个 async 函数中
async function main() {
  const data = await getData();
  console.log(data);
}
```

### 💻 实践练习

```javascript
// 模拟 API 调用
const mockFetch = (url, delay = 1000) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        url,
        data: `数据来自 ${url}`
      });
    }, delay);
  });
};

// 使用 async/await
async function fetchMultiple() {
  try {
    const result1 = await mockFetch('/api/users');
    console.log(result1);

    const result2 = await mockFetch('/api/products');
    console.log(result2);

    // 并行请求
    const [users, products] = await Promise.all([
      mockFetch('/api/users'),
      mockFetch('/api/products')
    ]);

    console.log(users, products);
  } catch (error) {
    console.error(error);
  }
}

fetchMultiple();
```

---

## Day 4: fetch API

### 📚 核心知识点

#### GET 请求

```javascript
// 基础 GET 请求
fetch('https://api.example.com/users')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));

// 使用 async/await
async function getUsers() {
  try {
    const response = await fetch('https://api.example.com/users');

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('获取数据失败:', error);
  }
}
```

#### POST 请求

```javascript
async function createUser(userData) {
  try {
    const response = await fetch('https://api.example.com/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('创建用户失败:', error);
  }
}

// 使用
createUser({ name: '张三', email: 'zhangsan@example.com' });
```

**类比 Go：**
```go
// Go HTTP 客户端
resp, err := http.Get("https://api.example.com/users")
if err != nil {
    log.Fatal(err)
}
defer resp.Body.close()

// JS fetch
const response = await fetch('https://api.example.com/users');
const data = await response.json();
```

### 💻 实践练习

```javascript
// 实践：GitHub API
async function getGitHubUser(username) {
  const url = `https://api.github.com/users/${username}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('用户不存在');
    }

    const user = await response.json();

    console.log(`姓名：${user.name}`);
    console.log(`仓库数：${user.public_repos}`);
    console.log(`关注者：${user.followers}`);

    return user;
  } catch (error) {
    console.error(error.message);
  }
}

getGitHubUser('torvalds');
```

---

## Day 5: 错误处理和 Loading 状态

### 📚 核心知识点

```javascript
// Loading 状态管理
let isLoading = false;
let error = null;
let data = null;

async function fetchWithLoading(url) {
  // 开始加载
  isLoading = true;
  error = null;
  updateUI();

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    data = await response.json();
  } catch (err) {
    error = err.message;
  } finally {
    isLoading = false;
    updateUI();
  }
}

function updateUI() {
  const container = document.getElementById('container');

  if (isLoading) {
    container.innerHTML = '<p>加载中...</p>';
    return;
  }

  if (error) {
    container.innerHTML = `<p class="error">错误：${error}</p>`;
    return;
  }

  if (data) {
    container.innerHTML = `<p>数据：${JSON.stringify(data)}</p>`;
  }
}
```

### 💻 实践练习

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>API 数据获取</title>
  <style>
    .loading { color: blue; }
    .error { color: red; }
    .success { color: green; }
  </style>
</head>
<body>
  <button id="loadBtn">加载数据</button>
  <div id="status"></div>
  <div id="content"></div>

  <script>
    const statusDiv = document.getElementById('status');
    const contentDiv = document.getElementById('content');
    const loadBtn = document.getElementById('loadBtn');

    async function loadData() {
      statusDiv.innerHTML = '<p class="loading">加载中...</p>';
      contentDiv.innerHTML = '';
      loadBtn.disabled = true;

      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

        if (!response.ok) {
          throw new Error('网络错误');
        }

        const data = await response.json();

        statusDiv.innerHTML = '<p class="success">加载成功！</p>';
        contentDiv.innerHTML = `
          <h2>${data.title}</h2>
          <p>${data.body}</p>
        `;
      } catch (error) {
        statusDiv.innerHTML = `<p class="error">错误：${error.message}</p>`;
      } finally {
        loadBtn.disabled = false;
      }
    }

    loadBtn.addEventListener('click', loadData);
  </script>
</body>
</html>
```

---

## Day 6: localStorage

### 📚 核心知识点

```javascript
// 保存数据
localStorage.setItem('username', '张三');
localStorage.setItem('user', JSON.stringify({
  name: '张三',
  age: 30
}));

// 读取数据
const username = localStorage.getItem('username');
const user = JSON.parse(localStorage.getItem('user'));

// 删除数据
localStorage.removeItem('username');

// 清空所有数据
localStorage.clear();

// 检查键是否存在
if (localStorage.getItem('username')) {
  console.log('用户名存在');
}
```

### 💻 实践练习

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>待办事项（持久化）</title>
</head>
<body>
  <input type="text" id="todoInput" placeholder="输入待办事项">
  <button id="addBtn">添加</button>
  <ul id="todoList"></ul>

  <script>
    const input = document.getElementById('todoInput');
    const addBtn = document.getElementById('addBtn');
    const list = document.getElementById('todoList');

    // 从 localStorage 加载
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // 渲染列表
    function renderTodos() {
      list.innerHTML = '';
      todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.textContent = todo;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '删除';
        deleteBtn.onclick = () => deleteTodo(index);

        li.appendChild(deleteBtn);
        list.appendChild(li);
      });
    }

    // 添加待办
    function addTodo() {
      const text = input.value.trim();
      if (text) {
        todos.push(text);
        localStorage.setItem('todos', JSON.stringify(todos));
        input.value = '';
        renderTodos();
      }
    }

    // 删除待办
    function deleteTodo(index) {
      todos.splice(index, 1);
      localStorage.setItem('todos', JSON.stringify(todos));
      renderTodos();
    }

    addBtn.addEventListener('click', addTodo);
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') addTodo();
    });

    // 初始渲染
    renderTodos();
  </script>
</body>
</html>
```

---

## Day 7: 周末项目 - 天气查询应用

### 🎯 项目要求

创建一个天气查询应用：
- 输入城市名查询天气
- 显示温度、天气状况、湿度等
- Loading 状态
- 错误处理
- 使用 localStorage 保存最近查询

### 💻 完整代码

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>天气查询</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: Arial, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }

    .container {
      background-color: white;
      border-radius: 20px;
      padding: 30px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      max-width: 500px;
      width: 100%;
    }

    h1 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 30px;
    }

    .search-box {
      display: flex;
      gap: 10px;
      margin-bottom: 30px;
    }

    #cityInput {
      flex: 1;
      padding: 15px;
      font-size: 1rem;
      border: 2px solid #ecf0f1;
      border-radius: 10px;
      outline: none;
    }

    #cityInput:focus {
      border-color: #3498db;
    }

    #searchBtn {
      padding: 15px 30px;
      background-color: #3498db;
      color: white;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      font-size: 1rem;
      transition: background-color 0.3s;
    }

    #searchBtn:hover {
      background-color: #2980b9;
    }

    #searchBtn:disabled {
      background-color: #95a5a6;
      cursor: not-allowed;
    }

    .weather-info {
      text-align: center;
    }

    .loading {
      color: #3498db;
      font-size: 1.2rem;
    }

    .error {
      color: #e74c3c;
      background-color: #fadbd8;
      padding: 15px;
      border-radius: 10px;
    }

    .weather-display {
      padding: 20px;
    }

    .city-name {
      font-size: 2rem;
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .temperature {
      font-size: 3rem;
      color: #3498db;
      font-weight: bold;
      margin: 20px 0;
    }

    .description {
      font-size: 1.3rem;
      color: #7f8c8d;
      margin-bottom: 20px;
      text-transform: capitalize;
    }

    .details {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-top: 20px;
    }

    .detail-item {
      background-color: #ecf0f1;
      padding: 15px;
      border-radius: 10px;
    }

    .detail-label {
      color: #7f8c8d;
      font-size: 0.9rem;
    }

    .detail-value {
      color: #2c3e50;
      font-size: 1.2rem;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🌤️ 天气查询</h1>

    <div class="search-box">
      <input type="text" id="cityInput" placeholder="输入城市名（如：Beijing）">
      <button id="searchBtn">查询</button>
    </div>

    <div id="weatherInfo" class="weather-info"></div>
  </div>

  <script>
    const API_KEY = 'YOUR_API_KEY'; // 需要在 openweathermap.org 注册获取
    const cityInput = document.getElementById('cityInput');
    const searchBtn = document.getElementById('searchBtn');
    const weatherInfo = document.getElementById('weatherInfo');

    // 从 localStorage 加载上次查询的城市
    const lastCity = localStorage.getItem('lastCity');
    if (lastCity) {
      cityInput.value = lastCity;
    }

    async function getWeather(city) {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=zh_cn`;

      // 显示 loading
      weatherInfo.innerHTML = '<p class="loading">加载中...</p>';
      searchBtn.disabled = true;

      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error('城市未找到');
        }

        const data = await response.json();

        // 保存到 localStorage
        localStorage.setItem('lastCity', city);

        // 显示天气信息
        displayWeather(data);

      } catch (error) {
        weatherInfo.innerHTML = `
          <div class="error">
            <p>❌ ${error.message}</p>
            <p>请检查城市名称是否正确</p>
          </div>
        `;
      } finally {
        searchBtn.disabled = false;
      }
    }

    function displayWeather(data) {
      const { name, main, weather, wind } = data;

      weatherInfo.innerHTML = `
        <div class="weather-display">
          <h2 class="city-name">${name}</h2>
          <div class="temperature">${Math.round(main.temp)}°C</div>
          <p class="description">${weather[0].description}</p>

          <div class="details">
            <div class="detail-item">
              <div class="detail-label">体感温度</div>
              <div class="detail-value">${Math.round(main.feels_like)}°C</div>
            </div>
            <div class="detail-item">
              <div class="detail-label">湿度</div>
              <div class="detail-value">${main.humidity}%</div>
            </div>
            <div class="detail-item">
              <div class="detail-label">风速</div>
              <div class="detail-value">${wind.speed} m/s</div>
            </div>
            <div class="detail-item">
              <div class="detail-label">气压</div>
              <div class="detail-value">${main.pressure} hPa</div>
            </div>
          </div>
        </div>
      `;
    }

    searchBtn.addEventListener('click', () => {
      const city = cityInput.value.trim();
      if (city) {
        getWeather(city);
      }
    });

    cityInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
          getWeather(city);
        }
      }
    });

    // 如果有上次查询的城市，自动查询
    if (lastCity) {
      getWeather(lastCity);
    }
  </script>
</body>
</html>
```

### 📝 使用说明

1. 在 [OpenWeatherMap](https://openweathermap.org/api) 注册并获取免费 API Key
2. 将 `YOUR_API_KEY` 替换为你的 API Key
3. 输入城市名（英文），如 "Beijing", "Shanghai", "London"

### ✅ 项目检查清单

- [ ] API 调用功能
- [ ] Loading 状态显示
- [ ] 错误处理
- [ ] 显示天气详情
- [ ] localStorage 保存查询历史
- [ ] 响应式设计

---

## 📝 Week 4 总结

✅ ES6+ 特性（解构、展开、模板字符串）
✅ Promise 和 async/await
✅ fetch API 调用
✅ 错误处理
✅ localStorage 数据持久化

**恭喜！** 你已经掌握了 JavaScript 的核心知识和异步编程，可以开始学习现代前端框架了！

---

👉 [返回主学习计划](frontend-learning-plan.md) | [开始 Week 5](week-05-nodejs-and-tools.md)
