# 第8天：项目实战

## 学习目标
- 将 TypeScript 应用到实际项目
- 为 ebpf-based-microsegment 项目设计类型系统
- 实践最佳开发流程
- 掌握项目类型组织

## 1. 项目类型设计

### 1.1 领域模型类型

针对 eBPF 微隔离项目，我们需要定义网络相关的类型：

```typescript
// types/network.ts

// 网络流量方向
export type FlowDirection = 'ingress' | 'egress' | 'both';

// 协议类型
export type Protocol = 'TCP' | 'UDP' | 'ICMP' | 'HTTP' | 'HTTPS' | 'DNS';

// 流量状态
export type FlowStatus = 'allowed' | 'blocked' | 'monitored';

// IP 地址类型
export interface IPAddress {
  address: string;
  version: 4 | 6;
  cidr?: number;
}

// 端口范围
export interface PortRange {
  start: number;
  end: number;
}

// 网络流
export interface NetworkFlow {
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

// 流量统计
export interface FlowStats {
  totalFlows: number;
  allowedFlows: number;
  blockedFlows: number;
  totalBytes: number;
  totalPackets: number;
  byProtocol: Record<Protocol, number>;
  byStatus: Record<FlowStatus, number>;
}

// 安全规则
export interface SecurityRule {
  id: string;
  name: string;
  priority: number;
  enabled: boolean;
  source: {
    ips?: IPAddress[];
    ports?: PortRange[];
  };
  destination: {
    ips?: IPAddress[];
    ports?: PortRange[];
  };
  protocols: Protocol[];
  action: 'allow' | 'deny' | 'monitor';
  direction: FlowDirection;
  createdAt: Date;
  updatedAt: Date;
}

// 微隔离策略
export interface MicrosegmentPolicy {
  id: string;
  name: string;
  description: string;
  rules: SecurityRule[];
  appliedTo: string[]; // 应用的工作负载 ID
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### 1.2 API 类型定义

```typescript
// types/api.ts

// 基础响应
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: number;
}

// 错误响应
export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
  timestamp: number;
}

// 分页请求
export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// 分页响应
export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// 流量查询参数
export interface FlowQueryParams extends PaginationParams {
  startTime?: number;
  endTime?: number;
  sourceIp?: string;
  destIp?: string;
  protocol?: Protocol;
  status?: FlowStatus;
  direction?: FlowDirection;
}

// API 端点类型
export interface ApiEndpoints {
  flows: {
    list: (params: FlowQueryParams) => Promise<ApiResponse<PaginatedResponse<NetworkFlow>>>;
    get: (id: string) => Promise<ApiResponse<NetworkFlow>>;
    stats: (params: { startTime?: number; endTime?: number }) => Promise<ApiResponse<FlowStats>>;
  };
  policies: {
    list: () => Promise<ApiResponse<MicrosegmentPolicy[]>>;
    get: (id: string) => Promise<ApiResponse<MicrosegmentPolicy>>;
    create: (policy: Omit<MicrosegmentPolicy, 'id' | 'createdAt' | 'updatedAt'>) => Promise<ApiResponse<MicrosegmentPolicy>>;
    update: (id: string, updates: Partial<MicrosegmentPolicy>) => Promise<ApiResponse<MicrosegmentPolicy>>;
    delete: (id: string) => Promise<ApiResponse<void>>;
  };
  rules: {
    create: (rule: Omit<SecurityRule, 'id' | 'createdAt' | 'updatedAt'>) => Promise<ApiResponse<SecurityRule>>;
    update: (id: string, updates: Partial<SecurityRule>) => Promise<ApiResponse<SecurityRule>>;
    delete: (id: string) => Promise<ApiResponse<void>>;
  };
}
```

### 1.3 组件 Props 类型

```typescript
// types/components.ts
import type { NetworkFlow, FlowStats, SecurityRule, MicrosegmentPolicy } from './network';

// 流量表格组件
export interface FlowTableProps {
  flows: NetworkFlow[];
  loading?: boolean;
  onRowClick?: (flow: NetworkFlow) => void;
  onFilterChange?: (filters: Partial<FlowQueryParams>) => void;
}

// 流量详情组件
export interface FlowDetailProps {
  flow: NetworkFlow;
  onClose: () => void;
}

// 统计卡片组件
export interface StatsCardProps {
  title: string;
  value: number | string;
  icon?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  loading?: boolean;
}

// 规则编辑器组件
export interface RuleEditorProps {
  rule?: SecurityRule;
  onSave: (rule: SecurityRule) => void;
  onCancel: () => void;
  mode: 'create' | 'edit';
}

// 策略列表组件
export interface PolicyListProps {
  policies: MicrosegmentPolicy[];
  onSelect: (policy: MicrosegmentPolicy) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string, enabled: boolean) => void;
}

// 图表组件
export interface ChartProps {
  data: FlowStats;
  type: 'line' | 'bar' | 'pie';
  height?: number;
  width?: number;
}

// 过滤器组件
export interface FilterPanelProps {
  filters: Partial<FlowQueryParams>;
  onChange: (filters: Partial<FlowQueryParams>) => void;
  onReset: () => void;
}
```

## 2. 服务层实现

```typescript
// services/flowService.ts
import type { NetworkFlow, FlowStats, FlowQueryParams } from '@/types/network';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

class FlowService {
  private baseUrl = '/api/flows';

  async getFlows(params: FlowQueryParams): Promise<PaginatedResponse<NetworkFlow>> {
    const queryString = new URLSearchParams(params as any).toString();
    const response = await fetch(`${this.baseUrl}?${queryString}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch flows: ${response.statusText}`);
    }

    const result: ApiResponse<PaginatedResponse<NetworkFlow>> = await response.json();

    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch flows');
    }

    return result.data;
  }

  async getFlowById(id: string): Promise<NetworkFlow> {
    const response = await fetch(`${this.baseUrl}/${id}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch flow: ${response.statusText}`);
    }

    const result: ApiResponse<NetworkFlow> = await response.json();

    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch flow');
    }

    return result.data;
  }

  async getFlowStats(params: { startTime?: number; endTime?: number }): Promise<FlowStats> {
    const queryString = new URLSearchParams(params as any).toString();
    const response = await fetch(`${this.baseUrl}/stats?${queryString}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch stats: ${response.statusText}`);
    }

    const result: ApiResponse<FlowStats> = await response.json();

    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch stats');
    }

    return result.data;
  }
}

export const flowService = new FlowService();
```

## 3. Store/状态管理

### 3.1 Svelte Store 实现

```typescript
// stores/flowStore.ts
import { writable, derived } from 'svelte/store';
import type { Writable, Readable } from 'svelte/store';
import type { NetworkFlow, FlowStats, FlowQueryParams } from '@/types/network';
import { flowService } from '@/services/flowService';

interface FlowStoreState {
  flows: NetworkFlow[];
  selectedFlow: NetworkFlow | null;
  stats: FlowStats | null;
  filters: Partial<FlowQueryParams>;
  loading: boolean;
  error: string | null;
}

function createFlowStore() {
  const initialState: FlowStoreState = {
    flows: [],
    selectedFlow: null,
    stats: null,
    filters: {
      page: 1,
      pageSize: 20
    },
    loading: false,
    error: null
  };

  const { subscribe, set, update }: Writable<FlowStoreState> = writable(initialState);

  return {
    subscribe,

    async loadFlows(filters?: Partial<FlowQueryParams>) {
      update(state => ({ ...state, loading: true, error: null }));

      try {
        const params: FlowQueryParams = {
          ...state.filters,
          ...filters,
          page: filters?.page ?? state.filters.page ?? 1,
          pageSize: filters?.pageSize ?? state.filters.pageSize ?? 20
        };

        const result = await flowService.getFlows(params);

        update(state => ({
          ...state,
          flows: result.items,
          filters: params,
          loading: false
        }));
      } catch (error) {
        update(state => ({
          ...state,
          error: error instanceof Error ? error.message : 'Unknown error',
          loading: false
        }));
      }
    },

    async loadStats(params: { startTime?: number; endTime?: number }) {
      try {
        const stats = await flowService.getFlowStats(params);
        update(state => ({ ...state, stats }));
      } catch (error) {
        update(state => ({
          ...state,
          error: error instanceof Error ? error.message : 'Unknown error'
        }));
      }
    },

    selectFlow(flow: NetworkFlow | null) {
      update(state => ({ ...state, selectedFlow: flow }));
    },

    setFilters(filters: Partial<FlowQueryParams>) {
      update(state => ({
        ...state,
        filters: { ...state.filters, ...filters }
      }));
    },

    reset() {
      set(initialState);
    }
  };
}

export const flowStore = createFlowStore();

// Derived stores
export const blockedFlowsCount: Readable<number> = derived(
  flowStore,
  $flowStore => $flowStore.flows.filter(f => f.status === 'blocked').length
);

export const totalBytes: Readable<number> = derived(
  flowStore,
  $flowStore => $flowStore.flows.reduce((sum, f) => sum + f.bytesTransferred, 0)
);
```

## 4. 实用工具函数

```typescript
// utils/validators.ts

// IP 地址验证
export function isValidIPv4(ip: string): boolean {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (!ipv4Regex.test(ip)) return false;

  return ip.split('.').every(part => {
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255;
  });
}

export function isValidIPv6(ip: string): boolean {
  const ipv6Regex = /^([0-9a-fA-F]{0,4}:){7}[0-9a-fA-F]{0,4}$/;
  return ipv6Regex.test(ip);
}

// 端口验证
export function isValidPort(port: number): boolean {
  return Number.isInteger(port) && port >= 0 && port <= 65535;
}

// CIDR 验证
export function isValidCIDR(cidr: number, version: 4 | 6): boolean {
  const maxCidr = version === 4 ? 32 : 128;
  return Number.isInteger(cidr) && cidr >= 0 && cidr <= maxCidr;
}

// utils/formatters.ts

// 格式化字节数
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

// 格式化时间戳
export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleString();
}

// 格式化 IP 地址
export function formatIP(ip: IPAddress): string {
  return ip.cidr ? `${ip.address}/${ip.cidr}` : ip.address;
}

// 格式化持续时间
export function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
  if (ms < 3600000) return `${(ms / 60000).toFixed(2)}min`;
  return `${(ms / 3600000).toFixed(2)}h`;
}
```

## 5. 错误处理

```typescript
// utils/errors.ts

// 自定义错误类
export class ApiError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode?: number,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export class ValidationError extends Error {
  constructor(
    message: string,
    public field: string,
    public value: any
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

// 错误处理器
export function handleError(error: unknown): string {
  if (error instanceof ApiError) {
    return `API Error (${error.code}): ${error.message}`;
  }

  if (error instanceof ValidationError) {
    return `Validation Error in ${error.field}: ${error.message}`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unknown error occurred';
}

// 错误边界（React）
import React, { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div>
          <h1>Something went wrong</h1>
          <p>{this.state.error?.message}</p>
        </div>
      );
    }

    return this.props.children;
  }
}
```

## 6. 循序渐进的实践练习

### 练习 1：IP 地址验证器（30分钟）

**目标**: 创建类型安全的 IP 地址验证工具

**文件**: `exercises/01-ip-validator.ts`

```typescript
// 练习1：IP 地址验证器
// 实现一个类型安全的 IP 地址验证和转换工具

// TODO 1.1: 定义 IP 地址类型
interface IPv4Address {
  // 你的代码
}

interface IPv6Address {
  // 你的代码
}

type IPAddress = IPv4Address | IPv6Address;

// TODO 1.2: 实现 IPv4 验证函数
function isValidIPv4(ip: string): boolean {
  // 提示：使用正则表达式验证格式
  // 检查每个部分是否在 0-255 范围内
}

// TODO 1.3: 实现 IPv6 验证函数
function isValidIPv6(ip: string): boolean {
  // 提示：验证 IPv6 格式
}

// TODO 1.4: 实现类型守卫
function isIPv4(ip: IPAddress): ip is IPv4Address {
  // 你的代码
}

// TODO 1.5: 实现 IP 地址解析器
function parseIPAddress(ipString: string): IPAddress | null {
  // 尝试解析为 IPv4 或 IPv6
  // 返回对应的类型或 null
}

// TODO 1.6: 实现 IP 地址格式化
function formatIPAddress(ip: IPAddress): string {
  // 根据类型格式化 IP 地址
  // 例如添加 CIDR 后缀
}

// 测试代码
const testIPs = [
  "192.168.1.1",
  "10.0.0.1/24",
  "2001:0db8:85a3:0000:0000:8a2e:0370:7334",
  "invalid-ip"
];

testIPs.forEach(ip => {
  const parsed = parseIPAddress(ip);
  if (parsed) {
    console.log(`${ip} => ${formatIPAddress(parsed)}`);
  } else {
    console.log(`${ip} => Invalid`);
  }
});
```

**学习要点**:
- 接口定义
- 类型守卫
- 联合类型
- 函数类型定义

---

### 练习 2：流量数据过滤器（45分钟）

**目标**: 实现类型安全的数据过滤和查询系统

**文件**: `exercises/02-flow-filter.ts`

```typescript
// 练习2：流量数据过滤器
// 实现一个灵活的类型安全过滤系统

import type { NetworkFlow, FlowQueryParams, Protocol, FlowStatus } from '../types/network';

// TODO 2.1: 定义过滤条件类型
type FilterCondition<T> = {
  field: keyof T;
  operator: 'equals' | 'contains' | 'greaterThan' | 'lessThan' | 'between';
  value: any;
};

// TODO 2.2: 实现单个条件过滤
function matchCondition<T>(item: T, condition: FilterCondition<T>): boolean {
  // 根据操作符和字段值进行匹配
  const fieldValue = item[condition.field];

  switch (condition.operator) {
    case 'equals':
      // 你的代码
      return false;
    case 'contains':
      // 你的代码
      return false;
    case 'greaterThan':
      // 你的代码
      return false;
    case 'lessThan':
      // 你的代码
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
    // 你的代码
    return this;
  }

  // 按协议过滤
  byProtocol(protocol: Protocol): this {
    // 你的代码
    return this;
  }

  // 按状态过滤
  byStatus(status: FlowStatus): this {
    // 你的代码
    return this;
  }

  // 按时间范围过滤
  byTimeRange(startTime: number, endTime: number): this {
    // 你的代码
    return this;
  }

  // 按字节数过滤
  byBytesGreaterThan(bytes: number): this {
    // 你的代码
    return this;
  }

  // 执行过滤
  filter(flows: NetworkFlow[]): NetworkFlow[] {
    // 应用所有条件
    return flows.filter(flow => {
      // 你的代码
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
    // 你的代码
    return {} as Record<Protocol, number>;
  }

  // 按状态分组统计
  groupByStatus(): Record<FlowStatus, number> {
    // 你的代码
    return {} as Record<FlowStatus, number>;
  }

  // 计算总字节数
  totalBytes(): number {
    // 你的代码
    return 0;
  }

  // 计算平均字节数
  averageBytes(): number {
    // 你的代码
    return 0;
  }
}

// 测试代码
const mockFlows: NetworkFlow[] = [
  {
    id: "1",
    timestamp: Date.now(),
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
  // 添加更多测试数据...
];

const filter = new FlowFilter();
const filtered = filter
  .byProtocol("HTTPS")
  .byStatus("allowed")
  .byBytesGreaterThan(500)
  .filter(mockFlows);

console.log(`Filtered ${filtered.length} flows`);

const aggregator = new FlowAggregator(filtered);
console.log('By Protocol:', aggregator.groupByProtocol());
console.log('Total Bytes:', aggregator.totalBytes());
```

**学习要点**:
- 泛型函数
- 链式调用
- Record 类型
- 数组方法的类型

---

### 练习 3：事件总线系统（45分钟）

**目标**: 创建类型安全的事件发布订阅系统

**文件**: `exercises/03-event-bus.ts`

```typescript
// 练习3：事件总线系统
// 实现一个类型安全的事件系统，用于组件间通信

// TODO 3.1: 定义事件类型映射
interface EventMap {
  'flow:created': { flow: NetworkFlow };
  'flow:updated': { flow: NetworkFlow; changes: Partial<NetworkFlow> };
  'flow:deleted': { id: string };
  'policy:applied': { policyId: string; workloadIds: string[] };
  'stats:updated': { stats: FlowStats };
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
    // TODO: 添加监听器
    // 返回取消订阅函数
    return () => {};
  }

  // 取消订阅
  off<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): void {
    // TODO: 移除监听器
  }

  // 发布事件
  emit<K extends keyof TEventMap>(
    event: K,
    data: TEventMap[K]
  ): void {
    // TODO: 通知所有监听器
  }

  // 一次性订阅
  once<K extends keyof TEventMap>(
    event: K,
    listener: EventListener<TEventMap[K]>
  ): void {
    // TODO: 监听一次后自动取消
  }

  // 清除所有监听器
  clear(): void {
    // TODO: 清空所有事件监听
  }

  // 获取监听器数量
  listenerCount<K extends keyof TEventMap>(event: K): number {
    // TODO: 返回指定事件的监听器数量
    return 0;
  }
}

// TODO 3.4: 创建实例并测试
const eventBus = new EventBus<EventMap>();

// 订阅流量创建事件
const unsubscribe = eventBus.on('flow:created', ({ flow }) => {
  console.log('New flow created:', flow.id);
});

// 订阅流量更新事件
eventBus.on('flow:updated', ({ flow, changes }) => {
  console.log(`Flow ${flow.id} updated:`, changes);
});

// 一次性订阅
eventBus.once('policy:applied', ({ policyId, workloadIds }) => {
  console.log(`Policy ${policyId} applied to ${workloadIds.length} workloads`);
});

// 发布事件
eventBus.emit('flow:created', {
  flow: {
    id: "test-1",
    timestamp: Date.now(),
    sourceIp: { address: "10.0.0.1", version: 4 },
    destIp: { address: "10.0.0.2", version: 4 },
    sourcePort: 8080,
    destPort: 443,
    protocol: "HTTPS",
    direction: "egress",
    status: "allowed",
    bytesTransferred: 2048,
    packetsTransferred: 20,
    duration: 150
  }
});

// 取消订阅
unsubscribe();
```

**学习要点**:
- 泛型约束
- keyof 操作符
- Map 和 Set 的类型
- 函数返回类型

---

### 练习 4：本地存储管理器（45分钟）

**目标**: 实现类型安全的浏览器存储封装

**文件**: `exercises/04-storage-manager.ts`

```typescript
// 练习4：本地存储管理器
// 实现一个类型安全的浏览器存储系统

// TODO 4.1: 定义存储键值映射
interface StorageSchema {
  'user:preferences': {
    theme: 'light' | 'dark';
    language: 'en' | 'zh';
    pageSize: number;
  };
  'flow:filters': FlowQueryParams;
  'policy:drafts': MicrosegmentPolicy[];
  'cache:stats': {
    data: FlowStats;
    timestamp: number;
  };
}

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
      // TODO: 序列化并保存到 localStorage
      const serialized = JSON.stringify(value);
      localStorage.setItem(this.getKey(key), serialized);
    } catch (error) {
      console.error('Failed to save to storage:', error);
    }
  }

  // 读取数据
  get<K extends keyof TSchema>(key: K): TSchema[K] | null {
    try {
      // TODO: 从 localStorage 读取并反序列化
      const item = localStorage.getItem(this.getKey(key));
      if (item === null) return null;
      return JSON.parse(item) as TSchema[K];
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
    // TODO: 读取数据，如果不存在则返回默认值
    return defaultValue;
  }

  // 删除数据
  remove<K extends keyof TSchema>(key: K): void {
    // TODO: 从 localStorage 删除
  }

  // 清空所有数据
  clear(): void {
    // TODO: 清空所有带前缀的数据
  }

  // 检查键是否存在
  has<K extends keyof TSchema>(key: K): boolean {
    // TODO: 检查键是否存在
    return false;
  }

  // 获取所有键
  keys(): Array<keyof TSchema> {
    // TODO: 返回所有键
    return [];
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
    // TODO: 保存到 localStorage 和内存缓存
    super.set(key, value);
    this.cache.set(key, value);
    this.cacheExpiry.set(key, Date.now() + ttl);
  }

  getWithCache<K extends keyof TSchema>(key: K): TSchema[K] | null {
    // TODO: 先检查缓存，如果有效则返回缓存
    // 否则从 localStorage 读取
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

  // 清除缓存
  clearCache(): void {
    // TODO: 清空内存缓存
    this.cache.clear();
    this.cacheExpiry.clear();
  }
}

// 测试代码
const storage = new CachedStorageManager<StorageSchema>('ebpf-monitor');

// 保存用户偏好
storage.setWithCache('user:preferences', {
  theme: 'dark',
  language: 'zh',
  pageSize: 20
});

// 读取用户偏好
const prefs = storage.getWithCache('user:preferences');
console.log('User preferences:', prefs);

// 保存过滤条件
storage.set('flow:filters', {
  page: 1,
  pageSize: 20,
  protocol: 'HTTPS',
  status: 'allowed'
});

// 读取过滤条件
const filters = storage.getOrDefault('flow:filters', {
  page: 1,
  pageSize: 10
});
console.log('Flow filters:', filters);
```

**学习要点**:
- 接口映射
- 泛型继承
- Map 的类型应用
- 可选参数和默认值

---

### 练习 5：API 客户端（60分钟）

**目标**: 创建类型安全的 HTTP 客户端

**文件**: `exercises/05-api-client.ts`

```typescript
// 练习5：API 客户端
// 实现一个类型安全的 HTTP 请求客户端

// TODO 5.1: 定义 HTTP 方法和请求选项
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface RequestOptions {
  headers?: Record<string, string>;
  timeout?: number;
  retries?: number;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: number;
}

interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: number;
}

// TODO 5.2: 实现基础 HTTP 客户端
class HttpClient {
  constructor(private baseUrl: string, private defaultOptions: RequestOptions = {}) {}

  private async request<T>(
    method: HttpMethod,
    url: string,
    data?: any,
    options: RequestOptions = {}
  ): Promise<T> {
    const fullUrl = `${this.baseUrl}${url}`;
    const mergedOptions = { ...this.defaultOptions, ...options };

    // TODO: 实现 fetch 请求
    // 处理超时
    // 处理重试
    // 解析响应

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => {
        controller.abort();
      }, mergedOptions.timeout || 5000);

      const response = await fetch(fullUrl, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...mergedOptions.headers
        },
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async get<T>(url: string, options?: RequestOptions): Promise<T> {
    return this.request<T>('GET', url, undefined, options);
  }

  async post<T, D = any>(url: string, data: D, options?: RequestOptions): Promise<T> {
    return this.request<T>('POST', url, data, options);
  }

  async put<T, D = any>(url: string, data: D, options?: RequestOptions): Promise<T> {
    return this.request<T>('PUT', url, data, options);
  }

  async delete<T>(url: string, options?: RequestOptions): Promise<T> {
    return this.request<T>('DELETE', url, undefined, options);
  }
}

// TODO 5.3: 实现特定 API 客户端
class FlowApiClient {
  private http: HttpClient;

  constructor(baseUrl: string) {
    this.http = new HttpClient(baseUrl, {
      headers: {
        'Authorization': 'Bearer YOUR_TOKEN'
      },
      timeout: 10000
    });
  }

  // 获取流量列表
  async getFlows(params: FlowQueryParams): Promise<ApiResponse<PaginatedResponse<NetworkFlow>>> {
    const queryString = new URLSearchParams(params as any).toString();
    return this.http.get<ApiResponse<PaginatedResponse<NetworkFlow>>>(`/flows?${queryString}`);
  }

  // 获取单个流量
  async getFlowById(id: string): Promise<ApiResponse<NetworkFlow>> {
    return this.http.get<ApiResponse<NetworkFlow>>(`/flows/${id}`);
  }

  // 获取统计数据
  async getStats(params: { startTime?: number; endTime?: number }): Promise<ApiResponse<FlowStats>> {
    const queryString = new URLSearchParams(params as any).toString();
    return this.http.get<ApiResponse<FlowStats>>(`/flows/stats?${queryString}`);
  }

  // 删除流量记录
  async deleteFlow(id: string): Promise<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`/flows/${id}`);
  }
}

// TODO 5.4: 添加拦截器功能
type RequestInterceptor = (config: RequestOptions) => RequestOptions | Promise<RequestOptions>;
type ResponseInterceptor = <T>(response: T) => T | Promise<T>;

class ApiClientWithInterceptors extends HttpClient {
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];

  // 添加请求拦截器
  addRequestInterceptor(interceptor: RequestInterceptor): void {
    this.requestInterceptors.push(interceptor);
  }

  // 添加响应拦截器
  addResponseInterceptor(interceptor: ResponseInterceptor): void {
    this.responseInterceptors.push(interceptor);
  }

  // 应用拦截器（需要重写 request 方法）
  // TODO: 实现拦截器逻辑
}

// 测试代码
const flowApi = new FlowApiClient('http://localhost:3000/api');

// 获取流量列表
flowApi.getFlows({ page: 1, pageSize: 20 })
  .then(response => {
    if (response.success) {
      console.log('Flows:', response.data.items);
    }
  })
  .catch(error => {
    console.error('Error:', error);
  });
```

**学习要点**:
- async/await 类型
- Promise 泛型
- 类的继承
- 函数类型定义

---

### 练习 6：状态管理器（60分钟）

**目标**: 实现简单的类型安全状态管理

**文件**: `exercises/06-state-manager.ts`

```typescript
// 练习6：状态管理器
// 实现一个简单的类型安全的状态管理系统（类似 Redux）

// TODO 6.1: 定义 Action 类型
type Action<T = any> = {
  type: string;
  payload?: T;
};

type ActionCreator<T = any> = (...args: any[]) => Action<T>;

// TODO 6.2: 定义 Reducer 类型
type Reducer<S> = (state: S, action: Action) => S;

// TODO 6.3: 定义应用状态
interface AppState {
  flows: {
    items: NetworkFlow[];
    loading: boolean;
    error: string | null;
    selectedId: string | null;
  };
  filters: FlowQueryParams;
  stats: FlowStats | null;
}

// TODO 6.4: 创建 Action Creators
const flowActions = {
  setFlows: (flows: NetworkFlow[]): Action<NetworkFlow[]> => ({
    type: 'flows/setFlows',
    payload: flows
  }),

  setLoading: (loading: boolean): Action<boolean> => ({
    type: 'flows/setLoading',
    payload: loading
  }),

  setError: (error: string | null): Action<string | null> => ({
    type: 'flows/setError',
    payload: error
  }),

  selectFlow: (id: string | null): Action<string | null> => ({
    type: 'flows/selectFlow',
    payload: id
  }),

  setFilters: (filters: Partial<FlowQueryParams>): Action<Partial<FlowQueryParams>> => ({
    type: 'filters/set',
    payload: filters
  }),

  setStats: (stats: FlowStats): Action<FlowStats> => ({
    type: 'stats/set',
    payload: stats
  })
};

// TODO 6.5: 实现 Reducer
function flowReducer(
  state: AppState['flows'] = { items: [], loading: false, error: null, selectedId: null },
  action: Action
): AppState['flows'] {
  switch (action.type) {
    case 'flows/setFlows':
      return { ...state, items: action.payload, error: null };

    case 'flows/setLoading':
      return { ...state, loading: action.payload };

    case 'flows/setError':
      return { ...state, error: action.payload, loading: false };

    case 'flows/selectFlow':
      return { ...state, selectedId: action.payload };

    default:
      return state;
  }
}

function filterReducer(
  state: AppState['filters'] = { page: 1, pageSize: 20 },
  action: Action
): AppState['filters'] {
  switch (action.type) {
    case 'filters/set':
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

// TODO 6.6: 组合 Reducers
function combineReducers<S extends Record<string, any>>(
  reducers: { [K in keyof S]: Reducer<S[K]> }
): Reducer<S> {
  return (state: S, action: Action): S => {
    const newState = {} as S;

    for (const key in reducers) {
      newState[key] = reducers[key](state[key], action);
    }

    return newState;
  };
}

const rootReducer = combineReducers<AppState>({
  flows: flowReducer,
  filters: filterReducer,
  stats: (state = null, action) => {
    if (action.type === 'stats/set') {
      return action.payload;
    }
    return state;
  }
});

// TODO 6.7: 实现 Store
type Listener = () => void;

class Store<S> {
  private state: S;
  private listeners: Set<Listener> = new Set();

  constructor(
    private reducer: Reducer<S>,
    initialState?: S
  ) {
    this.state = initialState || this.reducer(undefined as any, { type: '@@INIT' });
  }

  // 获取当前状态
  getState(): S {
    return this.state;
  }

  // 派发 Action
  dispatch(action: Action): void {
    // TODO: 使用 reducer 更新状态
    this.state = this.reducer(this.state, action);
    // TODO: 通知所有监听器
    this.listeners.forEach(listener => listener());
  }

  // 订阅状态变化
  subscribe(listener: Listener): () => void {
    // TODO: 添加监听器
    this.listeners.add(listener);
    // TODO: 返回取消订阅函数
    return () => {
      this.listeners.delete(listener);
    };
  }
}

// TODO 6.8: 实现选择器
type Selector<S, R> = (state: S) => R;

// 创建记忆化选择器
function createSelector<S, R1, R>(
  selector1: Selector<S, R1>,
  combiner: (res1: R1) => R
): Selector<S, R>;

function createSelector<S, R1, R2, R>(
  selector1: Selector<S, R1>,
  selector2: Selector<S, R2>,
  combiner: (res1: R1, res2: R2) => R
): Selector<S, R>;

function createSelector(...args: any[]): any {
  const selectors = args.slice(0, -1);
  const combiner = args[args.length - 1];

  let lastArgs: any[] = [];
  let lastResult: any;

  return (state: any) => {
    const currentArgs = selectors.map(selector => selector(state));

    // 简单的相等性检查
    const argsChanged = currentArgs.some((arg, index) => arg !== lastArgs[index]);

    if (argsChanged) {
      lastArgs = currentArgs;
      lastResult = combiner(...currentArgs);
    }

    return lastResult;
  };
}

// 定义选择器
const selectFlows = (state: AppState) => state.flows.items;
const selectFilters = (state: AppState) => state.filters;
const selectLoading = (state: AppState) => state.flows.loading;

const selectFilteredFlows = createSelector(
  selectFlows,
  selectFilters,
  (flows, filters) => {
    // 根据过滤条件过滤流量
    return flows.filter(flow => {
      if (filters.protocol && flow.protocol !== filters.protocol) {
        return false;
      }
      if (filters.status && flow.status !== filters.status) {
        return false;
      }
      return true;
    });
  }
);

// 测试代码
const store = new Store(rootReducer);

// 订阅状态变化
store.subscribe(() => {
  console.log('State changed:', store.getState());
});

// 派发 Actions
store.dispatch(flowActions.setLoading(true));
store.dispatch(flowActions.setFlows([
  {
    id: "1",
    timestamp: Date.now(),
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
  }
]));
store.dispatch(flowActions.setLoading(false));

// 使用选择器
const filteredFlows = selectFilteredFlows(store.getState());
console.log('Filtered flows:', filteredFlows);
```

**学习要点**:
- 泛型 Reducer
- 函数重载
- 类型推断
- 高阶函数

---

## 7. 练习完成检查清单

每完成一个练习，在此打勾：

- [ ] **练习1**: IP 地址验证器
  - [ ] 定义类型
  - [ ] 实现验证函数
  - [ ] 实现类型守卫
  - [ ] 通过测试

- [ ] **练习2**: 流量数据过滤器
  - [ ] 实现过滤条件匹配
  - [ ] 实现链式过滤器
  - [ ] 实现聚合统计
  - [ ] 通过测试

- [ ] **练习3**: 事件总线系统
  - [ ] 定义事件类型
  - [ ] 实现订阅/发布
  - [ ] 实现一次性订阅
  - [ ] 通过测试

- [ ] **练习4**: 本地存储管理器
  - [ ] 实现基础存储
  - [ ] 实现缓存功能
  - [ ] 实现过期机制
  - [ ] 通过测试

- [ ] **练习5**: API 客户端
  - [ ] 实现 HTTP 方法
  - [ ] 实现超时和重试
  - [ ] 实现特定 API
  - [ ] 通过测试

- [ ] **练习6**: 状态管理器
  - [ ] 实现 Reducer
  - [ ] 实现 Store
  - [ ] 实现选择器
  - [ ] 通过测试

## 7. 测试

```typescript
// tests/flowService.test.ts
import { describe, it, expect, vi } from 'vitest';
import { flowService } from '@/services/flowService';
import type { NetworkFlow } from '@/types/network';

describe('FlowService', () => {
  it('should fetch flows successfully', async () => {
    const mockFlows: NetworkFlow[] = [
      {
        id: '1',
        timestamp: Date.now(),
        sourceIp: { address: '192.168.1.1', version: 4 },
        destIp: { address: '192.168.1.2', version: 4 },
        sourcePort: 8080,
        destPort: 443,
        protocol: 'HTTPS',
        direction: 'egress',
        status: 'allowed',
        bytesTransferred: 1024,
        packetsTransferred: 10,
        duration: 100
      }
    ];

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        success: true,
        data: { items: mockFlows, pagination: { page: 1, pageSize: 20, total: 1, totalPages: 1 } }
      })
    });

    const result = await flowService.getFlows({ page: 1, pageSize: 20 });

    expect(result.items).toEqual(mockFlows);
    expect(result.pagination.total).toBe(1);
  });
});
```

## 8. 总结

今天你学习了：
- ✅ 为实际项目设计类型系统
- ✅ 实现服务层和状态管理
- ✅ 创建实用工具函数
- ✅ 错误处理最佳实践
- ✅ 组件类型定义
- ✅ 测试类型化代码

## 9. 作业

1. 为 ebpf-based-microsegment 项目完善类型定义
2. 实现完整的流量监控模块
3. 添加单元测试
4. 创建类型文档

## 下一步
明天我们将学习 [第9天：最佳实践与优化](../day-09-best-practices/README.md)
