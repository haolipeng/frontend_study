# 练习4：本地存储管理器

## 📚 练习概述

**难度**: ⭐⭐⭐☆☆ (中级)
**预计时间**: 45 分钟
**文件**: `04-storage-manager.ts`

### 学习目标

通过本练习，你将学会：
- ✅ 使用 Schema 接口映射键名到类型
- ✅ 掌握 `keyof` 和索引访问类型 `T[K]`
- ✅ 实现类型安全的 get/set 方法
- ✅ 使用类继承扩展功能
- ✅ 实现缓存和过期机制

## 🎯 任务说明

### 背景

在 eBPF 微隔离项目中，你需要在浏览器中持久化用户偏好设置、过滤条件、策略草稿等数据。直接使用 `localStorage` API 存在两个问题：

1. **类型不安全**: `localStorage` 只能存储字符串，需要手动序列化/反序列化
2. **无类型提示**: 无法自动补全键名，容易拼写错误

本练习将帮助你创建一个类型安全、支持缓存的存储管理器。

### 功能需求

你需要实现以下功能：

1. **类型安全存储**: 通过 Schema 定义键名和对应的值类型
2. **自动序列化**: 自动处理 JSON 序列化/反序列化
3. **默认值支持**: 读取不存在的键时返回默认值
4. **键名管理**: 列出所有键、检查键是否存在
5. **内存缓存**: 减少 localStorage 读取次数
6. **缓存过期**: 支持 TTL（Time To Live）

## 📝 详细任务

### TODO 4.1: 定义存储 Schema

**任务**: 定义 `StorageSchema` 接口，映射键名到数据类型

**提示**:
```typescript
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
```

**知识点**:
- **接口索引**: 使用字符串键映射到特定类型
- **命名约定**: 使用 `:` 分隔命名空间，如 `user:preferences`
- **类型复用**: 引用已定义的接口（FlowQueryParams, FlowStats 等）

**优势**:
```typescript
// ✓ 有了 Schema，TypeScript 能提供自动补全和类型检查
storage.set('user:preferences', { theme: 'dark', ... });  // ✓ 正确
storage.set('user:preference', { ... });  // ✗ 键名拼写错误
storage.set('user:preferences', { theme: 'blue', ... });  // ✗ 值类型错误
```

---

### TODO 4.2: 实现 StorageManager 类

**任务**: 实现基础的存储管理器

**思路**:
1. 使用泛型参数 `<TSchema>` 约束键名和值类型
2. 添加前缀避免键名冲突
3. 实现序列化和反序列化

**实现**:

#### 构造函数和私有方法

```typescript
class StorageManager<TSchema extends Record<string, any>> {
  constructor(private prefix: string = 'app') {}

  // 生成完整的键名
  private getKey<K extends keyof TSchema>(key: K): string {
    return `${this.prefix}:${String(key)}`;
  }
}
```

**解释**:
- `TSchema extends Record<string, any>`: 约束 TSchema 必须是对象类型
- `prefix`: 前缀，避免与其他应用的键冲突
- `getKey()`: 将 `'user:preferences'` 转换为 `'app:user:preferences'`

#### set 方法

```typescript
set<K extends keyof TSchema>(key: K, value: TSchema[K]): void {
  try {
    // 1. 序列化为 JSON
    const serialized = JSON.stringify(value);

    // 2. 保存到 localStorage
    localStorage.setItem(this.getKey(key), serialized);
  } catch (error) {
    console.error('Failed to save to storage:', error);
  }
}
```

**解释**:
- `K extends keyof TSchema`: 限制 key 只能是 Schema 中定义的键
- `TSchema[K]`: 索引访问类型，获取 key 对应的值类型
- `JSON.stringify()`: 将对象序列化为字符串
- `try-catch`: 捕获序列化或存储错误（如 QuotaExceededError）

#### get 方法

```typescript
get<K extends keyof TSchema>(key: K): TSchema[K] | null {
  try {
    // 1. 从 localStorage 读取
    const item = localStorage.getItem(this.getKey(key));

    // 2. 如果不存在，返回 null
    if (item === null) {
      return null;
    }

    // 3. 反序列化
    return JSON.parse(item) as TSchema[K];
  } catch (error) {
    console.error('Failed to read from storage:', error);
    return null;
  }
}
```

**解释**:
- `getItem()` 返回 `string | null`
- `JSON.parse()`: 将字符串反序列化为对象
- `as TSchema[K]`: 类型断言，告诉 TypeScript 返回的类型

#### getOrDefault 方法

```typescript
getOrDefault<K extends keyof TSchema>(
  key: K,
  defaultValue: TSchema[K]
): TSchema[K] {
  const value = this.get(key);
  return value !== null ? value : defaultValue;
}
```

**使用示例**:
```typescript
const prefs = storage.getOrDefault('user:preferences', {
  theme: 'light',
  language: 'en',
  pageSize: 10,
  autoRefresh: false
});
// 如果 localStorage 中没有，返回默认值
```

#### remove 方法

```typescript
remove<K extends keyof TSchema>(key: K): void {
  localStorage.removeItem(this.getKey(key));
}
```

#### has 方法

```typescript
has<K extends keyof TSchema>(key: K): boolean {
  return localStorage.getItem(this.getKey(key)) !== null;
}
```

---

### TODO 4.3: 实现 clear 和 keys 方法

**任务**: 实现清空和列出键的功能

#### clear 方法

```typescript
clear(): void {
  const keysToRemove: string[] = [];
  const prefix = `${this.prefix}:`;

  // 1. 遍历所有 localStorage 键
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    // 2. 只删除匹配前缀的键
    if (key && key.startsWith(prefix)) {
      keysToRemove.push(key);
    }
  }

  // 3. 删除所有匹配的键
  keysToRemove.forEach(key => localStorage.removeItem(key));
}
```

**解释**:
- 不能在遍历时删除，需要先收集后删除
- `startsWith()` 检查前缀，避免误删其他应用的数据

#### keys 方法

```typescript
keys(): Array<keyof TSchema> {
  const result: Array<keyof TSchema> = [];
  const prefix = `${this.prefix}:`;

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    if (key && key.startsWith(prefix)) {
      // 去掉前缀
      const schemaKey = key.substring(prefix.length);
      result.push(schemaKey as keyof TSchema);
    }
  }

  return result;
}
```

**使用示例**:
```typescript
const allKeys = storage.keys();
console.log('所有键:', allKeys);
// ['user:preferences', 'flow:filters', 'policy:drafts']
```

#### size 方法

```typescript
size(): number {
  let totalBytes = 0;

  this.keys().forEach(key => {
    const item = localStorage.getItem(this.getKey(key));
    if (item) {
      totalBytes += item.length;
    }
  });

  return totalBytes;
}
```

---

### TODO 4.4: 实现缓存功能

**任务**: 继承 `StorageManager`，添加内存缓存

**思路**:
1. 使用 `Map` 存储缓存数据
2. 使用另一个 `Map` 存储过期时间
3. 读取时先检查缓存，未命中则从 localStorage 读取

**实现**:

```typescript
class CachedStorageManager<TSchema extends Record<string, any>>
  extends StorageManager<TSchema> {

  // 缓存数据
  private cache: Map<keyof TSchema, any> = new Map();

  // 缓存过期时间（时间戳）
  private cacheExpiry: Map<keyof TSchema, number> = new Map();

  // 默认 TTL: 5分钟
  private defaultTTL = 5 * 60 * 1000;

  // 带缓存的保存
  setWithCache<K extends keyof TSchema>(
    key: K,
    value: TSchema[K],
    ttl: number = this.defaultTTL
  ): void {
    // 1. 保存到 localStorage（调用父类方法）
    super.set(key, value);

    // 2. 保存到内存缓存
    this.cache.set(key, value);

    // 3. 设置过期时间（当前时间 + TTL）
    this.cacheExpiry.set(key, Date.now() + ttl);
  }

  // 带缓存的读取
  getWithCache<K extends keyof TSchema>(key: K): TSchema[K] | null {
    // 1. 检查缓存是否存在且未过期
    const expiry = this.cacheExpiry.get(key);
    const now = Date.now();

    if (expiry && now < expiry && this.cache.has(key)) {
      // 缓存命中
      return this.cache.get(key);
    }

    // 2. 缓存未命中，从 localStorage 读取
    const value = super.get(key);

    // 3. 如果读取成功，更新缓存
    if (value !== null) {
      this.cache.set(key, value);
      this.cacheExpiry.set(key, now + this.defaultTTL);
    }

    return value;
  }
}
```

**知识点**:
- **类继承**: `extends` 继承父类功能
- **super**: 调用父类方法
- **TTL**: Time To Live，缓存存活时间

---

### TODO 4.5: 实现缓存管理

**任务**: 添加缓存清理和统计功能

#### 清除所有缓存

```typescript
clearCache(): void {
  this.cache.clear();
  this.cacheExpiry.clear();
}
```

#### 清除过期缓存

```typescript
clearExpiredCache(): void {
  const now = Date.now();

  for (const [key, expiry] of this.cacheExpiry.entries()) {
    if (now >= expiry) {
      // 已过期，删除
      this.cache.delete(key);
      this.cacheExpiry.delete(key);
    }
  }
}
```

#### 获取缓存统计

```typescript
getCacheStats(): { total: number; expired: number } {
  const now = Date.now();
  let expiredCount = 0;

  for (const expiry of this.cacheExpiry.values()) {
    if (now >= expiry) {
      expiredCount++;
    }
  }

  return {
    total: this.cache.size,
    expired: expiredCount
  };
}
```

**使用示例**:
```typescript
const stats = storage.getCacheStats();
console.log(`缓存: ${stats.total} 项, ${stats.expired} 项已过期`);

// 定期清理过期缓存
setInterval(() => {
  storage.clearExpiredCache();
}, 60 * 1000);  // 每分钟清理一次
```

---

## 🧪 测试

运行测试：
```bash
npx ts-node 04-storage-manager.ts
```

**预期输出**:
```
===== 练习4：本地存储管理器 =====

1. 保存用户偏好设置...
   ✓ 已保存

2. 读取用户偏好设置...
   主题: dark
   语言: zh
   分页大小: 20

3. 保存流量过滤条件...
   ✓ 已保存

4. 读取过滤条件（带默认值）...
   页码: 1
   大小: 20
   协议: HTTPS

5. 保存策略草稿...

6. 检查键是否存在...
   user:preferences 存在? true
   不存在的键? false

7. 获取所有键...
   所有键: [ 'user:preferences', 'flow:filters', 'policy:drafts' ]

8. 缓存统计...
   缓存项数: 1
   过期项数: 0

9. 删除特定键...
   ✓ 已删除 policy:drafts
   剩余键: [ 'user:preferences', 'flow:filters' ]
```

## 🎓 知识点总结

### 1. 索引访问类型

```typescript
interface User {
  name: string;
  age: number;
}

type NameType = User['name'];  // string
type AgeType = User['age'];    // number

// 泛型索引访问
function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { name: 'Alice', age: 30 };
const name = getValue(user, 'name');  // 类型: string
const age = getValue(user, 'age');    // 类型: number
```

### 2. 类继承

```typescript
class Animal {
  constructor(public name: string) {}

  makeSound(): void {
    console.log('Some sound');
  }
}

class Dog extends Animal {
  // 调用父类构造函数
  constructor(name: string, public breed: string) {
    super(name);
  }

  // 重写父类方法
  makeSound(): void {
    console.log('Woof!');
  }

  // 调用父类方法
  callParent(): void {
    super.makeSound();  // 'Some sound'
  }
}
```

### 3. Map 数据结构

```typescript
// 创建 Map
const map = new Map<string, number>();

// 设置值
map.set('a', 1);
map.set('b', 2);

// 获取值
map.get('a');  // 1

// 检查键
map.has('a');  // true

// 删除键
map.delete('a');

// 获取大小
map.size;  // 1

// 遍历
for (const [key, value] of map.entries()) {
  console.log(key, value);
}

// 清空
map.clear();
```

### 4. LocalStorage API

```typescript
// 保存
localStorage.setItem('key', 'value');

// 读取
const value = localStorage.getItem('key');  // string | null

// 删除
localStorage.removeItem('key');

// 清空
localStorage.clear();

// 键数量
localStorage.length;

// 获取第 i 个键
localStorage.key(0);  // string | null
```

### 5. JSON 序列化

```typescript
// 序列化
const obj = { name: 'Alice', age: 30 };
const json = JSON.stringify(obj);  // '{"name":"Alice","age":30}'

// 反序列化
const parsed = JSON.parse(json);  // { name: 'Alice', age: 30 }

// 错误处理
try {
  const data = JSON.parse('invalid json');
} catch (error) {
  console.error('Invalid JSON');
}
```

## 🚀 扩展练习

完成基础练习后，可以尝试：

### 1. 数据版本控制

```typescript
interface VersionedData<T> {
  version: number;
  data: T;
}

class VersionedStorageManager<TSchema extends Record<string, any>>
  extends StorageManager<TSchema> {

  setWithVersion<K extends keyof TSchema>(
    key: K,
    value: TSchema[K],
    version: number
  ): void {
    const versionedData: VersionedData<TSchema[K]> = {
      version,
      data: value
    };
    super.set(key, versionedData as any);
  }

  getWithVersion<K extends keyof TSchema>(
    key: K
  ): VersionedData<TSchema[K]> | null {
    const data = super.get(key) as any;
    if (!data || !data.version) return null;
    return data;
  }
}
```

### 2. 数据压缩

```typescript
class CompressedStorageManager<TSchema extends Record<string, any>>
  extends StorageManager<TSchema> {

  set<K extends keyof TSchema>(key: K, value: TSchema[K]): void {
    const json = JSON.stringify(value);
    const compressed = this.compress(json);
    localStorage.setItem(this.getKey(key), compressed);
  }

  private compress(data: string): string {
    // 实现压缩算法（如 LZ-string）
    return data;
  }

  private decompress(data: string): string {
    // 实现解压缩
    return data;
  }
}
```

### 3. 数据同步

```typescript
class SyncedStorageManager<TSchema extends Record<string, any>>
  extends CachedStorageManager<TSchema> {

  private syncUrl: string;

  async syncToServer(): Promise<void> {
    const data: Record<string, any> = {};

    for (const key of this.keys()) {
      data[String(key)] = this.get(key);
    }

    await fetch(this.syncUrl, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async syncFromServer(): Promise<void> {
    const response = await fetch(this.syncUrl);
    const data = await response.json();

    for (const [key, value] of Object.entries(data)) {
      this.set(key as keyof TSchema, value);
    }
  }
}
```

### 4. 数据加密

```typescript
class EncryptedStorageManager<TSchema extends Record<string, any>>
  extends StorageManager<TSchema> {

  constructor(prefix: string, private encryptionKey: string) {
    super(prefix);
  }

  set<K extends keyof TSchema>(key: K, value: TSchema[K]): void {
    const json = JSON.stringify(value);
    const encrypted = this.encrypt(json, this.encryptionKey);
    localStorage.setItem(this.getKey(key), encrypted);
  }

  get<K extends keyof TSchema>(key: K): TSchema[K] | null {
    const encrypted = localStorage.getItem(this.getKey(key));
    if (!encrypted) return null;

    try {
      const decrypted = this.decrypt(encrypted, this.encryptionKey);
      return JSON.parse(decrypted);
    } catch {
      return null;
    }
  }

  private encrypt(data: string, key: string): string {
    // 实现加密（如 AES）
    return data;
  }

  private decrypt(data: string, key: string): string {
    // 实现解密
    return data;
  }
}
```

## 💡 实际应用

### 在 eBPF 项目中的使用

```typescript
// 1. 定义应用 Schema
interface AppStorageSchema {
  'user:preferences': UserPreferences;
  'flow:filters': FlowQueryParams;
  'policy:drafts': MicrosegmentPolicy[];
  'ui:layout': LayoutConfig;
  'cache:dashboard': DashboardData;
}

// 2. 创建全局存储实例
const storage = new CachedStorageManager<AppStorageSchema>('ebpf-monitor');

// 3. 用户偏好设置模块
class PreferencesManager {
  savePreferences(prefs: UserPreferences): void {
    storage.setWithCache('user:preferences', prefs);
  }

  loadPreferences(): UserPreferences {
    return storage.getOrDefault('user:preferences', {
      theme: 'light',
      language: 'en',
      pageSize: 20,
      autoRefresh: true
    });
  }

  applyPreferences(): void {
    const prefs = this.loadPreferences();
    document.body.classList.toggle('dark-theme', prefs.theme === 'dark');
    // 应用其他设置...
  }
}

// 4. 过滤条件持久化
class FlowFilterManager {
  saveFilters(filters: FlowQueryParams): void {
    storage.set('flow:filters', filters);
  }

  loadFilters(): FlowQueryParams {
    return storage.getOrDefault('flow:filters', {
      page: 1,
      pageSize: 20
    });
  }

  // 页面加载时恢复过滤条件
  restoreFilters(): void {
    const filters = this.loadFilters();
    this.applyFilters(filters);
  }
}

// 5. 策略草稿自动保存
class PolicyEditor {
  private autoSaveTimer?: number;

  startAutoSave(policy: MicrosegmentPolicy): void {
    this.autoSaveTimer = window.setInterval(() => {
      const drafts = storage.get('policy:drafts') || [];
      const index = drafts.findIndex(p => p.id === policy.id);

      if (index >= 0) {
        drafts[index] = policy;
      } else {
        drafts.push(policy);
      }

      storage.set('policy:drafts', drafts);
      console.log('策略草稿已自动保存');
    }, 30000);  // 每30秒保存一次
  }

  stopAutoSave(): void {
    if (this.autoSaveTimer) {
      clearInterval(this.autoSaveTimer);
    }
  }
}

// 6. 仪表板数据缓存
class Dashboard {
  async loadData(): Promise<DashboardData> {
    // 先尝试从缓存读取
    const cached = storage.getWithCache('cache:dashboard');

    if (cached && Date.now() - cached.timestamp < 60000) {
      // 缓存未过期（1分钟内）
      return cached.data;
    }

    // 从服务器获取最新数据
    const data = await this.fetchFromServer();

    // 更新缓存（TTL: 1分钟）
    storage.setWithCache('cache:dashboard', {
      data,
      timestamp: Date.now()
    }, 60000);

    return data;
  }
}

// 7. 应用初始化
function initApp() {
  // 加载用户偏好
  const prefsManager = new PreferencesManager();
  prefsManager.applyPreferences();

  // 恢复过滤条件
  const filterManager = new FlowFilterManager();
  filterManager.restoreFilters();

  // 恢复未保存的草稿
  const drafts = storage.get('policy:drafts');
  if (drafts && drafts.length > 0) {
    showDraftRecoveryDialog(drafts);
  }

  // 定期清理过期缓存
  setInterval(() => {
    storage.clearExpiredCache();
    console.log('已清理过期缓存');
  }, 5 * 60 * 1000);  // 每5分钟
}
```

## 🔗 相关资源

- [TypeScript 索引类型](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [TypeScript 类继承](https://www.typescriptlang.org/docs/handbook/2/classes.html#extends)
- [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Map 文档](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)

## ✅ 完成检查清单

- [ ] 定义了 StorageSchema 接口
- [ ] 实现了 set() 方法，支持自动序列化
- [ ] 实现了 get() 方法，支持自动反序列化
- [ ] 实现了 getOrDefault() 方法
- [ ] 实现了 remove(), has(), keys(), clear() 方法
- [ ] 实现了 CachedStorageManager 类
- [ ] 实现了缓存过期机制（TTL）
- [ ] 实现了缓存统计和清理功能
- [ ] 所有测试用例通过
- [ ] 理解了索引访问类型和类继承

完成后，继续 [练习5：API 客户端](./05-api-client.md)！
