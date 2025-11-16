// ===== 第2天：函数与接口练习 =====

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


// ===== 参考答案 =====
/*
// 答案1
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}

// 答案2
function getUserInfo(user: User): string {
  const age = user.age !== undefined ? `, Age: ${user.age}` : '';
  return `ID: ${user.id}, Name: ${user.name}, Email: ${user.email}${age}`;
}

// 答案3
let nextId = 1;
function createUser(name: string, age: number = 18): User {
  return {
    id: nextId++,
    name,
    email: `${name.toLowerCase()}@example.com`,
    age
  };
}

// 答案4
function formatData(data: string): string;
function formatData(data: number): string;
function formatData(data: string | number): string {
  if (typeof data === "string") {
    return data.toUpperCase();
  } else {
    return data.toFixed(2);
  }
}

// 答案5
interface Admin extends User {
  permissions: string[];
}

// 测试代码
const user1 = createUser("Alice", 25);
const user2 = createUser("Bob");
console.log(getUserInfo(user1));
console.log(getUserInfo(user2));

console.log(formatData("hello")); // "HELLO"
console.log(formatData(3.14159)); // "3.14"

const admin: Admin = {
  id: 100,
  name: "Admin",
  email: "admin@example.com",
  age: 30,
  permissions: ["read", "write", "delete"]
};
console.log(getUserInfo(admin));
*/
