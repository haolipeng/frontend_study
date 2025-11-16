// ===== 练习3：事件总线系统 =====
// 实现一个类型安全的事件系统，用于组件间通信

// 定义类型（实际项目中这些会在独立的 types 文件中）
type Protocol = 'TCP' | 'UDP' | 'ICMP' | 'HTTP' | 'HTTPS' | 'DNS';
type FlowStatus = 'allowed' | 'blocked' | 'monitored';

interface NetworkFlow {
  id: string;
  timestamp: number;
  protocol: Protocol;
  status: FlowStatus;
  bytesTransferred: number;
}

interface FlowStats {
  totalFlows: number;
  totalBytes: number;
  byProtocol: Record<Protocol, number>;
}

// TODO 3.1: 定义事件类型映射
interface EventMap {
  'flow:created': { flow: NetworkFlow };
  'flow:updated': { flow: NetworkFlow; changes: Partial<NetworkFlow> };
  'flow:deleted': { id: string };
  'policy:applied': { policyId: string; workloadIds: string[] };
  'stats:updated': { stats: FlowStats };
  'error:occurred': { code: string; message: string };
}

// TODO 3.2: 定义监听器类型
type EventListener<T> = (data: T) => void;

// TODO 3.3: 实现事件总线
class EventBus<TEventMap extends Record<string, any>> {
  private listeners: Map<keyof TEventMap, Set<EventListener<any>>> = new Map();

  // 订阅事件
  on<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): () => void {
    // 提示：
    // 1. 获取或创建该事件的监听器集合
    // 2. 添加监听器到集合
    // 3. 返回取消订阅的函数

    // 你的代码：

    return () => {
      // 取消订阅的逻辑
    };
  }

  // 取消订阅
  off<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): void {
    // 提示：从监听器集合中移除指定的监听器
    // 你的代码：
  }

  // 发布事件
  emit<K extends keyof TEventMap>(
    event: K,
    data: TEventMap[K]
  ): void {
    // 提示：
    // 1. 获取该事件的所有监听器
    // 2. 依次调用每个监听器，传入数据

    // 你的代码：
  }

  // 一次性订阅
  once<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): void {
    // 提示：
    // 1. 创建一个包装函数
    // 2. 包装函数执行完原监听器后自动取消订阅
    // 3. 订阅包装函数

    // 你的代码：
  }

  // 清除所有监听器
  clear(): void {
    // 提示：清空 listeners Map
    // 你的代码：
  }

  // 清除特定事件的所有监听器
  clearEvent<K extends keyof TEventMap>(event: K): void {
    // 你的代码：
  }

  // 获取监听器数量
  listenerCount<K extends keyof TEventMap>(event: K): number {
    // 提示：返回指定事件的监听器数量
    // 你的代码：
    return 0;
  }

  // 获取所有事件名称
  eventNames(): Array<keyof TEventMap> {
    // 你的代码：
    return [];
  }
}

// TODO 3.4: 创建实例并测试
console.log('\n===== 练习3：事件总线系统 =====\n');

const eventBus = new EventBus<EventMap>();

// 测试：订阅流量创建事件
console.log('1. 订阅 flow:created 事件...');
const unsubscribe = eventBus.on('flow:created', ({ flow }) => {
  console.log('   ✓ 收到新流量:', flow.id, '-', flow.protocol);
});

// 测试：订阅流量更新事件
console.log('2. 订阅 flow:updated 事件...');
eventBus.on('flow:updated', ({ flow, changes }) => {
  console.log('   ✓ 流量更新:', flow.id);
  console.log('   变更:', Object.keys(changes).join(', '));
});

// 测试：一次性订阅
console.log('3. 一次性订阅 policy:applied 事件...\n');
eventBus.once('policy:applied', ({ policyId, workloadIds }) => {
  console.log('   ✓ 策略应用 (仅触发一次):', policyId);
  console.log('   影响工作负载:', workloadIds.length, '个');
});

// 发布事件
console.log('4. 发布 flow:created 事件...');
eventBus.emit('flow:created', {
  flow: {
    id: "flow-001",
    timestamp: Date.now(),
    protocol: "HTTPS",
    status: "allowed",
    bytesTransferred: 2048
  }
});
console.log('');

console.log('5. 发布 flow:updated 事件...');
eventBus.emit('flow:updated', {
  flow: {
    id: "flow-001",
    timestamp: Date.now(),
    protocol: "HTTPS",
    status: "allowed",
    bytesTransferred: 4096
  },
  changes: {
    bytesTransferred: 4096
  }
});
console.log('');

console.log('6. 第一次发布 policy:applied 事件...');
eventBus.emit('policy:applied', {
  policyId: "policy-001",
  workloadIds: ["wl-1", "wl-2", "wl-3"]
});
console.log('');

console.log('7. 第二次发布 policy:applied 事件 (应该不会触发)...');
eventBus.emit('policy:applied', {
  policyId: "policy-002",
  workloadIds: ["wl-4", "wl-5"]
});
console.log('');

console.log('8. 取消订阅 flow:created...');
unsubscribe();
console.log('');

console.log('9. 再次发布 flow:created (应该不会触发)...');
eventBus.emit('flow:created', {
  flow: {
    id: "flow-002",
    timestamp: Date.now(),
    protocol: "HTTP",
    status: "allowed",
    bytesTransferred: 1024
  }
});
console.log('');

console.log('监听器统计:');
console.log('  flow:created:', eventBus.listenerCount('flow:created'));
console.log('  flow:updated:', eventBus.listenerCount('flow:updated'));
console.log('  所有事件:', eventBus.eventNames());

// ===== 参考答案 =====
/*
class EventBus<TEventMap extends Record<string, any>> {
  private listeners: Map<keyof TEventMap, Set<EventListener<any>>> = new Map();

  on<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }

    const eventListeners = this.listeners.get(event)!;
    eventListeners.add(listener);

    return () => {
      this.off(event, listener);
    };
  }

  off<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): void {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.delete(listener);
      if (eventListeners.size === 0) {
        this.listeners.delete(event);
      }
    }
  }

  emit<K extends keyof TEventMap>(
    event: K,
    data: TEventMap[K]
  ): void {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.forEach(listener => {
        try {
          listener(data);
        } catch (error) {
          console.error(`Error in event listener for ${String(event)}:`, error);
        }
      });
    }
  }

  once<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): void {
    const wrappedListener: EventListener<TEventMap[K]> = (data) => {
      listener(data);
      this.off(event, wrappedListener);
    };

    this.on(event, wrappedListener);
  }

  clear(): void {
    this.listeners.clear();
  }

  clearEvent<K extends keyof TEventMap>(event: K): void {
    this.listeners.delete(event);
  }

  listenerCount<K extends keyof TEventMap>(event: K): number {
    return this.listeners.get(event)?.size || 0;
  }

  eventNames(): Array<keyof TEventMap> {
    return Array.from(this.listeners.keys());
  }
}
*/
