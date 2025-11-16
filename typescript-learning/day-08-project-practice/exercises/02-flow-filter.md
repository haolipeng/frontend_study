# 练习2：流量数据过滤器

## 📚 练习概述

**难度**: ⭐⭐⭐☆☆ (中级)
**预计时间**: 45 分钟
**文件**: `02-flow-filter.ts`

### 学习目标

通过本练习，你将学会：
- ✅ 使用泛型类创建通用过滤器
- ✅ 掌握 `keyof T` 类型操作符
- ✅ 实现链式调用模式（Fluent API）
- ✅ 使用 `Record<K, V>` 映射类型
- ✅ 实现数据聚合和统计功能

## 🎯 任务说明

### 背景

在 eBPF 微隔离项目中，你需要处理大量的网络流量数据。这些数据需要根据不同条件进行过滤、排序和统计。本练习将帮助你创建一个类型安全、灵活且可复用的过滤器系统。

### 功能需求

你需要实现以下功能：

1. **通用过滤条件**: 定义支持多种操作符的过滤条件类型
2. **条件匹配**: 实现单条数据是否满足过滤条件的判断
3. **链式过滤**: 支持链式调用多个过滤条件
4. **数据聚合**: 实现按字段分组统计
5. **排序功能**: 支持按指定字段排序
6. **统计功能**: 计算总数、求和等统计信息

## 📝 详细任务

### TODO 2.1: 定义过滤条件类型

**任务**: 定义 `FilterCondition<T>` 和 `FilterOperator` 类型

**提示**:
```typescript
type FilterOperator =
  | 'equals'        // 等于
  | 'notEquals'     // 不等于
  | 'contains'      // 包含（字符串）
  | 'greaterThan'   // 大于
  | 'lessThan'      // 小于
  | 'greaterOrEqual' // 大于等于
  | 'lessOrEqual'   // 小于等于
  | 'in'            // 在数组中
  | 'notIn';        // 不在数组中

interface FilterCondition<T> {
  field: keyof T;           // 要过滤的字段
  operator: FilterOperator; // 操作符
  value: any;               // 比较值
}
```

**知识点**:
- **`keyof T`**: 获取类型 T 的所有键的联合类型
  ```typescript
  interface User { name: string; age: number; }
  type UserKeys = keyof User;  // "name" | "age"
  ```
- **联合类型**: 使用 `|` 组合多个字面量类型
- **泛型**: `<T>` 使过滤器可用于任何数据类型

---

### TODO 2.2: 实现条件匹配函数

**任务**: 实现 `matchesCondition<T>(item: T, condition: FilterCondition<T>): boolean`

**思路**:
1. 获取要比较的字段值
2. 根据操作符类型执行相应的比较
3. 返回比较结果

**示例实现**:
```typescript
function matchesCondition<T>(
  item: T,
  condition: FilterCondition<T>
): boolean {
  const fieldValue = item[condition.field];
  const compareValue = condition.value;

  switch (condition.operator) {
    case 'equals':
      return fieldValue === compareValue;

    case 'notEquals':
      return fieldValue !== compareValue;

    case 'contains':
      // 字符串包含（需要类型断言）
      return String(fieldValue).includes(String(compareValue));

    case 'greaterThan':
      return (fieldValue as any) > compareValue;

    case 'lessThan':
      return (fieldValue as any) < compareValue;

    case 'greaterOrEqual':
      return (fieldValue as any) >= compareValue;

    case 'lessOrEqual':
      return (fieldValue as any) <= compareValue;

    case 'in':
      // 检查值是否在数组中
      return Array.isArray(compareValue) && compareValue.includes(fieldValue);

    case 'notIn':
      return Array.isArray(compareValue) && !compareValue.includes(fieldValue);

    default:
      return false;
  }
}
```

**测试用例**:
```typescript
const flow = {
  protocol: 'HTTPS',
  bytesTransferred: 2048,
  status: 'allowed'
};

matchesCondition(flow, {
  field: 'protocol',
  operator: 'equals',
  value: 'HTTPS'
});  // ✓ true

matchesCondition(flow, {
  field: 'bytesTransferred',
  operator: 'greaterThan',
  value: 1000
});  // ✓ true
```

**知识点**:
- **索引访问**: `item[condition.field]` 访问对象属性
- **类型断言**: `as any` 用于数值比较（简化处理）
- **Switch 语句**: 根据不同操作符执行不同逻辑

---

### TODO 2.3: 实现 FlowFilter 类

**任务**: 实现链式过滤器类

**思路**:
1. 维护内部条件数组
2. 每个方法添加条件后返回 `this`
3. 实现 `apply()` 方法应用所有条件

**实现框架**:
```typescript
class FlowFilter {
  private conditions: FilterCondition<NetworkFlow>[] = [];

  // 添加自定义条件
  where(condition: FilterCondition<NetworkFlow>): this {
    this.conditions.push(condition);
    return this;  // 返回 this 实现链式调用
  }

  // 按协议过滤
  byProtocol(protocol: Protocol): this {
    return this.where({
      field: 'protocol',
      operator: 'equals',
      value: protocol
    });
  }

  // 按状态过滤
  byStatus(status: FlowStatus): this {
    return this.where({
      field: 'status',
      operator: 'equals',
      value: status
    });
  }

  // 字节数大于
  bytesGreaterThan(bytes: number): this {
    return this.where({
      field: 'bytesTransferred',
      operator: 'greaterThan',
      value: bytes
    });
  }

  // 应用过滤条件
  apply(flows: NetworkFlow[]): NetworkFlow[] {
    return flows.filter(flow =>
      this.conditions.every(condition =>
        matchesCondition(flow, condition)
      )
    );
  }

  // 重置条件
  reset(): this {
    this.conditions = [];
    return this;
  }
}
```

**使用示例**:
```typescript
const filter = new FlowFilter();

const filtered = filter
  .byProtocol('HTTPS')
  .byStatus('allowed')
  .bytesGreaterThan(1000)
  .apply(allFlows);

console.log(`过滤后: ${filtered.length} 条流量`);
```

**知识点**:
- **链式调用**: 方法返回 `this` 允许连续调用
- **数组 filter**: 过滤数组元素
- **数组 every**: 检查所有元素是否满足条件

---

### TODO 2.4: 实现聚合统计功能

**任务**: 实现 `FlowAggregator` 类，提供数据聚合功能

**思路**:
1. 按指定字段分组
2. 对每组进行计数或求和
3. 返回统计结果

**实现**:
```typescript
class FlowAggregator {
  constructor(private flows: NetworkFlow[]) {}

  // 按字段分组计数
  countBy<K extends keyof NetworkFlow>(
    field: K
  ): Record<string, number> {
    const result: Record<string, number> = {};

    for (const flow of this.flows) {
      const key = String(flow[field]);
      result[key] = (result[key] || 0) + 1;
    }

    return result;
  }

  // 按字段分组求和
  sumBy<K extends keyof NetworkFlow>(
    groupField: K,
    sumField: 'bytesTransferred'
  ): Record<string, number> {
    const result: Record<string, number> = {};

    for (const flow of this.flows) {
      const key = String(flow[groupField]);
      const value = flow[sumField];
      result[key] = (result[key] || 0) + value;
    }

    return result;
  }

  // 计算总字节数
  totalBytes(): number {
    return this.flows.reduce(
      (sum, flow) => sum + flow.bytesTransferred,
      0
    );
  }

  // 获取统计摘要
  getStats(): {
    count: number;
    totalBytes: number;
    avgBytes: number;
    byProtocol: Record<Protocol, number>;
    byStatus: Record<FlowStatus, number>;
  } {
    const count = this.flows.length;
    const totalBytes = this.totalBytes();

    return {
      count,
      totalBytes,
      avgBytes: count > 0 ? totalBytes / count : 0,
      byProtocol: this.countBy('protocol') as Record<Protocol, number>,
      byStatus: this.countBy('status') as Record<FlowStatus, number>
    };
  }
}
```

**测试用例**:
```typescript
const aggregator = new FlowAggregator(flows);

console.log('按协议统计:', aggregator.countBy('protocol'));
// { HTTPS: 2, HTTP: 1, TCP: 1 }

console.log('总字节数:', aggregator.totalBytes());
// 3840

const stats = aggregator.getStats();
console.log('平均字节数:', stats.avgBytes);
// 960
```

**知识点**:
- **Record<K, V>**: 创建键值对映射类型
- **泛型约束**: `K extends keyof NetworkFlow` 限制字段范围
- **reduce**: 数组归约，用于求和等计算

---

### TODO 2.5: 实现排序功能

**任务**: 为 `FlowFilter` 添加排序方法

**实现**:
```typescript
type SortOrder = 'asc' | 'desc';

class FlowFilter {
  // ... 之前的代码 ...

  private sortField?: keyof NetworkFlow;
  private sortOrder: SortOrder = 'asc';

  // 设置排序
  sortBy(
    field: keyof NetworkFlow,
    order: SortOrder = 'asc'
  ): this {
    this.sortField = field;
    this.sortOrder = order;
    return this;
  }

  // 应用过滤和排序
  apply(flows: NetworkFlow[]): NetworkFlow[] {
    // 1. 先过滤
    let result = flows.filter(flow =>
      this.conditions.every(condition =>
        matchesCondition(flow, condition)
      )
    );

    // 2. 再排序
    if (this.sortField) {
      result = result.sort((a, b) => {
        const aVal = a[this.sortField!];
        const bVal = b[this.sortField!];

        if (aVal < bVal) return this.sortOrder === 'asc' ? -1 : 1;
        if (aVal > bVal) return this.sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }
}
```

**使用示例**:
```typescript
const sorted = new FlowFilter()
  .byStatus('allowed')
  .sortBy('bytesTransferred', 'desc')
  .apply(flows);

console.log('按字节数降序:', sorted.map(f => f.bytesTransferred));
// [2048, 1024, 512]
```

---

### TODO 2.6: 实现分页功能

**任务**: 添加分页支持

**实现**:
```typescript
interface PaginationOptions {
  page: number;      // 当前页码（从 1 开始）
  pageSize: number;  // 每页大小
}

interface PaginatedResult<T> {
  items: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

class FlowFilter {
  // ... 之前的代码 ...

  // 应用过滤、排序和分页
  applyWithPagination(
    flows: NetworkFlow[],
    options: PaginationOptions
  ): PaginatedResult<NetworkFlow> {
    // 1. 先过滤和排序
    const filtered = this.apply(flows);

    // 2. 计算分页
    const { page, pageSize } = options;
    const total = filtered.length;
    const totalPages = Math.ceil(total / pageSize);

    // 3. 获取当前页数据
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const items = filtered.slice(start, end);

    return {
      items,
      pagination: {
        page,
        pageSize,
        total,
        totalPages
      }
    };
  }
}
```

**使用示例**:
```typescript
const result = new FlowFilter()
  .byStatus('allowed')
  .sortBy('timestamp', 'desc')
  .applyWithPagination(flows, { page: 1, pageSize: 10 });

console.log(`第 ${result.pagination.page} 页，共 ${result.pagination.totalPages} 页`);
console.log(`显示 ${result.items.length} 条，总共 ${result.pagination.total} 条`);
```

---

## 🧪 测试

运行测试：
```bash
npx ts-node 02-flow-filter.ts
```

**预期输出**:
```
===== 练习2：流量数据过滤器 =====

原始流量数据: 4 条

1. 过滤 HTTPS 流量...
   结果: 1 条
   - flow-001: HTTPS, 2048 bytes

2. 过滤允许的 HTTP/HTTPS 流量...
   结果: 2 条

3. 过滤字节数 > 1000 的流量...
   结果: 2 条

4. 数据聚合统计:
   按协议: { HTTPS: 1, HTTP: 1, TCP: 1, DNS: 1 }
   按状态: { allowed: 3, blocked: 1 }
   总字节数: 3840
   平均字节数: 960

5. 排序测试（按字节数降序）:
   - 2048 bytes
   - 1024 bytes
   - 512 bytes
   - 256 bytes

✅ 所有测试通过！
```

## 🎓 知识点总结

### 1. 泛型类型操作符

```typescript
// keyof - 获取对象所有键
type Keys = keyof { name: string; age: number };  // "name" | "age"

// typeof - 获取值的类型
const user = { name: "Alice", age: 30 };
type User = typeof user;  // { name: string; age: number }

// 索引访问类型
type Age = User['age'];  // number
```

### 2. Record 映射类型

```typescript
// Record<K, V> 创建键值对类型
type Roles = 'admin' | 'user' | 'guest';
type Permissions = Record<Roles, string[]>;

const perms: Permissions = {
  admin: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read']
};
```

### 3. 链式调用模式

```typescript
class Builder {
  private config = {};

  option(key: string, value: any): this {
    this.config[key] = value;
    return this;  // 返回 this 实现链式
  }

  build() {
    return this.config;
  }
}

// 使用
const config = new Builder()
  .option('host', 'localhost')
  .option('port', 3000)
  .build();
```

### 4. 数组高阶方法

```typescript
// filter - 过滤
const evens = [1, 2, 3, 4].filter(n => n % 2 === 0);  // [2, 4]

// map - 转换
const doubled = [1, 2, 3].map(n => n * 2);  // [2, 4, 6]

// reduce - 归约
const sum = [1, 2, 3].reduce((acc, n) => acc + n, 0);  // 6

// every - 全部满足
const allPositive = [1, 2, 3].every(n => n > 0);  // true

// some - 至少一个满足
const hasNegative = [1, -2, 3].some(n => n < 0);  // true
```

### 5. 泛型约束

```typescript
// 约束泛型必须有某个属性
interface HasLength {
  length: number;
}

function getLength<T extends HasLength>(item: T): number {
  return item.length;
}

getLength("hello");     // ✓ string 有 length
getLength([1, 2, 3]);   // ✓ array 有 length
getLength(123);         // ✗ number 没有 length
```

## 🚀 扩展练习

完成基础练习后，可以尝试：

### 1. 复杂条件组合

```typescript
type ConditionGroup<T> = {
  operator: 'AND' | 'OR';
  conditions: (FilterCondition<T> | ConditionGroup<T>)[];
};

// 支持: (protocol = 'HTTPS' OR protocol = 'HTTP') AND status = 'allowed'
```

### 2. 自定义聚合函数

```typescript
class FlowAggregator {
  aggregate<R>(
    groupField: keyof NetworkFlow,
    aggregateFn: (group: NetworkFlow[]) => R
  ): Record<string, R> {
    // 实现自定义聚合逻辑
  }
}
```

### 3. 实时过滤器

```typescript
class RealtimeFlowFilter extends FlowFilter {
  private flows: NetworkFlow[] = [];

  addFlow(flow: NetworkFlow): void {
    this.flows.push(flow);
  }

  getFiltered(): NetworkFlow[] {
    return this.apply(this.flows);
  }
}
```

### 4. 过滤器序列化

```typescript
class FlowFilter {
  toJSON(): string {
    // 将过滤条件序列化为 JSON
    return JSON.stringify(this.conditions);
  }

  static fromJSON(json: string): FlowFilter {
    // 从 JSON 恢复过滤器
  }
}
```

## 💡 实际应用

### 在 eBPF 项目中的使用

```typescript
// 1. 创建复杂过滤条件
const securityFilter = new FlowFilter()
  .byStatus('blocked')
  .where({
    field: 'timestamp',
    operator: 'greaterThan',
    value: Date.now() - 3600000  // 最近1小时
  });

const blockedFlows = securityFilter.apply(allFlows);
console.log(`最近1小时被阻止的流量: ${blockedFlows.length} 条`);

// 2. 生成统计报告
const aggregator = new FlowAggregator(allFlows);
const stats = aggregator.getStats();

console.log('安全报告:');
console.log(`总流量: ${stats.count} 条`);
console.log(`总流量: ${stats.totalBytes} bytes`);
console.log('按协议分布:', stats.byProtocol);
console.log('按状态分布:', stats.byStatus);

// 3. 分页显示
const dashboard = new FlowFilter()
  .sortBy('timestamp', 'desc')
  .applyWithPagination(allFlows, {
    page: 1,
    pageSize: 20
  });

renderFlowTable(dashboard.items);
renderPagination(dashboard.pagination);

// 4. 导出数据
function exportToCSV(flows: NetworkFlow[]): string {
  const headers = ['ID', '时间', '协议', '状态', '字节数'];
  const rows = flows.map(f => [
    f.id,
    new Date(f.timestamp).toISOString(),
    f.protocol,
    f.status,
    f.bytesTransferred
  ]);

  return [headers, ...rows]
    .map(row => row.join(','))
    .join('\n');
}

const csv = exportToCSV(
  new FlowFilter()
    .byStatus('blocked')
    .apply(allFlows)
);
```

## 🔗 相关资源

- [TypeScript 泛型文档](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [TypeScript keyof 操作符](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html)
- [Array 方法参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [链式调用模式](https://en.wikipedia.org/wiki/Fluent_interface)

## ✅ 完成检查清单

- [ ] 定义了 FilterCondition 和 FilterOperator 类型
- [ ] 实现了 matchesCondition 函数，支持所有操作符
- [ ] 实现了 FlowFilter 类的链式调用
- [ ] 实现了 FlowAggregator 类的聚合功能
- [ ] 添加了排序功能
- [ ] 添加了分页功能
- [ ] 所有测试用例通过
- [ ] 代码没有 TypeScript 错误
- [ ] 理解了泛型、keyof 和 Record 的用法
- [ ] 掌握了链式调用模式

完成后，继续 [练习3：事件总线系统](./03-event-bus.md)！
