// ===== 练习6：状态管理器 =====
// 实现一个简单的类型安全的状态管理系统（类似 Redux）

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

  addFlow: (flow: NetworkFlow): Action<NetworkFlow> => ({
    type: 'flows/addFlow',
    payload: flow
  }),

  removeFlow: (id: string): Action<string> => ({
    type: 'flows/removeFlow',
    payload: id
  })
};

const filterActions = {
  setFilters: (
    filters: Partial<FlowQueryParams>
  ): Action<Partial<FlowQueryParams>> => ({
    type: 'filters/set',
    payload: filters
  }),

  resetFilters: (): Action => ({
    type: 'filters/reset'
  })
};

const statsActions = {
  setStats: (stats: FlowStats): Action<FlowStats> => ({
    type: 'stats/set',
    payload: stats
  }),

  clearStats: (): Action => ({
    type: 'stats/clear'
  })
};

// TODO 6.5: 实现 Reducer
function flowReducer(
  state: AppState['flows'] = {
    items: [],
    loading: false,
    error: null,
    selectedId: null
  },
  action: Action
): AppState['flows'] {
  switch (action.type) {
    case 'flows/setFlows':
      // 提示：设置流量列表，清除错误
      // 你的代码：
      return state;

    case 'flows/setLoading':
      // 提示：设置加载状态
      // 你的代码：
      return state;

    case 'flows/setError':
      // 提示：设置错误，停止加载
      // 你的代码：
      return state;

    case 'flows/selectFlow':
      // 提示：设置选中的流量 ID
      // 你的代码：
      return state;

    case 'flows/addFlow':
      // 提示：添加新流量到列表开头
      // 你的代码：
      return state;

    case 'flows/removeFlow':
      // 提示：从列表中移除指定流量
      // 你的代码：
      return state;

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
      // 提示：合并过滤条件
      // 你的代码：
      return state;

    case 'filters/reset':
      // 提示：重置为默认值
      // 你的代码：
      return state;

    default:
      return state;
  }
}

function statsReducer(
  state: AppState['stats'] = null,
  action: Action
): AppState['stats'] {
  switch (action.type) {
    case 'stats/set':
      // 你的代码：
      return state;

    case 'stats/clear':
      // 你的代码：
      return state;

    default:
      return state;
  }
}

// TODO 6.6: 组合 Reducers
function combineReducers<S extends Record<string, any>>(
  reducers: { [K in keyof S]: Reducer<S[K]> }
): Reducer<S> {
  return (state: S = {} as S, action: Action): S => {
    // 提示：
    // 1. 创建新状态对象
    // 2. 对每个 reducer 调用并收集结果
    // 3. 返回新状态

    // 你的代码：

    return state;
  };
}

const rootReducer = combineReducers<AppState>({
  flows: flowReducer,
  filters: filterReducer,
  stats: statsReducer
});

// TODO 6.7: 实现 Store
type Listener = () => void;

class Store<S> {
  private state: S;
  private listeners: Set<Listener> = new Set();

  constructor(private reducer: Reducer<S>, initialState?: S) {
    // 提示：初始化状态，如果没有提供则调用 reducer 获取初始状态
    // 你的代码：
    this.state = {} as S;
  }

  // 获取当前状态
  getState(): S {
    // 你的代码：
    return this.state;
  }

  // 派发 Action
  dispatch(action: Action): void {
    // 提示：
    // 1. 使用 reducer 更新状态
    // 2. 通知所有监听器

    // 你的代码：
  }

  // 订阅状态变化
  subscribe(listener: Listener): () => void {
    // 提示：
    // 1. 添加监听器
    // 2. 返回取消订阅函数

    // 你的代码：

    return () => {};
  }
}

// TODO 6.8: 实现选择器
type Selector<S, R> = (state: S) => R;

// 创建记忆化选择器（函数重载）
function createSelector<S, R1, R>(
  selector1: Selector<S, R1>,
  combiner: (res1: R1) => R
): Selector<S, R>;

function createSelector<S, R1, R2, R>(
  selector1: Selector<S, R1>,
  selector2: Selector<S, R2>,
  combiner: (res1: R1, res2: R2) => R
): Selector<S, R>;

function createSelector<S, R1, R2, R3, R>(
  selector1: Selector<S, R1>,
  selector2: Selector<S, R2>,
  selector3: Selector<S, R3>,
  combiner: (res1: R1, res2: R2, res3: R3) => R
): Selector<S, R>;

function createSelector(...args: any[]): any {
  const selectors = args.slice(0, -1);
  const combiner = args[args.length - 1];

  // 提示：
  // 1. 保存上次的参数和结果
  // 2. 比较参数是否变化
  // 3. 如果变化则重新计算，否则返回缓存结果

  let lastArgs: any[] = [];
  let lastResult: any;

  return (state: any) => {
    // 你的代码：

    return lastResult;
  };
}

// 定义基础选择器
const selectFlows = (state: AppState) => state.flows.items;
const selectFilters = (state: AppState) => state.filters;
const selectLoading = (state: AppState) => state.flows.loading;
const selectError = (state: AppState) => state.flows.error;
const selectSelectedId = (state: AppState) => state.flows.selectedId;

// 定义派生选择器
const selectFilteredFlows = createSelector(
  selectFlows,
  selectFilters,
  (flows, filters) => {
    // 提示：根据过滤条件过滤流量
    // 你的代码：
    return flows;
  }
);

const selectSelectedFlow = createSelector(
  selectFlows,
  selectSelectedId,
  (flows, selectedId) => {
    // 你的代码：
    return null;
  }
);

const selectFlowCount = createSelector(selectFlows, flows => flows.length);

const selectTotalBytes = createSelector(selectFlows, flows => {
  // 你的代码：
  return 0;
});

// ===== 测试代码 =====
console.log('\n===== 练习6：状态管理器 =====\n');

const store = new Store(rootReducer);

// 订阅状态变化
let changeCount = 0;
store.subscribe(() => {
  changeCount++;
  const state = store.getState();
  console.log(`\n[状态变更 #${changeCount}]`);
  console.log('  流量数:', state.flows.items.length);
  console.log('  加载中:', state.flows.loading);
  console.log('  错误:', state.flows.error);
  console.log('  过滤器:', state.filters);
});

console.log('初始状态:', store.getState());

console.log('\n1. 设置加载状态...');
store.dispatch(flowActions.setLoading(true));

console.log('\n2. 添加流量数据...');
store.dispatch(
  flowActions.setFlows([
    {
      id: '1',
      timestamp: Date.now(),
      protocol: 'HTTPS',
      status: 'allowed',
      bytesTransferred: 2048
    },
    {
      id: '2',
      timestamp: Date.now(),
      protocol: 'HTTP',
      status: 'allowed',
      bytesTransferred: 1024
    },
    {
      id: '3',
      timestamp: Date.now(),
      protocol: 'TCP',
      status: 'blocked',
      bytesTransferred: 512
    }
  ])
);

console.log('\n3. 停止加载...');
store.dispatch(flowActions.setLoading(false));

console.log('\n4. 设置过滤条件...');
store.dispatch(
  filterActions.setFilters({
    protocol: 'HTTPS',
    status: 'allowed'
  })
);

console.log('\n5. 添加新流量...');
store.dispatch(
  flowActions.addFlow({
    id: '4',
    timestamp: Date.now(),
    protocol: 'DNS',
    status: 'allowed',
    bytesTransferred: 256
  })
);

console.log('\n6. 选择流量...');
store.dispatch(flowActions.selectFlow('1'));

console.log('\n7. 使用选择器...');
const currentState = store.getState();
console.log('  过滤后的流量:', selectFilteredFlows(currentState).length);
console.log('  流量总数:', selectFlowCount(currentState));
console.log('  总字节数:', selectTotalBytes(currentState));
console.log('  选中的流量:', selectSelectedFlow(currentState)?.id);

console.log('\n8. 删除流量...');
store.dispatch(flowActions.removeFlow('2'));

console.log('\n9. 重置过滤器...');
store.dispatch(filterActions.resetFilters());

console.log('\n✅ 测试完成！总共触发了', changeCount, '次状态变更');

// ===== 参考答案在文件末尾 =====
/*
[参考答案请查看主 README.md 文档中的完整实现]
*/
