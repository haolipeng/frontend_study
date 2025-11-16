// ===== 练习4：本地存储管理器 =====
// 实现一个类型安全的浏览器存储系统

// 简化的类型定义（实际项目会从其他文件导入）
type Protocol = 'TCP' | 'UDP' | 'ICMP' | 'HTTP' | 'HTTPS' | 'DNS';
type FlowStatus = 'allowed' | 'blocked' | 'monitored';

interface FlowQueryParams {
  page: number;
  pageSize: number;
  protocol?: Protocol;
  status?: FlowStatus;
  startTime?: number;
  endTime?: number;
}

interface FlowStats {
  totalFlows: number;
  totalBytes: number;
  byProtocol: Record<Protocol, number>;
}

interface MicrosegmentPolicy {
  id: string;
  name: string;
  enabled: boolean;
  rules: any[];
}

// TODO 4.1: 定义存储键值映射
interface StorageSchema {
  'user:preferences': {
    theme: 'light' | 'dark';
    language: 'en' | 'zh';
    pageSize: number;
    autoRefresh: boolean;
  };
  'flow:filters': FlowQueryParams;
  'policy:drafts': MicrosegmentPolicy[];
  'cache:stats': {
    data: FlowStats;
    timestamp: number;
  };
  'ui:sidebar': {
    collapsed: boolean;
    width: number;
  };
}

// 模拟 localStorage（在 Node.js 环境中）
class MockStorage {
  private data: Map<string, string> = new Map();

  getItem(key: string): string | null {
    return this.data.get(key) || null;
  }

  setItem(key: string, value: string): void {
    this.data.put(key, value);
  }

  removeItem(key: string): void {
    this.data.delete(key);
  }

  clear(): void {
    this.data.clear();
  }

  get length(): number {
    return this.data.size;
  }

  key(index: number): string | null {
    return Array.from(this.data.keys())[index] || null;
  }
}

// 使用模拟的 localStorage
const localStorage = typeof window !== 'undefined'
  ? window.localStorage
  : new MockStorage();

// TODO 4.2: 实现存储管理器
class StorageManager<TSchema extends Record<string, any>> {
  constructor(private prefix: string = 'app') {}

  // 生成完整的键名
  private getKey<K extends keyof TSchema>(key: K): string {
    return `${this.prefix}:${String(key)}`;
  }

  // 保存数据
  set<K extends keyof TSchema>(key: K, value: TSchema[K]): void {
    try {
      // 提示：序列化并保存到 localStorage
      // 你的代码：

    } catch (error) {
      console.error('Failed to save to storage:', error);
    }
  }

  // 读取数据
  get<K extends keyof TSchema>(key: K): TSchema[K] | null {
    try {
      // 提示：从 localStorage 读取并反序列化
      // 你的代码：

      return null;
    } catch (error) {
      console.error('Failed to read from storage:', error);
      return null;
    }
  }

  // 读取数据（带默认值）
  getOrDefault<K extends keyof TSchema>(
    key: K,
    defaultValue: TSchema[K]
  ): TSchema[K] {
    // 提示：读取数据，如果不存在则返回默认值
    // 你的代码：

    return defaultValue;
  }

  // 删除数据
  remove<K extends keyof TSchema>(key: K): void {
    // 提示：从 localStorage 删除
    // 你的代码：
  }

  // 清空所有数据
  clear(): void {
    // 提示：清空所有带前缀的数据
    // 你的代码：
  }

  // 检查键是否存在
  has<K extends keyof TSchema>(key: K): boolean {
    // 提示：检查键是否存在
    // 你的代码：
    return false;
  }

  // 获取所有键
  keys(): Array<keyof TSchema> {
    // 提示：返回所有键（需要过滤前缀）
    // 你的代码：
    return [];
  }

  // 获取存储大小（字节）
  size(): number {
    // 你的代码：
    return 0;
  }
}

// TODO 4.3: 添加缓存功能
class CachedStorageManager<TSchema extends Record<string, any>>
  extends StorageManager<TSchema> {
  private cache: Map<keyof TSchema, any> = new Map();
  private cacheExpiry: Map<keyof TSchema, number> = new Map();

  // 设置缓存时间（毫秒）
  private defaultTTL = 5 * 60 * 1000; // 5分钟

  setWithCache<K extends keyof TSchema>(
    key: K,
    value: TSchema[K],
    ttl: number = this.defaultTTL
  ): void {
    // 提示：
    // 1. 保存到 localStorage（调用父类方法）
    // 2. 保存到内存缓存
    // 3. 设置过期时间

    // 你的代码：
  }

  getWithCache<K extends keyof TSchema>(key: K): TSchema[K] | null {
    // 提示：
    // 1. 检查缓存是否有效（未过期）
    // 2. 如果有效，返回缓存
    // 3. 否则从 localStorage 读取并更新缓存

    // 你的代码：

    return null;
  }

  // 清除缓存
  clearCache(): void {
    // 提示：清空内存缓存和过期时间
    // 你的代码：
  }

  // 清除过期缓存
  clearExpiredCache(): void {
    // 你的代码：
  }

  // 获取缓存统计
  getCacheStats(): { total: number; expired: number } {
    // 你的代码：
    return { total: 0, expired: 0 };
  }
}

// ===== 测试代码 =====
console.log('\n===== 练习4：本地存储管理器 =====\n');

const storage = new CachedStorageManager<StorageSchema>('ebpf-monitor');

console.log('1. 保存用户偏好设置...');
storage.setWithCache('user:preferences', {
  theme: 'dark',
  language: 'zh',
  pageSize: 20,
  autoRefresh: true
});
console.log('   ✓ 已保存');

console.log('\n2. 读取用户偏好设置...');
const prefs = storage.getWithCache('user:preferences');
console.log('   主题:', prefs?.theme);
console.log('   语言:', prefs?.language);
console.log('   分页大小:', prefs?.pageSize);

console.log('\n3. 保存流量过滤条件...');
storage.set('flow:filters', {
  page: 1,
  pageSize: 20,
  protocol: 'HTTPS',
  status: 'allowed'
});
console.log('   ✓ 已保存');

console.log('\n4. 读取过滤条件（带默认值）...');
const filters = storage.getOrDefault('flow:filters', {
  page: 1,
  pageSize: 10
});
console.log('   页码:', filters.page);
console.log('   大小:', filters.pageSize);
console.log('   协议:', filters.protocol);

console.log('\n5. 保存策略草稿...');
storage.set('policy:drafts', [
  {
    id: 'draft-1',
    name: '测试策略',
    enabled: false,
    rules: []
  }
]);

console.log('\n6. 检查键是否存在...');
console.log('   user:preferences 存在?', storage.has('user:preferences'));
console.log('   不存在的键?', storage.has('nonexistent' as any));

console.log('\n7. 获取所有键...');
console.log('   所有键:', storage.keys());

console.log('\n8. 缓存统计...');
const stats = storage.getCacheStats();
console.log('   缓存项数:', stats.total);
console.log('   过期项数:', stats.expired);

console.log('\n9. 删除特定键...');
storage.remove('policy:drafts');
console.log('   ✓ 已删除 policy:drafts');
console.log('   剩余键:', storage.keys());

// ===== 参考答案 =====
/*
class StorageManager<TSchema extends Record<string, any>> {
  constructor(private prefix: string = 'app') {}

  private getKey<K extends keyof TSchema>(key: K): string {
    return `${this.prefix}:${String(key)}`;
  }

  set<K extends keyof TSchema>(key: K, value: TSchema[K]): void {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(this.getKey(key), serialized);
    } catch (error) {
      console.error('Failed to save to storage:', error);
    }
  }

  get<K extends keyof TSchema>(key: K): TSchema[K] | null {
    try {
      const item = localStorage.getItem(this.getKey(key));
      if (item === null) return null;
      return JSON.parse(item) as TSchema[K];
    } catch (error) {
      console.error('Failed to read from storage:', error);
      return null;
    }
  }

  getOrDefault<K extends keyof TSchema>(
    key: K,
    defaultValue: TSchema[K]
  ): TSchema[K] {
    const value = this.get(key);
    return value !== null ? value : defaultValue;
  }

  remove<K extends keyof TSchema>(key: K): void {
    localStorage.removeItem(this.getKey(key));
  }

  clear(): void {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(`${this.prefix}:`)) {
        keys.push(key);
      }
    }
    keys.forEach(key => localStorage.removeItem(key));
  }

  has<K extends keyof TSchema>(key: K): boolean {
    return localStorage.getItem(this.getKey(key)) !== null;
  }

  keys(): Array<keyof TSchema> {
    const result: Array<keyof TSchema> = [];
    const prefix = `${this.prefix}:`;

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(prefix)) {
        result.push(key.substring(prefix.length) as keyof TSchema);
      }
    }
    return result;
  }

  size(): number {
    let total = 0;
    this.keys().forEach(key => {
      const item = localStorage.getItem(this.getKey(key));
      if (item) {
        total += item.length;
      }
    });
    return total;
  }
}

class CachedStorageManager<TSchema extends Record<string, any>>
  extends StorageManager<TSchema> {
  private cache: Map<keyof TSchema, any> = new Map();
  private cacheExpiry: Map<keyof TSchema, number> = new Map();
  private defaultTTL = 5 * 60 * 1000;

  setWithCache<K extends keyof TSchema>(
    key: K,
    value: TSchema[K],
    ttl: number = this.defaultTTL
  ): void {
    super.set(key, value);
    this.cache.set(key, value);
    this.cacheExpiry.set(key, Date.now() + ttl);
  }

  getWithCache<K extends keyof TSchema>(key: K): TSchema[K] | null {
    const expiry = this.cacheExpiry.get(key);
    if (expiry && Date.now() < expiry && this.cache.has(key)) {
      return this.cache.get(key);
    }

    const value = super.get(key);
    if (value !== null) {
      this.cache.set(key, value);
      this.cacheExpiry.set(key, Date.now() + this.defaultTTL);
    }
    return value;
  }

  clearCache(): void {
    this.cache.clear();
    this.cacheExpiry.clear();
  }

  clearExpiredCache(): void {
    const now = Date.now();
    for (const [key, expiry] of this.cacheExpiry.entries()) {
      if (now >= expiry) {
        this.cache.delete(key);
        this.cacheExpiry.delete(key);
      }
    }
  }

  getCacheStats(): { total: number; expired: number } {
    const now = Date.now();
    let expired = 0;

    for (const expiry of this.cacheExpiry.values()) {
      if (now >= expiry) {
        expired++;
      }
    }

    return {
      total: this.cache.size,
      expired
    };
  }
}
*/
