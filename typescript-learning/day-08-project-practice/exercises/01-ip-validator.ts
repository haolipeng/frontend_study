// ===== 练习1：IP 地址验证器 =====
// 实现一个类型安全的 IP 地址验证和转换工具

// TODO 1.1: 定义 IP 地址类型
interface IPv4Address {
  address: string;
  version: 4;
  cidr?: number;  // 可选的 CIDR 前缀长度 (0-32)
}

interface IPv6Address {
  address: string;
  version: 6;
  cidr?: number;  // 可选的 CIDR 前缀长度 (0-128)
}

type IPAddress = IPv4Address | IPv6Address;

// TODO 1.2: 实现 IPv4 验证函数
function isValidIPv4(ip: string): boolean {
  // 提示：使用正则表达式验证格式
  // 检查每个部分是否在 0-255 范围内

  // 你的代码：
  return false;
}

// TODO 1.3: 实现 IPv6 验证函数
function isValidIPv6(ip: string): boolean {
  // 提示：验证 IPv6 格式
  // 标准格式：8组，每组4个十六进制数字

  // 你的代码：
  return false;
}

// TODO 1.4: 实现类型守卫
function isIPv4(ip: IPAddress): ip is IPv4Address {
  // 提示：检查 version 属性

  // 你的代码：
  return false;
}

// TODO 1.5: 实现 IP 地址解析器
function parseIPAddress(ipString: string): IPAddress | null {
  // 提示：
  // 1. 分离 IP 地址和 CIDR（如果有）
  // 2. 尝试解析为 IPv4 或 IPv6
  // 3. 返回对应的类型或 null

  // 你的代码：
  return null;
}

// TODO 1.6: 实现 IP 地址格式化
function formatIPAddress(ip: IPAddress): string {
  // 提示：根据类型格式化 IP 地址
  // 如果有 CIDR，添加 /前缀长度

  // 你的代码：
  return '';
}

// ===== 测试代码 =====
console.log('\n===== 练习1：IP 地址验证器 =====\n');

const testIPs = [
  "192.168.1.1",
  "10.0.0.1/24",
  "256.1.1.1",  // 无效
  "2001:0db8:85a3:0000:0000:8a2e:0370:7334",
  "2001:db8::1/64",
  "invalid-ip"
];

console.log('测试 IP 地址解析：\n');
testIPs.forEach(ip => {
  const parsed = parseIPAddress(ip);
  if (parsed) {
    console.log(`✓ ${ip.padEnd(45)} => ${formatIPAddress(parsed)}`);
    console.log(`  类型: IPv${parsed.version}`);
  } else {
    console.log(`✗ ${ip.padEnd(45)} => Invalid`);
  }
  console.log('');
});

// ===== 参考答案 =====
// 取消下面的注释查看答案

/*
function isValidIPv4(ip: string): boolean {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;

  if (!ipv4Regex.test(ip)) {
    return false;
  }

  return ip.split('.').every(part => {
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255;
  });
}

function isValidIPv6(ip: string): boolean {
  // 简化的 IPv6 验证
  const ipv6Regex = /^([0-9a-fA-F]{0,4}:){7}[0-9a-fA-F]{0,4}$/;
  const ipv6CompressedRegex = /^([0-9a-fA-F]{0,4}:){0,7}::([0-9a-fA-F]{0,4}:){0,7}[0-9a-fA-F]{0,4}$/;

  return ipv6Regex.test(ip) || ipv6CompressedRegex.test(ip);
}

function isIPv4(ip: IPAddress): ip is IPv4Address {
  return ip.version === 4;
}

function parseIPAddress(ipString: string): IPAddress | null {
  // 分离 IP 和 CIDR
  const parts = ipString.split('/');
  const ipPart = parts[0];
  const cidr = parts[1] ? parseInt(parts[1], 10) : undefined;

  // 尝试解析为 IPv4
  if (isValidIPv4(ipPart)) {
    if (cidr !== undefined && (cidr < 0 || cidr > 32)) {
      return null;
    }
    return {
      address: ipPart,
      version: 4,
      cidr
    };
  }

  // 尝试解析为 IPv6
  if (isValidIPv6(ipPart)) {
    if (cidr !== undefined && (cidr < 0 || cidr > 128)) {
      return null;
    }
    return {
      address: ipPart,
      version: 6,
      cidr
    };
  }

  return null;
}

function formatIPAddress(ip: IPAddress): string {
  let result = ip.address;

  if (ip.cidr !== undefined) {
    result += `/${ip.cidr}`;
  }

  return result;
}
*/
