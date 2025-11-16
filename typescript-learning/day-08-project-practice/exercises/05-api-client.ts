// ===== 练习5：API 客户端 =====
// 实现一个类型安全的 HTTP 请求客户端

// 简化的类型定义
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

interface FlowQueryParams {
  page: number;
  pageSize: number;
  protocol?: Protocol;
  status?: FlowStatus;
}

interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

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
  constructor(
    private baseUrl: string,
    private defaultOptions: RequestOptions = {}
  ) {}

  private async request<T>(
    method: HttpMethod,
    url: string,
    data?: any,
    options: RequestOptions = {}
  ): Promise<T> {
    const fullUrl = `${this.baseUrl}${url}`;
    const mergedOptions = { ...this.defaultOptions, ...options };

    // 提示：实现 fetch 请求
    // 1. 创建 AbortController 处理超时
    // 2. 设置超时定时器
    // 3. 发送请求
    // 4. 处理响应
    // 5. 实现重试逻辑（可选）

    // 你的代码：

    throw new Error('Not implemented');
  }

  async get<T>(url: string, options?: RequestOptions): Promise<T> {
    // 提示：调用 request 方法，使用 GET
    // 你的代码：
    return this.request<T>('GET', url, undefined, options);
  }

  async post<T, D = any>(
    url: string,
    data: D,
    options?: RequestOptions
  ): Promise<T> {
    // 提示：调用 request 方法，使用 POST
    // 你的代码：
    return this.request<T>('POST', url, data, options);
  }

  async put<T, D = any>(
    url: string,
    data: D,
    options?: RequestOptions
  ): Promise<T> {
    // 你的代码：
    return this.request<T>('PUT', url, data, options);
  }

  async delete<T>(url: string, options?: RequestOptions): Promise<T> {
    // 你的代码：
    return this.request<T>('DELETE', url, undefined, options);
  }

  async patch<T, D = any>(
    url: string,
    data: D,
    options?: RequestOptions
  ): Promise<T> {
    // 你的代码：
    return this.request<T>('PATCH', url, data, options);
  }
}

// TODO 5.3: 实现特定 API 客户端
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
    // 提示：
    // 1. 将 params 转换为查询字符串
    // 2. 调用 http.get

    // 你的代码：
    throw new Error('Not implemented');
  }

  // 获取单个流量
  async getFlowById(id: string): Promise<ApiResponse<NetworkFlow>> {
    // 你的代码：
    throw new Error('Not implemented');
  }

  // 获取统计数据
  async getStats(params: {
    startTime?: number;
    endTime?: number;
  }): Promise<ApiResponse<FlowStats>> {
    // 你的代码：
    throw new Error('Not implemented');
  }

  // 删除流量记录
  async deleteFlow(id: string): Promise<ApiResponse<void>> {
    // 你的代码：
    throw new Error('Not implemented');
  }

  // 批量删除
  async batchDeleteFlows(ids: string[]): Promise<ApiResponse<void>> {
    // 你的代码：
    throw new Error('Not implemented');
  }
}

// TODO 5.4: 添加拦截器功能
type RequestInterceptor = (
  config: RequestOptions
) => RequestOptions | Promise<RequestOptions>;

type ResponseInterceptor<T = any> = (response: T) => T | Promise<T>;

class ApiClientWithInterceptors extends HttpClient {
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];

  // 添加请求拦截器
  addRequestInterceptor(interceptor: RequestInterceptor): void {
    // 提示：添加到拦截器数组
    // 你的代码：
  }

  // 添加响应拦截器
  addResponseInterceptor(interceptor: ResponseInterceptor): void {
    // 你的代码：
  }

  // 应用请求拦截器
  protected async applyRequestInterceptors(
    options: RequestOptions
  ): Promise<RequestOptions> {
    // 提示：依次应用所有请求拦截器
    // 你的代码：
    return options;
  }

  // 应用响应拦截器
  protected async applyResponseInterceptors<T>(response: T): Promise<T> {
    // 提示：依次应用所有响应拦截器
    // 你的代码：
    return response;
  }
}

// TODO 5.5: 模拟 API 响应（用于测试）
class MockFlowApiClient extends FlowApiClient {
  private mockFlows: NetworkFlow[] = [
    {
      id: 'flow-1',
      timestamp: Date.now() - 1000,
      protocol: 'HTTPS',
      status: 'allowed',
      bytesTransferred: 2048
    },
    {
      id: 'flow-2',
      timestamp: Date.now() - 2000,
      protocol: 'HTTP',
      status: 'allowed',
      bytesTransferred: 1024
    },
    {
      id: 'flow-3',
      timestamp: Date.now() - 3000,
      protocol: 'TCP',
      status: 'blocked',
      bytesTransferred: 512
    }
  ];

  async getFlows(
    params: FlowQueryParams
  ): Promise<ApiResponse<PaginatedResponse<NetworkFlow>>> {
    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 100));

    // 过滤数据
    let filtered = [...this.mockFlows];
    if (params.protocol) {
      filtered = filtered.filter(f => f.protocol === params.protocol);
    }
    if (params.status) {
      filtered = filtered.filter(f => f.status === params.status);
    }

    // 分页
    const start = (params.page - 1) * params.pageSize;
    const end = start + params.pageSize;
    const items = filtered.slice(start, end);

    return {
      success: true,
      data: {
        items,
        pagination: {
          page: params.page,
          pageSize: params.pageSize,
          total: filtered.length,
          totalPages: Math.ceil(filtered.length / params.pageSize)
        }
      },
      timestamp: Date.now()
    };
  }

  async getFlowById(id: string): Promise<ApiResponse<NetworkFlow>> {
    await new Promise(resolve => setTimeout(resolve, 100));

    const flow = this.mockFlows.find(f => f.id === id);
    if (!flow) {
      throw new Error(`Flow ${id} not found`);
    }

    return {
      success: true,
      data: flow,
      timestamp: Date.now()
    };
  }

  async getStats(params: {
    startTime?: number;
    endTime?: number;
  }): Promise<ApiResponse<FlowStats>> {
    await new Promise(resolve => setTimeout(resolve, 100));

    const stats: FlowStats = {
      totalFlows: this.mockFlows.length,
      totalBytes: this.mockFlows.reduce(
        (sum, f) => sum + f.bytesTransferred,
        0
      ),
      byProtocol: this.mockFlows.reduce((acc, f) => {
        acc[f.protocol] = (acc[f.protocol] || 0) + 1;
        return acc;
      }, {} as Record<Protocol, number>)
    };

    return {
      success: true,
      data: stats,
      timestamp: Date.now()
    };
  }
}

// ===== 测试代码 =====
console.log('\n===== 练习5：API 客户端 =====\n');

const flowApi = new MockFlowApiClient('http://localhost:3000/api');

async function runTests() {
  try {
    console.log('1. 获取流量列表...');
    const flowsResponse = await flowApi.getFlows({
      page: 1,
      pageSize: 10
    });

    if (flowsResponse.success) {
      console.log('   ✓ 成功获取', flowsResponse.data.items.length, '条流量');
      flowsResponse.data.items.forEach(flow => {
        console.log(
          `     - ${flow.id}: ${flow.protocol}, ${flow.bytesTransferred} bytes`
        );
      });
    }

    console.log('\n2. 获取单个流量...');
    const flowResponse = await flowApi.getFlowById('flow-1');
    if (flowResponse.success) {
      const flow = flowResponse.data;
      console.log('   ✓ 获取流量:', flow.id);
      console.log('     协议:', flow.protocol);
      console.log('     状态:', flow.status);
      console.log('     字节数:', flow.bytesTransferred);
    }

    console.log('\n3. 获取统计数据...');
    const statsResponse = await flowApi.getStats({});
    if (statsResponse.success) {
      const stats = statsResponse.data;
      console.log('   ✓ 总流量数:', stats.totalFlows);
      console.log('   ✓ 总字节数:', stats.totalBytes);
      console.log('   ✓ 按协议:', stats.byProtocol);
    }

    console.log('\n4. 过滤查询（仅 HTTPS）...');
    const httpsFlows = await flowApi.getFlows({
      page: 1,
      pageSize: 10,
      protocol: 'HTTPS'
    });
    if (httpsFlows.success) {
      console.log('   ✓ HTTPS 流量数:', httpsFlows.data.items.length);
    }

    console.log('\n5. 测试错误处理...');
    try {
      await flowApi.getFlowById('nonexistent');
    } catch (error) {
      console.log('   ✓ 正确捕获错误:', (error as Error).message);
    }

    console.log('\n✅ 所有测试完成！');
  } catch (error) {
    console.error('❌ 测试失败:', error);
  }
}

runTests();

// ===== 参考答案 =====
/*
class HttpClient {
  constructor(
    private baseUrl: string,
    private defaultOptions: RequestOptions = {}
  ) {}

  private async request<T>(
    method: HttpMethod,
    url: string,
    data?: any,
    options: RequestOptions = {}
  ): Promise<T> {
    const fullUrl = `${this.baseUrl}${url}`;
    const mergedOptions = { ...this.defaultOptions, ...options };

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
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      throw error;
    }
  }

  async get<T>(url: string, options?: RequestOptions): Promise<T> {
    return this.request<T>('GET', url, undefined, options);
  }

  async post<T, D = any>(
    url: string,
    data: D,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>('POST', url, data, options);
  }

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
}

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

  async getFlows(
    params: FlowQueryParams
  ): Promise<ApiResponse<PaginatedResponse<NetworkFlow>>> {
    const queryString = new URLSearchParams(params as any).toString();
    return this.http.get<ApiResponse<PaginatedResponse<NetworkFlow>>>(
      `/flows?${queryString}`
    );
  }

  async getFlowById(id: string): Promise<ApiResponse<NetworkFlow>> {
    return this.http.get<ApiResponse<NetworkFlow>>(`/flows/${id}`);
  }

  async getStats(params: {
    startTime?: number;
    endTime?: number;
  }): Promise<ApiResponse<FlowStats>> {
    const queryString = new URLSearchParams(params as any).toString();
    return this.http.get<ApiResponse<FlowStats>>(`/flows/stats?${queryString}`);
  }

  async deleteFlow(id: string): Promise<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`/flows/${id}`);
  }

  async batchDeleteFlows(ids: string[]): Promise<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>, { ids: string[] }>(
      '/flows/batch-delete',
      { ids }
    );
  }
}
*/
