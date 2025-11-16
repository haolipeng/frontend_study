# 练习5：API 客户端

## 📚 练习概述

**难度**: ⭐⭐⭐⭐☆ (中高级)
**预计时间**: 60 分钟
**文件**: `05-api-client.ts`

### 学习目标

通过本练习，你将学会：
- ✅ 使用 `Promise<T>` 处理异步操作
- ✅ 掌握 `async/await` 语法
- ✅ 实现泛型 HTTP 方法
- ✅ 处理请求超时和错误
- ✅ 实现拦截器模式

## 🎯 任务说明

### 背景

在 eBPF 微隔离项目中，前端需要与后端 API 进行通信：获取流量数据、提交策略配置、查询统计信息等。虽然可以直接使用 `fetch` API，但存在以下问题：

1. **代码重复**: 每次都要写相同的请求头、错误处理
2. **类型不安全**: 响应数据类型需要手动断言
3. **功能缺失**: 没有超时、重试、拦截器等功能

本练习将帮助你创建一个类型安全、功能完善的 HTTP 客户端。

### 功能需求

你需要实现以下功能：

1. **基础 HTTP 方法**: GET, POST, PUT, DELETE, PATCH
2. **类型安全响应**: 自动推断响应数据类型
3. **请求配置**: 超时、Headers、重试
4. **错误处理**: 统一的错误处理机制
5. **特定 API 客户端**: 封装业务逻辑
6. **拦截器**: 请求/响应拦截器（可选）

## 📝 详细任务

### TODO 5.1: 定义请求和响应类型

**任务**: 定义 HTTP 相关的类型定义

**实现**:
```typescript
// HTTP 方法
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

// 请求选项
interface RequestOptions {
  headers?: Record<string, string>;  // 请求头
  timeout?: number;                  // 超时时间（毫秒）
  retries?: number;                  // 重试次数
}

// API 成功响应
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: number;
}

// API 错误响应
interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: number;
}
```

**知识点**:
- **泛型接口**: `ApiResponse<T>` 可以适配任何数据类型
- **可选属性**: `headers?` 表示可以不提供
- **Record**: `Record<string, string>` 表示字符串键值对对象

---

### TODO 5.2: 实现 HttpClient 类

**任务**: 实现基础 HTTP 客户端

#### 构造函数

```typescript
class HttpClient {
  constructor(
    private baseUrl: string,
    private defaultOptions: RequestOptions = {}
  ) {}
}
```

#### 核心 request 方法

```typescript
private async request<T>(
  method: HttpMethod,
  url: string,
  data?: any,
  options: RequestOptions = {}
): Promise<T> {
  const fullUrl = `${this.baseUrl}${url}`;
  const mergedOptions = { ...this.defaultOptions, ...options };

  // 1. 创建 AbortController 处理超时
  const controller = new AbortController();
  const timeout = mergedOptions.timeout || 5000;

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeout);

  try {
    // 2. 发送请求
    const response = await fetch(fullUrl, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...mergedOptions.headers
      },
      body: data ? JSON.stringify(data) : undefined,
      signal: controller.signal
    });

    // 3. 清除超时定时器
    clearTimeout(timeoutId);

    // 4. 检查响应状态
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    // 5. 解析 JSON 响应
    return await response.json();
  } catch (error) {
    // 6. 错误处理
    clearTimeout(timeoutId);

    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timeout');
    }

    throw error;
  }
}
```

**知识点**:
- **async/await**: 简化异步代码
- **Promise<T>**: 返回类型是 Promise，resolve 值为 T
- **AbortController**: 用于取消 fetch 请求
- **setTimeout**: 设置超时
- **try-catch**: 捕获异步错误

**解释**:
- `controller.abort()`: 中止请求
- `signal`: 将 abort 信号传递给 fetch
- `response.ok`: 检查状态码是否在 200-299 范围
- `response.json()`: 异步解析 JSON

---

### TODO 5.3: 实现 HTTP 方法

**任务**: 实现 GET, POST, PUT, DELETE, PATCH 方法

#### GET 方法

```typescript
async get<T>(url: string, options?: RequestOptions): Promise<T> {
  return this.request<T>('GET', url, undefined, options);
}
```

**使用示例**:
```typescript
interface User {
  id: string;
  name: string;
}

const user = await http.get<User>('/users/123');
// user 的类型是 User
console.log(user.name);  // ✓ 类型安全
```

#### POST 方法

```typescript
async post<T, D = any>(
  url: string,
  data: D,
  options?: RequestOptions
): Promise<T> {
  return this.request<T>('POST', url, data, options);
}
```

**解释**:
- `<T, D = any>`: 两个泛型参数
  - `T`: 响应数据类型
  - `D`: 请求数据类型（默认 any）

**使用示例**:
```typescript
interface CreateUserRequest {
  name: string;
  email: string;
}

interface CreateUserResponse {
  id: string;
  name: string;
  email: string;
}

const newUser = await http.post<CreateUserResponse, CreateUserRequest>(
  '/users',
  {
    name: 'Alice',
    email: 'alice@example.com'
  }
);
```

#### PUT, DELETE, PATCH 方法

```typescript
async put<T, D = any>(
  url: string,
  data: D,
  options?: RequestOptions
): Promise<T> {
  return this.request<T>('PUT', url, data, options);
}

async delete<T>(url: string, options?: RequestOptions): Promise<T> {
  return this.request<T>('DELETE', url, undefined, options);
}

async patch<T, D = any>(
  url: string,
  data: D,
  options?: RequestOptions
): Promise<T> {
  return this.request<T>('PATCH', url, data, options);
}
```

---

### TODO 5.4: 实现业务 API 客户端

**任务**: 创建 `FlowApiClient` 封装流量相关 API

**实现**:

```typescript
class FlowApiClient {
  private http: HttpClient;

  constructor(baseUrl: string) {
    this.http = new HttpClient(baseUrl, {
      headers: {
        'Authorization': 'Bearer YOUR_TOKEN',
        'Content-Type': 'application/json'
      },
      timeout: 10000
    });
  }

  // 获取流量列表
  async getFlows(
    params: FlowQueryParams
  ): Promise<ApiResponse<PaginatedResponse<NetworkFlow>>> {
    // 1. 将参数转换为查询字符串
    const queryString = new URLSearchParams(params as any).toString();

    // 2. 发送请求
    return this.http.get<ApiResponse<PaginatedResponse<NetworkFlow>>>(
      `/flows?${queryString}`
    );
  }

  // 获取单个流量
  async getFlowById(id: string): Promise<ApiResponse<NetworkFlow>> {
    return this.http.get<ApiResponse<NetworkFlow>>(`/flows/${id}`);
  }

  // 获取统计数据
  async getStats(params: {
    startTime?: number;
    endTime?: number;
  }): Promise<ApiResponse<FlowStats>> {
    const queryString = new URLSearchParams(params as any).toString();
    return this.http.get<ApiResponse<FlowStats>>(
      `/flows/stats?${queryString}`
    );
  }

  // 删除流量记录
  async deleteFlow(id: string): Promise<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`/flows/${id}`);
  }

  // 批量删除
  async batchDeleteFlows(ids: string[]): Promise<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>, { ids: string[] }>(
      '/flows/batch-delete',
      { ids }
    );
  }
}
```

**知识点**:
- **URLSearchParams**: 构建查询字符串
  ```typescript
  const params = new URLSearchParams({ page: '1', size: '10' });
  params.toString();  // "page=1&size=10"
  ```
- **封装**: 隐藏 HTTP 细节，暴露业务方法

**使用示例**:
```typescript
const flowApi = new FlowApiClient('http://localhost:3000/api');

// 获取流量列表
const response = await flowApi.getFlows({
  page: 1,
  pageSize: 20,
  protocol: 'HTTPS'
});

if (response.success) {
  const flows = response.data.items;
  flows.forEach(flow => {
    console.log(flow.id, flow.protocol);
  });
}
```

---

### TODO 5.5: 实现拦截器

**任务**: 添加请求和响应拦截器（可选高级功能）

**思路**:
1. 定义拦截器类型
2. 维护拦截器数组
3. 在请求前/后依次执行拦截器

**实现**:

#### 拦截器类型

```typescript
type RequestInterceptor = (
  config: RequestOptions
) => RequestOptions | Promise<RequestOptions>;

type ResponseInterceptor<T = any> = (
  response: T
) => T | Promise<T>;
```

#### 拦截器管理

```typescript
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

  // 应用请求拦截器
  protected async applyRequestInterceptors(
    options: RequestOptions
  ): Promise<RequestOptions> {
    let config = options;

    for (const interceptor of this.requestInterceptors) {
      config = await interceptor(config);
    }

    return config;
  }

  // 应用响应拦截器
  protected async applyResponseInterceptors<T>(
    response: T
  ): Promise<T> {
    let data = response;

    for (const interceptor of this.responseInterceptors) {
      data = await interceptor(data);
    }

    return data;
  }
}
```

**使用示例**:
```typescript
const client = new ApiClientWithInterceptors('http://api.example.com');

// 请求拦截器：添加时间戳
client.addRequestInterceptor(config => {
  if (!config.headers) config.headers = {};
  config.headers['X-Request-Time'] = Date.now().toString();
  return config;
});

// 响应拦截器：记录日志
client.addResponseInterceptor(response => {
  console.log('Response received:', response);
  return response;
});

// 响应拦截器：刷新 Token
client.addResponseInterceptor(async (response: any) => {
  if (response.error?.code === 'TOKEN_EXPIRED') {
    await refreshToken();
    // 重新发起请求
  }
  return response;
});
```

---

## 🧪 测试

运行测试：
```bash
npx ts-node 05-api-client.ts
```

**预期输出**:
```
===== 练习5：API 客户端 =====

1. 获取流量列表...
   ✓ 成功获取 3 条流量
     - flow-1: HTTPS, 2048 bytes
     - flow-2: HTTP, 1024 bytes
     - flow-3: TCP, 512 bytes

2. 获取单个流量...
   ✓ 获取流量: flow-1
     协议: HTTPS
     状态: allowed
     字节数: 2048

3. 获取统计数据...
   ✓ 总流量数: 3
   ✓ 总字节数: 3584
   ✓ 按协议: { HTTPS: 1, HTTP: 1, TCP: 1 }

4. 过滤查询（仅 HTTPS）...
   ✓ HTTPS 流量数: 1

5. 测试错误处理...
   ✓ 正确捕获错误: Flow nonexistent not found

✅ 所有测试完成！
```

## 🎓 知识点总结

### 1. async/await

```typescript
// Promise 写法
function fetchUser(): Promise<User> {
  return fetch('/user')
    .then(res => res.json())
    .then(data => data as User);
}

// async/await 写法（更简洁）
async function fetchUser(): Promise<User> {
  const res = await fetch('/user');
  const data = await res.json();
  return data as User;
}
```

### 2. 泛型函数

```typescript
// 单泛型
async function get<T>(url: string): Promise<T> {
  const res = await fetch(url);
  return res.json();
}

// 多泛型
async function post<TResponse, TRequest>(
  url: string,
  data: TRequest
): Promise<TResponse> {
  const res = await fetch(url, {
    method: 'POST',
    body: JSON.stringify(data)
  });
  return res.json();
}
```

### 3. AbortController

```typescript
const controller = new AbortController();

// 5秒后中止
setTimeout(() => controller.abort(), 5000);

try {
  const res = await fetch('/api', {
    signal: controller.signal
  });
} catch (error) {
  if (error.name === 'AbortError') {
    console.log('Request was aborted');
  }
}
```

### 4. URLSearchParams

```typescript
// 构建查询字符串
const params = new URLSearchParams({
  page: '1',
  size: '20',
  sort: 'desc'
});

console.log(params.toString());
// "page=1&size=20&sort=desc"

// 从对象创建
const obj = { name: 'Alice', age: '30' };
const params2 = new URLSearchParams(obj);
```

### 5. 类型守卫

```typescript
interface SuccessResponse {
  success: true;
  data: any;
}

interface ErrorResponse {
  success: false;
  error: string;
}

type ApiResponse = SuccessResponse | ErrorResponse;

function isSuccess(res: ApiResponse): res is SuccessResponse {
  return res.success === true;
}

const res: ApiResponse = await fetch('/api');
if (isSuccess(res)) {
  console.log(res.data);  // ✓ TypeScript 知道这里有 data
} else {
  console.log(res.error);  // ✓ TypeScript 知道这里有 error
}
```

## 🚀 扩展练习

完成基础练习后，可以尝试：

### 1. 请求重试

```typescript
class HttpClient {
  private async requestWithRetry<T>(
    method: HttpMethod,
    url: string,
    data?: any,
    options: RequestOptions = {},
    retries: number = 3
  ): Promise<T> {
    for (let i = 0; i < retries; i++) {
      try {
        return await this.request<T>(method, url, data, options);
      } catch (error) {
        if (i === retries - 1) throw error;
        // 等待后重试（指数退避）
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
      }
    }
    throw new Error('All retries failed');
  }
}
```

### 2. 请求缓存

```typescript
class CachedHttpClient extends HttpClient {
  private cache = new Map<string, { data: any; expiry: number }>();

  async get<T>(url: string, options?: RequestOptions & { cache?: number }): Promise<T> {
    const cached = this.cache.get(url);
    if (cached && Date.now() < cached.expiry) {
      return cached.data;
    }

    const data = await super.get<T>(url, options);

    if (options?.cache) {
      this.cache.set(url, {
        data,
        expiry: Date.now() + options.cache
      });
    }

    return data;
  }
}
```

### 3. 请求队列

```typescript
class QueuedHttpClient extends HttpClient {
  private queue: Array<() => Promise<any>> = [];
  private maxConcurrent = 5;
  private running = 0;

  async request<T>(...args: any[]): Promise<T> {
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          const result = await super.request<T>(...args);
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });

      this.processQueue();
    });
  }

  private async processQueue() {
    while (this.running < this.maxConcurrent && this.queue.length > 0) {
      const task = this.queue.shift()!;
      this.running++;
      task().finally(() => {
        this.running--;
        this.processQueue();
      });
    }
  }
}
```

### 4. GraphQL 客户端

```typescript
class GraphQLClient {
  constructor(private endpoint: string) {}

  async query<T>(
    query: string,
    variables?: Record<string, any>
  ): Promise<T> {
    const res = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables })
    });

    const { data, errors } = await res.json();
    if (errors) throw new Error(errors[0].message);
    return data;
  }
}
```

## 💡 实际应用

### 在 eBPF 项目中的使用

```typescript
// 1. 创建 API 客户端实例
const flowApi = new FlowApiClient('http://localhost:3000/api');

// 2. 仪表板：加载流量数据
class Dashboard {
  async loadFlows(page: number = 1): Promise<void> {
    try {
      const response = await flowApi.getFlows({
        page,
        pageSize: 20
      });

      if (response.success) {
        this.renderFlows(response.data.items);
        this.renderPagination(response.data.pagination);
      }
    } catch (error) {
      this.showError('加载流量失败', error);
    }
  }

  async loadStats(): Promise<void> {
    const response = await flowApi.getStats({
      startTime: Date.now() - 3600000  // 最近1小时
    });

    if (response.success) {
      this.renderStats(response.data);
    }
  }
}

// 3. 流量详情：获取单个流量
class FlowDetail {
  async load(id: string): Promise<void> {
    try {
      const response = await flowApi.getFlowById(id);

      if (response.success) {
        this.renderFlow(response.data);
      }
    } catch (error) {
      if (error.message.includes('404')) {
        this.showNotFound();
      } else {
        this.showError(error);
      }
    }
  }
}

// 4. 批量操作：删除多个流量
class FlowManager {
  async deleteSelected(ids: string[]): Promise<void> {
    if (!confirm(`确定要删除 ${ids.length} 条流量记录吗？`)) {
      return;
    }

    try {
      const response = await flowApi.batchDeleteFlows(ids);

      if (response.success) {
        this.showSuccess(`已删除 ${ids.length} 条记录`);
        this.refreshList();
      }
    } catch (error) {
      this.showError('删除失败', error);
    }
  }
}

// 5. 实时更新：轮询
class RealtimeMonitor {
  private timer?: number;

  start(): void {
    this.timer = window.setInterval(async () => {
      const response = await flowApi.getFlows({ page: 1, pageSize: 10 });
      if (response.success) {
        this.updateFlows(response.data.items);
      }
    }, 5000);  // 每5秒刷新
  }

  stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
}

// 6. 错误处理：全局拦截器
class App {
  private api: ApiClientWithInterceptors;

  constructor() {
    this.api = new ApiClientWithInterceptors('http://localhost:3000/api');

    // 添加认证拦截器
    this.api.addRequestInterceptor(config => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        if (!config.headers) config.headers = {};
        config.headers['Authorization'] = `Bearer ${token}`;
      }
      return config;
    });

    // 添加错误处理拦截器
    this.api.addResponseInterceptor((response: ApiResponse<any>) => {
      if (!response.success) {
        // 全局错误提示
        this.showToast(response.error.message, 'error');

        // 特殊错误处理
        if (response.error.code === 'UNAUTHORIZED') {
          this.redirectToLogin();
        }
      }
      return response;
    });
  }
}
```

## 🔗 相关资源

- [Fetch API 文档](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [TypeScript async/await](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-7.html#asyncawait)
- [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
- [URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)

## ✅ 完成检查清单

- [ ] 定义了 HTTP 方法和请求选项类型
- [ ] 实现了 HttpClient 的 request 方法
- [ ] 实现了 GET, POST, PUT, DELETE, PATCH 方法
- [ ] 实现了超时和 AbortController
- [ ] 实现了 FlowApiClient 业务客户端
- [ ] 所有方法都有正确的泛型类型
- [ ] 实现了错误处理机制
- [ ] 所有测试用例通过
- [ ] 理解了 async/await 和 Promise
- [ ] 理解了泛型在 API 客户端中的应用

完成后，继续 [练习6：状态管理器](./06-state-manager.md)！
