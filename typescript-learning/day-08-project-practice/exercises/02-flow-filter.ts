// ===== 练习2：流量数据过滤器 =====
// 实现一个灵活的类型安全过滤系统

// 首先定义需要的类型（实际项目中这些会在独立的 types 文件中）
type Protocol = 'TCP' | 'UDP' | 'ICMP' | 'HTTP' | 'HTTPS' | 'DNS';
type FlowStatus = 'allowed' | 'blocked' | 'monitored';
type FlowDirection = 'ingress' | 'egress' | 'both';

interface IPAddress {
  address: string;
  version: 4 | 6;
  cidr?: number;
}

interface NetworkFlow {
  id: string;
  timestamp: number;
  sourceIp: IPAddress;
  destIp: IPAddress;
  sourcePort: number;
  destPort: number;
  protocol: Protocol;
  direction: FlowDirection;
  status: FlowStatus;
  bytesTransferred: number;
  packetsTransferred: number;
  duration: number;
}

// TODO 2.1: 定义过滤条件类型
type FilterCondition<T> = {
  field: keyof T;
  operator: 'equals' | 'contains' | 'greaterThan' | 'lessThan' | 'between';
  value: any;
};

// TODO 2.2: 实现单个条件过滤
function matchCondition<T>(item: T, condition: FilterCondition<T>): boolean {
  // 提示：根据操作符和字段值进行匹配
  const fieldValue = item[condition.field];

  switch (condition.operator) {
    case 'equals':
      // 你的代码：检查相等性
      return false;
    case 'contains':
      // 你的代码：检查是否包含（字符串）
      return false;
    case 'greaterThan':
      // 你的代码：检查大于
      return false;
    case 'lessThan':
      // 你的代码：检查小于
      return false;
    default:
      return false;
  }
}

// TODO 2.3: 实现组合过滤器
class FlowFilter {
  private conditions: FilterCondition<NetworkFlow>[] = [];

  // 添加过滤条件
  where(condition: FilterCondition<NetworkFlow>): this {
    // 提示：将条件添加到 conditions 数组
    // 你的代码：
    return this;
  }

  // 按协议过滤
  byProtocol(protocol: Protocol): this {
    // 提示：添加一个 equals 条件
    // 你的代码：
    return this;
  }

  // 按状态过滤
  byStatus(status: FlowStatus): this {
    // 提示：添加一个 equals 条件
    // 你的代码：
    return this;
  }

  // 按时间范围过滤
  byTimeRange(startTime: number, endTime: number): this {
    // 提示：添加两个条件：greaterThan 和 lessThan
    // 你的代码：
    return this;
  }

  // 按字节数过滤
  byBytesGreaterThan(bytes: number): this {
    // 提示：添加一个 greaterThan 条件
    // 你的代码：
    return this;
  }

  // 执行过滤
  filter(flows: NetworkFlow[]): NetworkFlow[] {
    // 提示：应用所有条件
    return flows.filter(flow => {
      // 你的代码：检查所有条件是否都满足
      return true;
    });
  }

  // 重置条件
  reset(): this {
    this.conditions = [];
    return this;
  }
}

// TODO 2.4: 实现聚合统计
class FlowAggregator {
  constructor(private flows: NetworkFlow[]) {}

  // 按协议分组统计
  groupByProtocol(): Record<Protocol, number> {
    // 提示：使用 reduce 统计每种协议的数量
    // 你的代码：
    return {} as Record<Protocol, number>;
  }

  // 按状态分组统计
  groupByStatus(): Record<FlowStatus, number> {
    // 提示：使用 reduce 统计每种状态的数量
    // 你的代码：
    return {} as Record<FlowStatus, number>;
  }

  // 计算总字节数
  totalBytes(): number {
    // 提示：使用 reduce 累加 bytesTransferred
    // 你的代码：
    return 0;
  }

  // 计算平均字节数
  averageBytes(): number {
    // 提示：总字节数 / 流量数量
    // 你的代码：
    return 0;
  }

  // 获取最大字节数的流量
  maxBytesFlow(): NetworkFlow | null {
    // 你的代码：
    return null;
  }

  // 按方向分组
  groupByDirection(): Record<FlowDirection, number> {
    // 你的代码：
    return {} as Record<FlowDirection, number>;
  }
}

// ===== 测试代码 =====
console.log('\n===== 练习2：流量数据过滤器 =====\n');

const mockFlows: NetworkFlow[] = [
  {
    id: "1",
    timestamp: Date.now() - 1000,
    sourceIp: { address: "192.168.1.1", version: 4 },
    destIp: { address: "192.168.1.2", version: 4 },
    sourcePort: 8080,
    destPort: 443,
    protocol: "HTTPS",
    direction: "egress",
    status: "allowed",
    bytesTransferred: 1024,
    packetsTransferred: 10,
    duration: 100
  },
  {
    id: "2",
    timestamp: Date.now() - 2000,
    sourceIp: { address: "10.0.0.1", version: 4 },
    destIp: { address: "10.0.0.2", version: 4 },
    sourcePort: 3306,
    destPort: 3306,
    protocol: "TCP",
    direction: "ingress",
    status: "blocked",
    bytesTransferred: 512,
    packetsTransferred: 5,
    duration: 50
  },
  {
    id: "3",
    timestamp: Date.now() - 3000,
    sourceIp: { address: "172.16.0.1", version: 4 },
    destIp: { address: "172.16.0.2", version: 4 },
    sourcePort: 80,
    destPort: 80,
    protocol: "HTTP",
    direction: "egress",
    status: "allowed",
    bytesTransferred: 2048,
    packetsTransferred: 20,
    duration: 200
  },
  {
    id: "4",
    timestamp: Date.now() - 4000,
    sourceIp: { address: "192.168.1.100", version: 4 },
    destIp: { address: "8.8.8.8", version: 4 },
    sourcePort: 53,
    destPort: 53,
    protocol: "DNS",
    direction: "egress",
    status: "allowed",
    bytesTransferred: 256,
    packetsTransferred: 2,
    duration: 10
  }
];

console.log('原始流量数据:', mockFlows.length, '条\n');

// 测试过滤器
const filter = new FlowFilter();
const filtered = filter
  .byProtocol("HTTPS")
  .byStatus("allowed")
  .byBytesGreaterThan(500)
  .filter(mockFlows);

console.log('过滤后的流量 (HTTPS + allowed + >500 bytes):', filtered.length, '条');
filtered.forEach(f => {
  console.log(`  - ${f.id}: ${f.protocol}, ${f.bytesTransferred} bytes`);
});
console.log('');

// 测试聚合器
const aggregator = new FlowAggregator(mockFlows);
console.log('流量统计:');
console.log('  按协议:', aggregator.groupByProtocol());
console.log('  按状态:', aggregator.groupByStatus());
console.log('  总字节数:', aggregator.totalBytes());
console.log('  平均字节数:', aggregator.averageBytes().toFixed(2));

const maxFlow = aggregator.maxBytesFlow();
if (maxFlow) {
  console.log('  最大流量:', maxFlow.id, '-', maxFlow.bytesTransferred, 'bytes');
}

// ===== 参考答案 =====
/*
function matchCondition<T>(item: T, condition: FilterCondition<T>): boolean {
  const fieldValue = item[condition.field];

  switch (condition.operator) {
    case 'equals':
      return fieldValue === condition.value;
    case 'contains':
      if (typeof fieldValue === 'string') {
        return fieldValue.includes(condition.value);
      }
      return false;
    case 'greaterThan':
      return Number(fieldValue) > Number(condition.value);
    case 'lessThan':
      return Number(fieldValue) < Number(condition.value);
    default:
      return false;
  }
}

class FlowFilter {
  private conditions: FilterCondition<NetworkFlow>[] = [];

  where(condition: FilterCondition<NetworkFlow>): this {
    this.conditions.push(condition);
    return this;
  }

  byProtocol(protocol: Protocol): this {
    return this.where({
      field: 'protocol',
      operator: 'equals',
      value: protocol
    });
  }

  byStatus(status: FlowStatus): this {
    return this.where({
      field: 'status',
      operator: 'equals',
      value: status
    });
  }

  byTimeRange(startTime: number, endTime: number): this {
    return this
      .where({ field: 'timestamp', operator: 'greaterThan', value: startTime })
      .where({ field: 'timestamp', operator: 'lessThan', value: endTime });
  }

  byBytesGreaterThan(bytes: number): this {
    return this.where({
      field: 'bytesTransferred',
      operator: 'greaterThan',
      value: bytes
    });
  }

  filter(flows: NetworkFlow[]): NetworkFlow[] {
    return flows.filter(flow => {
      return this.conditions.every(condition => matchCondition(flow, condition));
    });
  }

  reset(): this {
    this.conditions = [];
    return this;
  }
}

class FlowAggregator {
  constructor(private flows: NetworkFlow[]) {}

  groupByProtocol(): Record<Protocol, number> {
    return this.flows.reduce((acc, flow) => {
      acc[flow.protocol] = (acc[flow.protocol] || 0) + 1;
      return acc;
    }, {} as Record<Protocol, number>);
  }

  groupByStatus(): Record<FlowStatus, number> {
    return this.flows.reduce((acc, flow) => {
      acc[flow.status] = (acc[flow.status] || 0) + 1;
      return acc;
    }, {} as Record<FlowStatus, number>);
  }

  totalBytes(): number {
    return this.flows.reduce((sum, flow) => sum + flow.bytesTransferred, 0);
  }

  averageBytes(): number {
    if (this.flows.length === 0) return 0;
    return this.totalBytes() / this.flows.length;
  }

  maxBytesFlow(): NetworkFlow | null {
    if (this.flows.length === 0) return null;
    return this.flows.reduce((max, flow) =>
      flow.bytesTransferred > max.bytesTransferred ? flow : max
    );
  }

  groupByDirection(): Record<FlowDirection, number> {
    return this.flows.reduce((acc, flow) => {
      acc[flow.direction] = (acc[flow.direction] || 0) + 1;
      return acc;
    }, {} as Record<FlowDirection, number>);
  }
}
*/
