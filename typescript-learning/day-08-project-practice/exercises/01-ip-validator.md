# 练习1：IP 地址验证器

## 📚 练习概述

**难度**: ⭐☆☆☆☆ (入门级)
**预计时间**: 30 分钟
**文件**: `01-ip-validator.ts`

### 学习目标

通过本练习，你将学会：
- ✅ 定义精确的接口类型
- ✅ 使用联合类型组合多个类型
- ✅ 实现类型守卫函数
- ✅ 处理可选属性
- ✅ 验证和解析字符串数据

## 🎯 任务说明

### 背景

在网络应用中，IP 地址是最基础的数据类型之一。在你的 eBPF 微隔离项目中，需要频繁处理 IPv4 和 IPv6 地址。本练习将帮助你创建一个类型安全的 IP 地址验证和解析系统。

### 功能需求

你需要实现以下功能：

1. **类型定义**: 定义 IPv4 和 IPv6 地址的接口
2. **格式验证**: 验证 IP 地址字符串的格式是否正确
3. **类型守卫**: 区分 IPv4 和 IPv6 地址
4. **地址解析**: 将字符串解析为类型化的对象
5. **格式化输出**: 将地址对象格式化为字符串
6. **CIDR 支持**: 支持 CIDR 前缀（如 192.168.1.0/24）

## 📝 详细任务

### TODO 1.1: 定义 IP 地址类型

**任务**: 定义 `IPv4Address` 和 `IPv6Address` 接口

**提示**:
```typescript
interface IPv4Address {
  address: string;    // IP 地址字符串
  version: 4;         // 字面量类型，标识 IPv4
  cidr?: number;      // 可选的 CIDR 前缀 (0-32)
}

interface IPv6Address {
  address: string;
  version: 6;         // 字面量类型，标识 IPv6
  cidr?: number;      // 可选的 CIDR 前缀 (0-128)
}

// 联合类型
type IPAddress = IPv4Address | IPv6Address;
```

**知识点**:
- **接口 (Interface)**: 定义对象的结构
- **字面量类型**: `version: 4` 只能是数字 4
- **可选属性**: `cidr?` 表示可选
- **联合类型**: `A | B` 表示可以是 A 或 B

---

### TODO 1.2: 实现 IPv4 验证函数

**任务**: 实现 `isValidIPv4(ip: string): boolean`

**思路**:
1. 使用正则表达式检查格式
2. 分割字符串为 4 部分
3. 验证每部分是否在 0-255 范围内

**示例实现**:
```typescript
function isValidIPv4(ip: string): boolean {
  // 1. 检查基本格式
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (!ipv4Regex.test(ip)) {
    return false;
  }

  // 2. 检查每个数字的范围
  return ip.split('.').every(part => {
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255;
  });
}
```

**测试用例**:
```typescript
isValidIPv4("192.168.1.1")    // ✓ true
isValidIPv4("10.0.0.1")       // ✓ true
isValidIPv4("256.1.1.1")      // ✗ false (256 超出范围)
isValidIPv4("192.168.1")      // ✗ false (只有3段)
```

**知识点**:
- 正则表达式
- `split()` 和 `every()` 数组方法
- 字符串到数字的转换

---

### TODO 1.3: 实现 IPv6 验证函数

**任务**: 实现 `isValidIPv6(ip: string): boolean`

**思路**:
IPv6 格式更复杂，支持压缩表示法（::）

**简化实现**:
```typescript
function isValidIPv6(ip: string): boolean {
  // 标准格式: 8组，每组4个十六进制数字
  const ipv6Regex = /^([0-9a-fA-F]{0,4}:){7}[0-9a-fA-F]{0,4}$/;

  // 压缩格式: 支持 ::
  const ipv6CompressedRegex = /^([0-9a-fA-F]{0,4}:){0,7}::([0-9a-fA-F]{0,4}:){0,7}[0-9a-fA-F]{0,4}$/;

  return ipv6Regex.test(ip) || ipv6CompressedRegex.test(ip);
}
```

**测试用例**:
```typescript
isValidIPv6("2001:0db8:85a3:0000:0000:8a2e:0370:7334")  // ✓ true
isValidIPv6("2001:db8::1")                              // ✓ true (压缩)
isValidIPv6("invalid")                                  // ✗ false
```

---

### TODO 1.4: 实现类型守卫

**任务**: 实现 `isIPv4(ip: IPAddress): ip is IPv4Address`

**说明**: 类型守卫允许 TypeScript 缩窄类型范围

**实现**:
```typescript
function isIPv4(ip: IPAddress): ip is IPv4Address {
  return ip.version === 4;
}
```

**使用示例**:
```typescript
const ip: IPAddress = parseIPAddress("192.168.1.1");

if (isIPv4(ip)) {
  // TypeScript 知道这里 ip 是 IPv4Address
  console.log(ip.address);  // ✓ 类型安全
  console.log(ip.version);  // ✓ 类型是 4
}
```

**知识点**:
- **类型谓词**: `ip is IPv4Address` 语法
- **类型缩窄**: 在 if 块内，类型更具体

---

### TODO 1.5: 实现 IP 地址解析器

**任务**: 实现 `parseIPAddress(ipString: string): IPAddress | null`

**思路**:
1. 分离 IP 地址和 CIDR（如果有）
2. 尝试解析为 IPv4
3. 如果不是 IPv4，尝试 IPv6
4. 验证 CIDR 范围
5. 返回对应的对象或 null

**实现框架**:
```typescript
function parseIPAddress(ipString: string): IPAddress | null {
  // 1. 分离 IP 和 CIDR
  const parts = ipString.split('/');
  const ipPart = parts[0];
  const cidr = parts[1] ? parseInt(parts[1], 10) : undefined;

  // 2. 尝试解析为 IPv4
  if (isValidIPv4(ipPart)) {
    // 验证 CIDR 范围 (0-32)
    if (cidr !== undefined && (cidr < 0 || cidr > 32)) {
      return null;
    }
    return { address: ipPart, version: 4, cidr };
  }

  // 3. 尝试解析为 IPv6
  if (isValidIPv6(ipPart)) {
    // 验证 CIDR 范围 (0-128)
    if (cidr !== undefined && (cidr < 0 || cidr > 128)) {
      return null;
    }
    return { address: ipPart, version: 6, cidr };
  }

  // 4. 都不是，返回 null
  return null;
}
```

**测试用例**:
```typescript
parseIPAddress("192.168.1.1")       // { address: "192.168.1.1", version: 4 }
parseIPAddress("10.0.0.0/24")       // { address: "10.0.0.0", version: 4, cidr: 24 }
parseIPAddress("2001:db8::1/64")    // { address: "2001:db8::1", version: 6, cidr: 64 }
parseIPAddress("invalid")           // null
```

---

### TODO 1.6: 实现 IP 地址格式化

**任务**: 实现 `formatIPAddress(ip: IPAddress): string`

**思路**: 如果有 CIDR，添加 /前缀

**实现**:
```typescript
function formatIPAddress(ip: IPAddress): string {
  let result = ip.address;

  if (ip.cidr !== undefined) {
    result += `/${ip.cidr}`;
  }

  return result;
}
```

**使用示例**:
```typescript
const ip1 = { address: "192.168.1.1", version: 4 as const };
formatIPAddress(ip1);  // "192.168.1.1"

const ip2 = { address: "10.0.0.0", version: 4 as const, cidr: 24 };
formatIPAddress(ip2);  // "10.0.0.0/24"
```

---

## 🧪 测试

运行测试：
```bash
npx ts-node 01-ip-validator.ts
```

**预期输出**:
```
===== 练习1：IP 地址验证器 =====

测试 IP 地址解析：

✓ 192.168.1.1                                 => 192.168.1.1
  类型: IPv4

✓ 10.0.0.1/24                                 => 10.0.0.1/24
  类型: IPv4

✗ 256.1.1.1                                   => Invalid

✓ 2001:0db8:85a3:0000:0000:8a2e:0370:7334    => 2001:0db8:85a3:0000:0000:8a2e:0370:7334
  类型: IPv6

✗ invalid-ip                                  => Invalid
```

## 🎓 知识点总结

### 1. 接口定义
```typescript
interface User {
  name: string;
  age: number;
  email?: string;  // 可选属性
}
```

### 2. 字面量类型
```typescript
type Version = 4 | 6;  // 只能是 4 或 6
let v: Version = 4;    // ✓
let v2: Version = 5;   // ✗ 错误
```

### 3. 联合类型
```typescript
type Result = Success | Error;
function handle(r: Result) {
  // r 可以是 Success 或 Error
}
```

### 4. 类型守卫
```typescript
function isString(x: any): x is string {
  return typeof x === 'string';
}

if (isString(value)) {
  // TypeScript 知道这里 value 是 string
  value.toUpperCase();
}
```

### 5. 可选属性
```typescript
interface Config {
  required: string;
  optional?: number;  // 可以不提供
}

const c: Config = { required: "value" };  // ✓
```

## 🚀 扩展练习

完成基础练习后，可以尝试：

### 1. IP 地址范围验证
```typescript
function isInRange(ip: string, range: string): boolean {
  // 检查 IP 是否在 CIDR 范围内
  // 例如: isInRange("192.168.1.10", "192.168.1.0/24")
}
```

### 2. IP 地址排序
```typescript
function sortIPs(ips: IPAddress[]): IPAddress[] {
  // 对 IP 地址列表排序
}
```

### 3. 子网计算
```typescript
function calculateSubnet(ip: IPv4Address): {
  network: string;
  broadcast: string;
  firstHost: string;
  lastHost: string;
  totalHosts: number;
} {
  // 根据 CIDR 计算子网信息
}
```

### 4. IP 地址掩码
```typescript
function applyMask(ip: string, mask: string): string {
  // 应用子网掩码
  // 例如: applyMask("192.168.1.100", "255.255.255.0") => "192.168.1.0"
}
```

## 💡 实际应用

### 在 eBPF 项目中的使用

```typescript
// 1. 验证用户输入的 IP 地址
const sourceIP = parseIPAddress(userInput);
if (!sourceIP) {
  showError("Invalid IP address");
  return;
}

// 2. 区分 IPv4 和 IPv6 进行不同处理
if (isIPv4(sourceIP)) {
  // 使用 IPv4 特定的逻辑
  const iptablesRule = generateIPv4Rule(sourceIP);
} else {
  // 使用 IPv6 特定的逻辑
  const ip6tablesRule = generateIPv6Rule(sourceIP);
}

// 3. 格式化显示
console.log(`Source: ${formatIPAddress(sourceIP)}`);

// 4. 存储到配置中
const config = {
  allowedIPs: [sourceIP],
  deniedRanges: [
    parseIPAddress("10.0.0.0/8"),
    parseIPAddress("192.168.0.0/16")
  ]
};
```

## 🔗 相关资源

- [TypeScript 接口文档](https://www.typescriptlang.org/docs/handbook/interfaces.html)
- [TypeScript 类型守卫](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)
- [IP 地址格式规范 - RFC 791 (IPv4)](https://tools.ietf.org/html/rfc791)
- [IP 地址格式规范 - RFC 4291 (IPv6)](https://tools.ietf.org/html/rfc4291)

## ✅ 完成检查清单

- [ ] 实现了 IPv4Address 和 IPv6Address 接口
- [ ] IPv4 验证函数能正确验证各种情况
- [ ] IPv6 验证函数能处理标准和压缩格式
- [ ] 类型守卫正确区分 IPv4 和 IPv6
- [ ] 解析器能处理带/不带 CIDR 的地址
- [ ] CIDR 范围验证正确（IPv4: 0-32, IPv6: 0-128）
- [ ] 格式化函数输出正确
- [ ] 所有测试用例通过
- [ ] 代码没有 TypeScript 错误
- [ ] 理解了所有使用的概念

完成后，继续 [练习2：流量数据过滤器](./02-flow-filter.md)！
