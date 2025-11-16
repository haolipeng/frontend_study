# 练习6：状态管理器

## 📚 练习概述

**难度**: ⭐⭐⭐⭐⭐ (高级)
**预计时间**: 60 分钟
**文件**: `06-state-manager.ts`

### 学习目标

通过本练习，你将学会：
- ✅ 实现 Flux/Redux 状态管理模式
- ✅ 使用 Reducer 函数处理状态更新
- ✅ 掌握函数重载
- ✅ 实现记忆化选择器（Memoized Selectors）
- ✅ 使用映射类型组合 Reducers

## 🎯 任务说明

### 背景

在复杂的 eBPF 微隔离项目中，应用状态分散在各个组件中会导致：

1. **状态不一致**: 多个组件持有相同数据的副本
2. **难以调试**: 状态变更路径不明确
3. **测试困难**: 状态逻辑与 UI 紧密耦合

Redux/Flux 模式提供了一种集中式、可预测的状态管理方案。本练习将帮助你从零实现一个简化版的 Redux。

### 功能需求

你需要实现以下功能：

1. **Action 和 ActionCreator**: 定义状态变更动作
2. **Reducer**: 纯函数处理状态更新
3. **Store**: 中央状态容器
4. **combineReducers**: 组合多个 Reducer
5. **Selector**: 派生状态计算
6. **记忆化**: 避免不必要的重复计算

## 📝 详细任务

### TODO 6.1: 定义 Action 类型

**任务**: 定义 `Action` 和 `ActionCreator` 类型

**实现**:
```typescript
// Action: 描述"发生了什么"
type Action<T = any> = {
  type: string;      // 动作类型（唯一标识）
  payload?: T;       // 携带的数据
};

// ActionCreator: 创建 Action 的函数
type ActionCreator<T = any> = (...args: any[]) => Action<T>;
```

**知识点**:
- **Action**: 是普通的 JavaScript 对象，必须有 `type` 字段
- **payload**: 可选的数据字段，携带变更所需的信息
- **ActionCreator**: 封装 Action 创建逻辑

**示例**:
```typescript
// 定义 Action Creator
const addFlow = (flow: NetworkFlow): Action<NetworkFlow> => ({
  type: 'flows/addFlow',
  payload: flow
});

// 使用
const action = addFlow({
  id: 'flow-1',
  protocol: 'HTTPS',
  // ...
});

console.log(action);
// { type: 'flows/addFlow', payload: { id: 'flow-1', ... } }
```

---

### TODO 6.2: 定义 Reducer 类型

**任务**: 定义 `Reducer` 函数类型

**实现**:
```typescript
// Reducer: (state, action) => newState
type Reducer<S> = (state: S, action: Action) => S;
```

**知识点**:
- **纯函数**: 相同输入总是返回相同输出
- **不可变性**: 不修改原 state，返回新对象
- **泛型**: `<S>` 表示状态类型

**Reducer 规则**:
```typescript
// ✓ 正确：返回新对象
function reducer(state: State, action: Action): State {
  return { ...state, count: state.count + 1 };
}

// ✗ 错误：直接修改
function badReducer(state: State, action: Action): State {
  state.count++;  // ✗ 不要修改原对象
  return state;
}
```

---

### TODO 6.3: 定义应用状态

**任务**: 定义 `AppState` 接口

**实现**:
```typescript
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
```

**知识点**:
- **嵌套结构**: 按功能模块组织状态
- **null 语义**: `error: string | null` 表示可能没有错误
- **可选 vs null**: `stats: FlowStats | null` 表示明确的空状态

---

### TODO 6.4: 创建 Action Creators

**任务**: 为流量管理创建 Action Creators

**实现**:
```typescript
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
```

**使用示例**:
```typescript
const action1 = flowActions.setLoading(true);
// { type: 'flows/setLoading', payload: true }

const action2 = flowActions.addFlow(newFlow);
// { type: 'flows/addFlow', payload: { ... } }
```

---

### TODO 6.5: 实现 Reducer

**任务**: 实现 `flowReducer` 处理流量状态

**实现**:

```typescript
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
      return {
        ...state,
        items: action.payload,
        error: null
      };

    case 'flows/setLoading':
      return {
        ...state,
        loading: action.payload
      };

    case 'flows/setError':
      return {
        ...state,
        error: action.payload,
        loading: false
      };

    case 'flows/selectFlow':
      return {
        ...state,
        selectedId: action.payload
      };

    case 'flows/addFlow':
      return {
        ...state,
        items: [action.payload, ...state.items]
      };

    case 'flows/removeFlow':
      return {
        ...state,
        items: state.items.filter(f => f.id !== action.payload)
      };

    default:
      return state;
  }
}
```

**知识点**:
- **默认参数**: 提供初始状态
- **展开操作符**: `...state` 创建浅拷贝
- **不可变更新**: 返回新对象，不修改原对象
- **switch 语句**: 根据 action.type 分发

**其他 Reducers**:

```typescript
function filterReducer(
  state: AppState['filters'] = { page: 1, pageSize: 20 },
  action: Action
): AppState['filters'] {
  switch (action.type) {
    case 'filters/set':
      return { ...state, ...action.payload };

    case 'filters/reset':
      return { page: 1, pageSize: 20 };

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
      return action.payload;

    case 'stats/clear':
      return null;

    default:
      return state;
  }
}
```

---

### TODO 6.6: 组合 Reducers

**任务**: 实现 `combineReducers` 函数

**思路**:
1. 接收 reducers 对象，键对应状态的键
2. 返回一个新 reducer，调用所有子 reducer
3. 组合结果到一个大状态对象

**实现**:

```typescript
function combineReducers<S extends Record<string, any>>(
  reducers: { [K in keyof S]: Reducer<S[K]> }
): Reducer<S> {
  return (state: S = {} as S, action: Action): S => {
    const nextState = {} as S;
    let hasChanged = false;

    // 对每个 reducer 调用
    for (const key in reducers) {
      const reducer = reducers[key];
      const previousStateForKey = state[key];
      const nextStateForKey = reducer(previousStateForKey, action);

      nextState[key] = nextStateForKey;

      // 检查状态是否变化
      hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
    }

    // 如果没有变化，返回原状态（保持引用相等）
    return hasChanged ? nextState : state;
  };
}
```

**知识点**:
- **映射类型**: `{ [K in keyof S]: Reducer<S[K]> }`
  - 对 S 的每个键 K，值类型是 `Reducer<S[K]>`
- **引用相等**: 如果状态未变，返回原对象，性能优化

**使用示例**:
```typescript
const rootReducer = combineReducers<AppState>({
  flows: flowReducer,
  filters: filterReducer,
  stats: statsReducer
});

// rootReducer 的类型自动推断为 Reducer<AppState>
```

---

### TODO 6.7: 实现 Store

**任务**: 实现 `Store` 类，管理状态和订阅

**实现**:

```typescript
type Listener = () => void;

class Store<S> {
  private state: S;
  private listeners: Set<Listener> = new Set();

  constructor(
    private reducer: Reducer<S>,
    initialState?: S
  ) {
    // 初始化状态：调用 reducer 获取初始状态
    this.state = initialState ?? reducer(undefined as any, { type: '@@INIT' });
  }

  // 获取当前状态
  getState(): S {
    return this.state;
  }

  // 派发 Action
  dispatch(action: Action): void {
    // 1. 调用 reducer 获取新状态
    this.state = this.reducer(this.state, action);

    // 2. 通知所有订阅者
    this.listeners.forEach(listener => listener());
  }

  // 订阅状态变化
  subscribe(listener: Listener): () => void {
    // 1. 添加监听器
    this.listeners.add(listener);

    // 2. 返回取消订阅函数
    return () => {
      this.listeners.delete(listener);
    };
  }
}
```

**知识点**:
- **Set**: 存储监听器，自动去重
- **闭包**: 返回的取消函数捕获 listener 引用
- **初始化**: 派发 `@@INIT` action 获取初始状态

**使用示例**:
```typescript
const store = new Store(rootReducer);

// 订阅状态变化
const unsubscribe = store.subscribe(() => {
  console.log('State changed:', store.getState());
});

// 派发 action
store.dispatch(flowActions.setLoading(true));
// 输出: State changed: { flows: { loading: true, ... }, ... }

// 取消订阅
unsubscribe();
```

---

### TODO 6.8: 实现记忆化选择器

**任务**: 实现 `createSelector` 函数，支持记忆化计算

**思路**:
1. 接收多个输入选择器和一个合并函数
2. 比较输入是否变化
3. 如果未变化，返回缓存结果

**类型定义**:

```typescript
type Selector<S, R> = (state: S) => R;

// 函数重载：支持 1-3 个输入选择器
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
```

**知识点**:
- **函数重载**: 同一函数名，不同参数签名
- **类型推断**: TypeScript 根据参数数量选择正确的重载

**实现**:

```typescript
function createSelector(...args: any[]): any {
  // 最后一个参数是合并函数
  const combiner = args[args.length - 1];
  // 前面的参数是输入选择器
  const selectors = args.slice(0, -1);

  // 缓存上次的参数和结果
  let lastArgs: any[] = [];
  let lastResult: any;

  return (state: any) => {
    // 1. 运行所有输入选择器
    const currentArgs = selectors.map(selector => selector(state));

    // 2. 检查参数是否变化
    const argsChanged = currentArgs.some(
      (arg, index) => arg !== lastArgs[index]
    );

    // 3. 如果未变化，返回缓存结果
    if (!argsChanged && lastArgs.length > 0) {
      return lastResult;
    }

    // 4. 重新计算
    lastArgs = currentArgs;
    lastResult = combiner(...currentArgs);

    return lastResult;
  };
}
```

**使用示例**:

```typescript
// 基础选择器
const selectFlows = (state: AppState) => state.flows.items;
const selectFilters = (state: AppState) => state.filters;

// 派生选择器：过滤流量
const selectFilteredFlows = createSelector(
  selectFlows,
  selectFilters,
  (flows, filters) => {
    let result = flows;

    if (filters.protocol) {
      result = result.filter(f => f.protocol === filters.protocol);
    }

    if (filters.status) {
      result = result.filter(f => f.status === filters.status);
    }

    return result;
  }
);

// 使用
const state = store.getState();
const filtered = selectFilteredFlows(state);

// 再次调用，如果 flows 和 filters 未变，直接返回缓存
const filtered2 = selectFilteredFlows(state);  // 使用缓存
console.log(filtered === filtered2);  // true（引用相等）
```

**更多选择器**:

```typescript
// 计算总字节数
const selectTotalBytes = createSelector(
  selectFlows,
  flows => flows.reduce((sum, f) => sum + f.bytesTransferred, 0)
);

// 选中的流量
const selectSelectedId = (state: AppState) => state.flows.selectedId;

const selectSelectedFlow = createSelector(
  selectFlows,
  selectSelectedId,
  (flows, selectedId) => {
    if (!selectedId) return null;
    return flows.find(f => f.id === selectedId) || null;
  }
);
```

---

## 🧪 测试

运行测试：
```bash
npx ts-node 06-state-manager.ts
```

**预期输出**:
```
===== 练习6：状态管理器 =====

初始状态: { flows: { items: [], loading: false, ... }, ... }

1. 设置加载状态...

[状态变更 #1]
  流量数: 0
  加载中: true
  错误: null
  过滤器: { page: 1, pageSize: 20 }

2. 添加流量数据...

[状态变更 #2]
  流量数: 3
  加载中: true
  错误: null
  过滤器: { page: 1, pageSize: 20 }

3. 停止加载...

[状态变更 #3]
  流量数: 3
  加载中: false
  错误: null
  过滤器: { page: 1, pageSize: 20 }

4. 设置过滤条件...

[状态变更 #4]
  流量数: 3
  加载中: false
  错误: null
  过滤器: { page: 1, pageSize: 20, protocol: 'HTTPS', status: 'allowed' }

5. 添加新流量...

[状态变更 #5]
  流量数: 4
  ...

6. 选择流量...

[状态变更 #6]
  ...

7. 使用选择器...
  过滤后的流量: 1
  流量总数: 4
  总字节数: 3840
  选中的流量: 1

8. 删除流量...

[状态变更 #7]
  ...

9. 重置过滤器...

[状态变更 #8]
  ...

✅ 测试完成！总共触发了 8 次状态变更
```

## 🎓 知识点总结

### 1. Flux/Redux 架构

```
┌─────────┐  dispatch   ┌─────────┐  调用   ┌─────────┐
│  View   │────────────>│  Store  │───────>│ Reducer │
└─────────┘             └─────────┘         └─────────┘
     ^                       │                    │
     │                       │                    │
     │    subscribe          │      返回新状态      │
     └───────────────────────┴────────────────────┘
```

**核心原则**:
- **单一数据源**: 整个应用只有一个 Store
- **状态只读**: 只能通过 dispatch action 改变
- **纯函数更新**: Reducer 必须是纯函数

### 2. 不可变更新模式

```typescript
// 对象更新
const newState = { ...state, count: state.count + 1 };

// 数组添加
const newArray = [...array, newItem];

// 数组删除
const newArray = array.filter(item => item.id !== removeId);

// 数组更新
const newArray = array.map(item =>
  item.id === updateId ? { ...item, name: newName } : item
);

// 嵌套对象更新
const newState = {
  ...state,
  user: {
    ...state.user,
    name: newName
  }
};
```

### 3. 函数重载

```typescript
// 定义重载签名
function add(a: number, b: number): number;
function add(a: string, b: string): string;

// 实现签名（包含所有重载）
function add(a: any, b: any): any {
  return a + b;
}

// 使用
const num = add(1, 2);        // number
const str = add('a', 'b');    // string
```

### 4. 映射类型

```typescript
// 基础映射
type Readonly<T> = {
  readonly [K in keyof T]: T[K];
};

// 可选映射
type Partial<T> = {
  [K in keyof T]?: T[K];
};

// 复杂映射
type Reducers<S> = {
  [K in keyof S]: (state: S[K], action: Action) => S[K];
};
```

### 5. 记忆化

```typescript
// 简单记忆化
function memoize<T>(fn: (...args: any[]) => T): (...args: any[]) => T {
  let lastArgs: any[];
  let lastResult: T;

  return (...args: any[]) => {
    if (argsEqual(args, lastArgs)) {
      return lastResult;
    }

    lastArgs = args;
    lastResult = fn(...args);
    return lastResult;
  };
}

function argsEqual(a: any[], b: any[]): boolean {
  if (!b) return false;
  return a.length === b.length && a.every((val, i) => val === b[i]);
}
```

## 🚀 扩展练习

完成基础练习后，可以尝试：

### 1. 中间件系统

```typescript
type Middleware<S> = (
  store: Store<S>
) => (
  next: (action: Action) => void
) => (
  action: Action
) => void;

// 日志中间件
const loggerMiddleware: Middleware<any> = store => next => action => {
  console.log('dispatching', action);
  const result = next(action);
  console.log('next state', store.getState());
  return result;
};

// 异步中间件（Thunk）
const thunkMiddleware: Middleware<any> = store => next => action => {
  if (typeof action === 'function') {
    return action(store.dispatch, store.getState);
  }
  return next(action);
};
```

### 2. 时间旅行调试

```typescript
class DevToolsStore<S> extends Store<S> {
  private history: S[] = [];
  private currentIndex = -1;

  dispatch(action: Action): void {
    super.dispatch(action);

    // 记录历史
    this.history = this.history.slice(0, this.currentIndex + 1);
    this.history.push(this.getState());
    this.currentIndex++;
  }

  undo(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.state = this.history[this.currentIndex];
      this.notifyListeners();
    }
  }

  redo(): void {
    if (this.currentIndex < this.history.length - 1) {
      this.currentIndex++;
      this.state = this.history[this.currentIndex];
      this.notifyListeners();
    }
  }
}
```

### 3. 持久化

```typescript
class PersistentStore<S> extends Store<S> {
  constructor(reducer: Reducer<S>, private storageKey: string) {
    // 从 localStorage 恢复状态
    const savedState = localStorage.getItem(storageKey);
    const initialState = savedState ? JSON.parse(savedState) : undefined;

    super(reducer, initialState);

    // 订阅状态变化，自动保存
    this.subscribe(() => {
      localStorage.setItem(storageKey, JSON.stringify(this.getState()));
    });
  }
}
```

### 4. 异步 Actions

```typescript
type ThunkAction<S> = (
  dispatch: (action: Action) => void,
  getState: () => S
) => Promise<void>;

// 异步加载流量
const loadFlows = (): ThunkAction<AppState> => {
  return async (dispatch, getState) => {
    dispatch(flowActions.setLoading(true));

    try {
      const response = await fetch('/api/flows');
      const flows = await response.json();
      dispatch(flowActions.setFlows(flows));
    } catch (error) {
      dispatch(flowActions.setError(error.message));
    } finally {
      dispatch(flowActions.setLoading(false));
    }
  };
};

// 使用
store.dispatch(loadFlows() as any);
```

## 💡 实际应用

### 在 eBPF 项目中的使用

```typescript
// 1. 初始化 Store
const store = new Store(rootReducer);

// 2. 连接 React 组件（假设使用 React）
function FlowList() {
  const [state, setState] = useState(store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setState(store.getState());
    });
    return unsubscribe;
  }, []);

  const flows = selectFilteredFlows(state);

  return (
    <div>
      {flows.map(flow => (
        <FlowItem key={flow.id} flow={flow} />
      ))}
    </div>
  );
}

// 3. 派发 Actions
function Dashboard() {
  async function loadData() {
    store.dispatch(flowActions.setLoading(true));

    try {
      const response = await fetch('/api/flows');
      const flows = await response.json();
      store.dispatch(flowActions.setFlows(flows));
    } catch (error) {
      store.dispatch(flowActions.setError(error.message));
    }
  }

  return <button onClick={loadData}>刷新</button>;
}

// 4. 使用选择器优化性能
const MemoizedStats = React.memo(() => {
  const state = useSelector((state: AppState) => state);
  const totalBytes = selectTotalBytes(state);  // 只在 flows 变化时重新计算

  return <div>总流量: {totalBytes} bytes</div>;
});
```

## 🔗 相关资源

- [Redux 官方文档](https://redux.js.org/)
- [Flux 架构](https://facebook.github.io/flux/)
- [Reselect (Selector 库)](https://github.com/reduxjs/reselect)
- [函数重载文档](https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads)

## ✅ 完成检查清单

- [ ] 定义了 Action 和 ActionCreator 类型
- [ ] 定义了 Reducer 类型
- [ ] 实现了 flowReducer, filterReducer, statsReducer
- [ ] 实现了 combineReducers 函数
- [ ] 实现了 Store 类（getState, dispatch, subscribe）
- [ ] 实现了 createSelector 函数（支持函数重载）
- [ ] 实现了记忆化逻辑
- [ ] 所有选择器正确工作
- [ ] 所有测试用例通过
- [ ] 理解了 Flux/Redux 架构和不可变更新

恭喜完成所有练习！返回 [练习索引](./INDEX.md) 查看学习路径建议！
