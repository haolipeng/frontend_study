# 练习3：事件总线系统

## 📚 练习概述

**难度**: ⭐⭐⭐☆☆ (中级)
**预计时间**: 45 分钟
**文件**: `03-event-bus.ts`

### 学习目标

通过本练习,你将学会：
- ✅ 定义类型安全的事件映射
- ✅ 使用 `keyof` 约束事件名称
- ✅ 实现发布/订阅模式
- ✅ 使用 `Map` 和 `Set` 数据结构
- ✅ 实现一次性订阅和监听器管理

## 🎯 任务说明

### 背景

在 eBPF 微隔离项目中，不同模块之间需要通信：流量监控模块检测到新流量时通知 UI 模块更新，安全策略变更时通知过滤器重新配置等。事件总线（Event Bus）是实现模块解耦的经典模式。本练习将帮助你创建一个类型安全的事件系统。

### 功能需求

你需要实现以下功能：

1. **事件定义**: 定义类型安全的事件名称和数据结构
2. **订阅事件**: 注册事件监听器
3. **发布事件**: 触发事件并传递数据
4. **取消订阅**: 移除事件监听器
5. **一次性订阅**: 只触发一次的监听器
6. **监听器管理**: 查询、清理监听器

## 📝 详细任务

### TODO 3.1: 定义事件类型映射

**任务**: 定义 `EventMap` 接口，映射事件名称到数据类型

**提示**:
```typescript
// 事件映射接口
interface FlowEventMap {
  'flow:created': {
    flow: NetworkFlow;
  };

  'flow:updated': {
    flow: NetworkFlow;
    changes: Partial<NetworkFlow>;
  };

  'flow:deleted': {
    id: string;
  };

  'policy:applied': {
    policyId: string;
    affectedFlows: string[];
  };

  'error:occurred': {
    code: string;
    message: string;
    details?: any;
  };
}
```

**知识点**:
- **接口索引签名**: 将字符串键映射到值类型
  ```typescript
  interface EventMap {
    [eventName: string]: any;  // 任意事件名对应任意数据
  }
  ```
- **精确类型**: 显式定义每个事件的数据结构
- **Partial**: `Partial<T>` 使所有属性变为可选

---

### TODO 3.2: 定义监听器类型

**任务**: 定义事件监听器的函数类型

**实现**:
```typescript
// 监听器函数类型
type EventListener<TData = any> = (data: TData) => void;

// 或支持异步监听器
type EventListener<TData = any> = (data: TData) => void | Promise<void>;

// 内部监听器包装（用于管理）
interface ListenerWrapper<TData> {
  listener: EventListener<TData>;
  once: boolean;  // 是否只触发一次
  id?: string;    // 监听器 ID（可选）
}
```

**知识点**:
- **函数类型**: `(arg: T) => R` 定义函数签名
- **void 返回**: 表示函数不返回有意义的值
- **泛型函数**: `EventListener<TData>` 使监听器类型安全

---

### TODO 3.3: 实现 EventBus 类

**任务**: 实现类型安全的事件总线

**思路**:
1. 使用 `Map` 存储事件名到监听器集合的映射
2. 使用 `Set` 存储每个事件的监听器（避免重复）
3. 实现 `on()`, `off()`, `emit()` 方法

**实现框架**:
```typescript
class EventBus<TEventMap extends Record<string, any>> {
  // 存储结构: Map<事件名, Set<监听器>>
  private listeners: Map<
    keyof TEventMap,
    Set<ListenerWrapper<any>>
  > = new Map();

  // 订阅事件
  on<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): () => void {
    // 1. 获取或创建监听器集合
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }

    const listenersSet = this.listeners.get(event)!;

    // 2. 添加监听器
    const wrapper: ListenerWrapper<TEventMap[K]> = {
      listener,
      once: false
    };
    listenersSet.add(wrapper);

    // 3. 返回取消订阅函数
    return () => {
      listenersSet.delete(wrapper);
    };
  }

  // 发布事件
  emit<K extends keyof TEventMap>(
    event: K,
    data: TEventMap[K]
  ): void {
    const listenersSet = this.listeners.get(event);
    if (!listenersSet) return;

    // 遍历监听器并调用
    for (const wrapper of listenersSet) {
      wrapper.listener(data);

      // 如果是一次性监听器，执行后删除
      if (wrapper.once) {
        listenersSet.delete(wrapper);
      }
    }
  }

  // 取消订阅
  off<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): void {
    const listenersSet = this.listeners.get(event);
    if (!listenersSet) return;

    // 查找并删除监听器
    for (const wrapper of listenersSet) {
      if (wrapper.listener === listener) {
        listenersSet.delete(wrapper);
      }
    }
  }
}
```

**使用示例**:
```typescript
const eventBus = new EventBus<FlowEventMap>();

// 订阅事件
eventBus.on('flow:created', ({ flow }) => {
  console.log(`新流量: ${flow.id}`);
});

// 发布事件
eventBus.emit('flow:created', {
  flow: {
    id: 'flow-001',
    protocol: 'HTTPS',
    // ...
  }
});
```

**知识点**:
- **泛型约束**: `K extends keyof TEventMap` 确保事件名有效
- **索引访问**: `TEventMap[K]` 获取事件对应的数据类型
- **Map 和 Set**: 高效的键值对和集合数据结构
- **返回取消函数**: 闭包捕获 wrapper 引用

---

### TODO 3.4: 实现一次性订阅

**任务**: 实现 `once()` 方法，监听器只触发一次

**实现**:
```typescript
class EventBus<TEventMap extends Record<string, any>> {
  // ... 之前的代码 ...

  // 一次性订阅
  once<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }

    const listenersSet = this.listeners.get(event)!;

    const wrapper: ListenerWrapper<TEventMap[K]> = {
      listener,
      once: true  // 标记为一次性
    };
    listenersSet.add(wrapper);

    return () => {
      listenersSet.delete(wrapper);
    };
  }
}
```

**使用示例**:
```typescript
// 只触发一次
eventBus.once('policy:applied', ({ policyId }) => {
  console.log(`策略 ${policyId} 已应用（仅提示一次）`);
});

eventBus.emit('policy:applied', { policyId: 'policy-001', affectedFlows: [] });
// 输出: 策略 policy-001 已应用（仅提示一次）

eventBus.emit('policy:applied', { policyId: 'policy-002', affectedFlows: [] });
// 不再输出（监听器已被移除）
```

**知识点**:
- **标志位**: 使用 `once: boolean` 标记监听器类型
- **Set 操作**: `add()` 和 `delete()` 管理集合元素

---

### TODO 3.5: 实现监听器管理

**任务**: 添加监听器查询和清理功能

**实现**:
```typescript
class EventBus<TEventMap extends Record<string, any>> {
  // ... 之前的代码 ...

  // 获取事件的监听器数量
  listenerCount<K extends keyof TEventMap>(event: K): number {
    const listenersSet = this.listeners.get(event);
    return listenersSet ? listenersSet.size : 0;
  }

  // 移除某个事件的所有监听器
  removeAllListeners<K extends keyof TEventMap>(event?: K): void {
    if (event) {
      // 移除指定事件的监听器
      this.listeners.delete(event);
    } else {
      // 移除所有监听器
      this.listeners.clear();
    }
  }

  // 获取所有事件名称
  eventNames(): (keyof TEventMap)[] {
    return Array.from(this.listeners.keys());
  }

  // 检查是否有监听器
  hasListeners<K extends keyof TEventMap>(event: K): boolean {
    return this.listenerCount(event) > 0;
  }
}
```

**使用示例**:
```typescript
console.log('flow:created 监听器数:', eventBus.listenerCount('flow:created'));
// 输出: 2

console.log('所有事件:', eventBus.eventNames());
// 输出: ['flow:created', 'flow:updated', 'policy:applied']

eventBus.removeAllListeners('flow:created');
console.log('清理后监听器数:', eventBus.listenerCount('flow:created'));
// 输出: 0
```

**知识点**:
- **可选参数**: `event?: K` 参数可以不传
- **Map 方法**: `keys()`, `delete()`, `clear()`
- **Array.from**: 将迭代器转换为数组

---

### TODO 3.6: 添加错误处理

**任务**: 为监听器执行添加错误处理

**实现**:
```typescript
class EventBus<TEventMap extends Record<string, any>> {
  // 错误处理器
  private errorHandler?: (error: Error, event: keyof TEventMap) => void;

  // 设置错误处理器
  setErrorHandler(
    handler: (error: Error, event: keyof TEventMap) => void
  ): void {
    this.errorHandler = handler;
  }

  // 改进的 emit 方法
  emit<K extends keyof TEventMap>(
    event: K,
    data: TEventMap[K]
  ): void {
    const listenersSet = this.listeners.get(event);
    if (!listenersSet) return;

    const toRemove: ListenerWrapper<any>[] = [];

    for (const wrapper of listenersSet) {
      try {
        // 调用监听器
        wrapper.listener(data);

        // 标记一次性监听器待删除
        if (wrapper.once) {
          toRemove.push(wrapper);
        }
      } catch (error) {
        // 捕获错误并处理
        if (this.errorHandler) {
          this.errorHandler(error as Error, event);
        } else {
          console.error(`Error in listener for event "${String(event)}":`, error);
        }
      }
    }

    // 删除一次性监听器
    for (const wrapper of toRemove) {
      listenersSet.delete(wrapper);
    }
  }
}
```

**使用示例**:
```typescript
// 设置全局错误处理器
eventBus.setErrorHandler((error, event) => {
  console.error(`事件 ${String(event)} 的监听器出错:`, error.message);
  // 发送错误到日志系统
  logError(error);
});

// 监听器抛出错误不会影响其他监听器
eventBus.on('flow:created', () => {
  throw new Error('Something went wrong');
});

eventBus.on('flow:created', ({ flow }) => {
  console.log('这个监听器仍会执行');
});
```

**知识点**:
- **try-catch**: 捕获异常
- **类型断言**: `error as Error` 将 unknown 转换为 Error
- **延迟删除**: 先收集后删除，避免迭代中修改集合

---

### TODO 3.7: 实现命名空间

**任务**: 支持事件命名空间（可选高级功能）

**实现**:
```typescript
class EventBus<TEventMap extends Record<string, any>> {
  // 创建命名空间
  namespace(prefix: string): EventBus<TEventMap> {
    const prefixedBus = new EventBus<TEventMap>();

    // 代理所有方法，自动添加前缀
    const originalOn = prefixedBus.on.bind(prefixedBus);
    prefixedBus.on = <K extends keyof TEventMap>(
      event: K,
      listener: EventListener<TEventMap[K]>
    ) => {
      const prefixedEvent = `${prefix}:${String(event)}` as K;
      return this.on(prefixedEvent, listener);
    };

    const originalEmit = prefixedBus.emit.bind(prefixedBus);
    prefixedBus.emit = <K extends keyof TEventMap>(
      event: K,
      data: TEventMap[K]
    ) => {
      const prefixedEvent = `${prefix}:${String(event)}` as K;
      return this.emit(prefixedEvent, data);
    };

    return prefixedBus;
  }
}
```

**使用示例**:
```typescript
const flowEvents = eventBus.namespace('flow');
const policyEvents = eventBus.namespace('policy');

// 自动添加前缀
flowEvents.on('created', ({ flow }) => {
  // 实际监听 'flow:created'
});

policyEvents.emit('applied', { policyId: 'p1', affectedFlows: [] });
// 实际发布 'policy:applied'
```

---

## 🧪 测试

运行测试：
```bash
npx ts-node 03-event-bus.ts
```

**预期输出**:
```
===== 练习3：事件总线系统 =====

1. 测试基本订阅和发布...
   ✓ 收到新流量: flow-001 - HTTPS

2. 测试多个监听器...
   [监听器1] 流量更新: flow-001
   [监听器2] 流量更新: flow-001
   ✓ 两个监听器都被触发

3. 测试取消订阅...
   [监听器1] 流量删除: flow-001
   ✓ 只有监听器1被触发（监听器2已取消）

4. 测试一次性订阅...
   ✓ 策略应用（仅触发一次）: policy-001
   （第二次发布不会触发）

5. 测试监听器管理...
   flow:created 监听器数: 2
   所有事件: flow:created, flow:updated, flow:deleted
   ✓ 监听器统计正确

6. 测试错误处理...
   [错误处理器] 事件 error:occurred 的监听器出错
   ✓ 其他监听器仍正常执行

✅ 所有测试完成！
```

## 🎓 知识点总结

### 1. 发布/订阅模式

```typescript
// 发布者
class Publisher {
  private subscribers: Function[] = [];

  subscribe(fn: Function) {
    this.subscribers.push(fn);
  }

  notify(data: any) {
    this.subscribers.forEach(fn => fn(data));
  }
}

// 使用
const pub = new Publisher();
pub.subscribe(data => console.log('收到:', data));
pub.notify('Hello');  // 输出: 收到: Hello
```

### 2. Map 和 Set 数据结构

```typescript
// Map - 键值对集合
const map = new Map<string, number>();
map.set('a', 1);
map.set('b', 2);
console.log(map.get('a'));  // 1
console.log(map.has('b'));  // true
map.delete('a');
map.clear();

// Set - 唯一值集合
const set = new Set<number>();
set.add(1);
set.add(2);
set.add(1);  // 重复值被忽略
console.log(set.size);  // 2
set.has(1);  // true
set.delete(1);
```

### 3. 泛型约束

```typescript
// 约束键名
interface EventMap {
  userLogin: { userId: string };
  userLogout: { userId: string };
}

function on<K extends keyof EventMap>(
  event: K,
  handler: (data: EventMap[K]) => void
) {
  // K 只能是 'userLogin' 或 'userLogout'
  // EventMap[K] 自动推断出对应的数据类型
}

on('userLogin', ({ userId }) => {
  // userId 的类型是 string（自动推断）
});
```

### 4. 返回取消函数

```typescript
function subscribe(callback: Function): () => void {
  const listeners = getListeners();
  listeners.add(callback);

  // 返回取消订阅函数
  return () => {
    listeners.delete(callback);
  };
}

// 使用
const unsubscribe = subscribe(() => {});
unsubscribe();  // 取消订阅
```

### 5. 闭包捕获

```typescript
function createCounter() {
  let count = 0;  // 私有变量

  return {
    increment: () => ++count,  // 闭包捕获 count
    decrement: () => --count,
    getCount: () => count
  };
}

const counter = createCounter();
counter.increment();  // 1
counter.increment();  // 2
console.log(counter.getCount());  // 2
```

## 🚀 扩展练习

完成基础练习后，可以尝试：

### 1. 通配符事件

```typescript
class EventBus {
  on(event: string | '*', listener: EventListener) {
    // 支持监听所有事件
  }

  emit(event: string, data: any) {
    // 触发具体事件和 '*' 监听器
  }
}

eventBus.on('*', (data) => {
  console.log('任意事件触发:', data);
});
```

### 2. 异步事件

```typescript
class AsyncEventBus {
  async emit<K extends keyof TEventMap>(
    event: K,
    data: TEventMap[K]
  ): Promise<void> {
    const promises = [];
    for (const wrapper of this.listeners.get(event) || []) {
      promises.push(wrapper.listener(data));
    }
    await Promise.all(promises);
  }
}
```

### 3. 事件优先级

```typescript
interface ListenerWrapper<TData> {
  listener: EventListener<TData>;
  priority: number;  // 优先级（数字越大越先执行）
}

class PriorityEventBus {
  emit(event: string, data: any) {
    const sorted = [...listeners].sort((a, b) => b.priority - a.priority);
    sorted.forEach(wrapper => wrapper.listener(data));
  }
}
```

### 4. 事件历史

```typescript
class EventBus {
  private history: Array<{
    event: string;
    data: any;
    timestamp: number;
  }> = [];

  emit(event: string, data: any) {
    // 记录历史
    this.history.push({
      event,
      data,
      timestamp: Date.now()
    });

    // 正常发布
    // ...
  }

  getHistory(event?: string) {
    return event
      ? this.history.filter(h => h.event === event)
      : this.history;
  }
}
```

## 💡 实际应用

### 在 eBPF 项目中的使用

```typescript
// 1. 定义项目事件
interface AppEventMap {
  // 流量事件
  'flow:created': { flow: NetworkFlow };
  'flow:updated': { flow: NetworkFlow; changes: Partial<NetworkFlow> };
  'flow:deleted': { id: string };

  // 策略事件
  'policy:created': { policy: SecurityPolicy };
  'policy:updated': { policy: SecurityPolicy };
  'policy:deleted': { id: string };

  // UI 事件
  'ui:filterChanged': { filters: FlowQueryParams };
  'ui:pageChanged': { page: number };

  // 系统事件
  'system:error': { error: Error };
  'system:connected': { timestamp: number };
}

// 2. 创建全局事件总线
const appEventBus = new EventBus<AppEventMap>();

// 3. 流量监控模块
class FlowMonitor {
  constructor(private eventBus: EventBus<AppEventMap>) {
    this.startMonitoring();
  }

  private startMonitoring() {
    setInterval(() => {
      const flow = this.captureFlow();
      // 发布新流量事件
      this.eventBus.emit('flow:created', { flow });
    }, 1000);
  }
}

// 4. UI 模块
class FlowDashboard {
  constructor(private eventBus: EventBus<AppEventMap>) {
    // 订阅流量事件
    this.eventBus.on('flow:created', ({ flow }) => {
      this.addFlowToList(flow);
      this.updateStats();
    });

    this.eventBus.on('flow:deleted', ({ id }) => {
      this.removeFlowFromList(id);
    });
  }

  private addFlowToList(flow: NetworkFlow) {
    // 更新 UI
  }
}

// 5. 安全模块
class SecurityEngine {
  constructor(private eventBus: EventBus<AppEventMap>) {
    this.eventBus.on('flow:created', ({ flow }) => {
      this.analyzeFlow(flow);
    });

    this.eventBus.on('policy:updated', ({ policy }) => {
      this.reloadPolicies();
    });
  }

  private analyzeFlow(flow: NetworkFlow) {
    if (this.isBlocked(flow)) {
      this.eventBus.emit('flow:updated', {
        flow: { ...flow, status: 'blocked' },
        changes: { status: 'blocked' }
      });
    }
  }
}

// 6. 日志模块
class Logger {
  constructor(private eventBus: EventBus<AppEventMap>) {
    // 监听所有系统错误
    this.eventBus.on('system:error', ({ error }) => {
      this.logError(error);
    });

    // 一次性监听连接事件
    this.eventBus.once('system:connected', ({ timestamp }) => {
      console.log(`系统已于 ${new Date(timestamp)} 连接`);
    });
  }
}

// 7. 应用启动
const monitor = new FlowMonitor(appEventBus);
const dashboard = new FlowDashboard(appEventBus);
const security = new SecurityEngine(appEventBus);
const logger = new Logger(appEventBus);

// 各模块通过事件总线解耦，互不依赖
```

## 🔗 相关资源

- [TypeScript 泛型约束](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Map 和 Set 文档](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [发布/订阅模式](https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern)
- [观察者模式 vs 发布/订阅](https://hackernoon.com/observer-vs-pub-sub-pattern-50d3b27f838c)

## ✅ 完成检查清单

- [ ] 定义了类型安全的 EventMap 接口
- [ ] 实现了 on() 方法订阅事件
- [ ] 实现了 emit() 方法发布事件
- [ ] 实现了 off() 方法取消订阅
- [ ] 实现了 once() 方法一次性订阅
- [ ] 实现了监听器管理功能（count, remove, list）
- [ ] 添加了错误处理机制
- [ ] on() 方法返回取消订阅函数
- [ ] 所有测试用例通过
- [ ] 理解了发布/订阅模式和 Map/Set 数据结构

完成后，继续 [练习4：本地存储管理器](./04-storage-manager.md)！
