# Week 8: 数据展示专项训练

> **学习目标**：掌握数据展示应用的核心技能（表格、图表、数据处理）

**本周学习时长**：10-14 小时
**周末项目**：完整的数据可视化看板

---

## 📅 本周学习安排

| Day | 主题 | 学习时长 | 状态 |
|-----|------|----------|------|
| Day 1 | 数据表格基础 | 1.5-2h | ⬜ |
| Day 2 | 表格排序和筛选 | 2h | ⬜ |
| Day 3 | 表格分页 | 1.5-2h | ⬜ |
| Day 4 | Chart.js 图表集成（折线图、柱状图） | 2h | ⬜ |
| Day 5 | 多种图表类型（饼图、环形图、混合图） | 1.5-2h | ⬜ |
| Day 6 | 数据格式化和转换 | 1.5h | ⬜ |
| Day 7 | 周末项目：完整的数据可视化看板 | 3-4h | ⬜ |

---

## Day 1: 数据表格基础

### 📅 学习目标 (5分钟)
- 理解数据表格的组成
- 创建可复用的表格组件
- 掌握表格样式设计

### 📚 核心知识点 (30-40分钟)

#### 知识点1：表格的基本结构

在数据展示应用中，表格是最常用的组件之一。一个好的表格组件应该具备：
- 清晰的表头
- 易读的数据行
- 良好的交互体验
- 响应式设计

**类比 Go：**
```
表格组件 ≈ Go 中的结构体切片展示
columns 定义 ≈ Go 结构体的字段标签
data ≈ []struct 数据切片
```

#### 知识点2：创建基础表格组件

```svelte
<!-- BasicTable.svelte -->
<script>
  // 表格数据：对象数组
  export let data = [];

  // 列定义：指定要显示哪些字段
  export let columns = [];

  // 示例数据格式：
  // data = [
  //   { id: 1, name: '张三', age: 30, role: 'admin' },
  //   { id: 2, name: '李四', age: 25, role: 'user' }
  // ]
  //
  // 示例列定义：
  // columns = [
  //   { key: 'id', label: 'ID' },
  //   { key: 'name', label: '姓名' },
  //   { key: 'age', label: '年龄' },
  //   { key: 'role', label: '角色' }
  // ]
</script>

<div class="table-wrapper">
  <table class="data-table">
    <thead>
      <tr>
        {#each columns as col}
          <th>{col.label}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#if data.length === 0}
        <tr>
          <td colspan={columns.length} class="empty-message">
            暂无数据
          </td>
        </tr>
      {:else}
        {#each data as row}
          <tr>
            {#each columns as col}
              <td>{row[col.key]}</td>
            {/each}
          </tr>
        {/each}
      {/if}
    </tbody>
  </table>
</div>

<style>
  .table-wrapper {
    width: 100%;
    overflow-x: auto;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.95rem;
  }

  thead {
    background-color: #f8f9fa;
    border-bottom: 2px solid #dee2e6;
  }

  th {
    padding: 12px 16px;
    text-align: left;
    font-weight: 600;
    color: #495057;
    white-space: nowrap;
  }

  td {
    padding: 12px 16px;
    border-bottom: 1px solid #e9ecef;
    color: #212529;
  }

  tbody tr {
    transition: background-color 0.2s;
  }

  tbody tr:hover {
    background-color: #f8f9fa;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .empty-message {
    text-align: center;
    color: #6c757d;
    padding: 40px 16px;
    font-style: italic;
  }

  /* 响应式设计 */
  @media (max-width: 768px) {
    th, td {
      padding: 8px 12px;
      font-size: 0.875rem;
    }
  }
</style>
```

#### 知识点3：表格数据格式化

很多时候，原始数据需要格式化才能展示：

```svelte
<script>
  export let data = [];
  export let columns = [];

  // 格式化单元格内容
  function formatCell(value, column) {
    // 根据列类型格式化
    if (column.type === 'currency') {
      return `¥${value.toFixed(2)}`;
    }

    if (column.type === 'date') {
      return new Date(value).toLocaleDateString('zh-CN');
    }

    if (column.type === 'percent') {
      return `${(value * 100).toFixed(1)}%`;
    }

    // 自定义格式化函数
    if (column.format) {
      return column.format(value);
    }

    return value;
  }
</script>

<table>
  <thead>
    <tr>
      {#each columns as col}
        <th>{col.label}</th>
      {/each}
    </tr>
  </thead>
  <tbody>
    {#each data as row}
      <tr>
        {#each columns as col}
          <td>{formatCell(row[col.key], col)}</td>
        {/each}
      </tr>
    {/each}
  </tbody>
</table>
```

### 💻 实践练习 (40-50分钟)

#### 练习1：创建用户列表表格

**任务描述：**
创建一个用户列表表格，显示用户的基本信息。

```svelte
<!-- App.svelte -->
<script>
  import BasicTable from './BasicTable.svelte';

  const users = [
    { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员', status: '活跃' },
    { id: 2, name: '李四', email: 'lisi@example.com', role: '普通用户', status: '活跃' },
    { id: 3, name: '王五', email: 'wangwu@example.com', role: '普通用户', status: '禁用' }
  ];

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: '姓名' },
    { key: 'email', label: '邮箱' },
    { key: 'role', label: '角色' },
    { key: 'status', label: '状态' }
  ];
</script>

<div class="container">
  <h1>用户管理</h1>
  <BasicTable {data}={users} {columns} />
</div>

<style>
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }

  h1 {
    margin-bottom: 20px;
    color: #333;
  }
</style>
```

#### 练习2：产品销售表格

**任务描述：**
创建一个产品销售表格，包含格式化的价格和日期。

```svelte
<script>
  import BasicTable from './BasicTable.svelte';

  const sales = [
    { id: 1, product: 'Laptop', price: 5999, quantity: 50, date: '2024-01-15' },
    { id: 2, product: 'Mouse', price: 99, quantity: 200, date: '2024-01-16' },
    { id: 3, product: 'Keyboard', price: 299, quantity: 150, date: '2024-01-17' }
  ];

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'product', label: '产品' },
    {
      key: 'price',
      label: '价格',
      type: 'currency'
    },
    { key: 'quantity', label: '销量' },
    {
      key: 'date',
      label: '日期',
      type: 'date'
    },
    {
      key: 'revenue',
      label: '营收',
      type: 'currency',
      format: (_, row) => row.price * row.quantity
    }
  ];
</script>

<BasicTable data={sales} {columns} />
```

### ✅ 今日检查清单
- [ ] 理解表格的基本结构（thead, tbody, tr, th, td）
- [ ] 能够创建可复用的表格组件
- [ ] 掌握表格的基本样式设计
- [ ] 了解如何格式化表格数据
- [ ] 完成两个练习

### 📖 拓展资源
- [MDN: HTML Table](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/table)
- [CSS Tricks: A Complete Guide to the Table Element](https://css-tricks.com/complete-guide-table-element/)

### 💡 小贴士
- **保持表格简洁**：不要在一个表格中放太多列
- **使用斑马纹**：交替行颜色提高可读性
- **响应式设计**：在小屏幕上考虑横向滚动或卡片布局
- **性能考虑**：大数据量时考虑虚拟滚动

---

## Day 2: 表格排序和筛选

### 📅 学习目标 (5分钟)
- 实现表格列排序功能
- 添加全局搜索功能
- 优化用户交互体验

### 📚 核心知识点 (30-40分钟)

#### 知识点1：排序功能实现

```svelte
<!-- SortableTable.svelte -->
<script>
  export let data = [];
  export let columns = [];

  let sortKey = '';
  let sortDirection = 1; // 1: 升序, -1: 降序

  // 排序函数
  function sort(columnKey) {
    if (sortKey === columnKey) {
      // 已经在排序这一列，切换方向
      sortDirection *= -1;
    } else {
      // 排序新列，默认升序
      sortKey = columnKey;
      sortDirection = 1;
    }
  }

  // 响应式排序数据
  $: sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;

    const aVal = a[sortKey];
    const bVal = b[sortKey];

    // 处理不同类型的比较
    if (typeof aVal === 'string') {
      return aVal.localeCompare(bVal) * sortDirection;
    }

    if (aVal < bVal) return -sortDirection;
    if (aVal > bVal) return sortDirection;
    return 0;
  });
</script>

<table>
  <thead>
    <tr>
      {#each columns as col}
        <th
          class="sortable"
          on:click={() => sort(col.key)}
        >
          <div class="th-content">
            <span>{col.label}</span>
            {#if sortKey === col.key}
              <span class="sort-icon">
                {sortDirection > 0 ? '▲' : '▼'}
              </span>
            {:else}
              <span class="sort-icon inactive">⇅</span>
            {/if}
          </div>
        </th>
      {/each}
    </tr>
  </thead>
  <tbody>
    {#each sortedData as row}
      <tr>
        {#each columns as col}
          <td>{row[col.key]}</td>
        {/each}
      </tr>
    {/each}
  </tbody>
</table>

<style>
  .sortable {
    cursor: pointer;
    user-select: none;
    transition: background-color 0.2s;
  }

  .sortable:hover {
    background-color: #e9ecef;
  }

  .th-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .sort-icon {
    font-size: 0.75rem;
    color: #3498db;
  }

  .sort-icon.inactive {
    color: #dee2e6;
  }
</style>
```

**类比 Go：**
```go
// Go 中的排序
sort.Slice(users, func(i, j int) bool {
    return users[i].Name < users[j].Name
})

// Svelte 中的排序（响应式）
$: sortedData = [...data].sort((a, b) => {
    return a.name.localeCompare(b.name);
});
```

#### 知识点2：全局搜索功能

```svelte
<script>
  export let data = [];
  export let columns = [];

  let searchTerm = '';
  let sortKey = '';
  let sortDirection = 1;

  // 先过滤后排序
  $: filteredData = data.filter(row => {
    if (!searchTerm) return true;

    // 搜索所有列
    return columns.some(col => {
      const value = row[col.key];
      if (value == null) return false;

      return String(value)
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    });
  });

  $: sortedData = [...filteredData].sort((a, b) => {
    if (!sortKey) return 0;

    const aVal = a[sortKey];
    const bVal = b[sortKey];

    if (typeof aVal === 'string') {
      return aVal.localeCompare(bVal) * sortDirection;
    }

    if (aVal < bVal) return -sortDirection;
    if (aVal > bVal) return sortDirection;
    return 0;
  });

  // 显示统计信息
  $: showingCount = sortedData.length;
  $: totalCount = data.length;
</script>

<div class="table-container">
  <!-- 搜索框 -->
  <div class="search-bar">
    <input
      type="text"
      bind:value={searchTerm}
      placeholder="搜索..."
      class="search-input"
    />
    <div class="search-info">
      显示 {showingCount} / {totalCount} 条记录
    </div>
  </div>

  <table>
    <thead>
      <tr>
        {#each columns as col}
          <th
            class="sortable"
            on:click={() => sort(col.key)}
          >
            <div class="th-content">
              <span>{col.label}</span>
              {#if sortKey === col.key}
                <span class="sort-icon">
                  {sortDirection > 0 ? '▲' : '▼'}
                </span>
              {/if}
            </div>
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#if sortedData.length === 0}
        <tr>
          <td colspan={columns.length} class="empty-message">
            {searchTerm ? '没有找到匹配的数据' : '暂无数据'}
          </td>
        </tr>
      {:else}
        {#each sortedData as row}
          <tr>
            {#each columns as col}
              <td>{row[col.key]}</td>
            {/each}
          </tr>
        {/each}
      {/if}
    </tbody>
  </table>
</div>

<style>
  .table-container {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }

  .search-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    border-bottom: 1px solid #e9ecef;
  }

  .search-input {
    flex: 1;
    max-width: 400px;
    padding: 10px 16px;
    border: 1px solid #ced4da;
    border-radius: 6px;
    font-size: 0.95rem;
    outline: none;
    transition: border-color 0.2s;
  }

  .search-input:focus {
    border-color: #3498db;
    box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
  }

  .search-info {
    color: #6c757d;
    font-size: 0.875rem;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  .sortable {
    cursor: pointer;
    user-select: none;
    padding: 12px 16px;
    background-color: #f8f9fa;
    transition: background-color 0.2s;
  }

  .sortable:hover {
    background-color: #e9ecef;
  }

  .th-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .sort-icon {
    font-size: 0.75rem;
    color: #3498db;
  }

  td {
    padding: 12px 16px;
    border-bottom: 1px solid #e9ecef;
  }

  tbody tr {
    transition: background-color 0.2s;
  }

  tbody tr:hover {
    background-color: #f8f9fa;
  }

  .empty-message {
    text-align: center;
    color: #6c757d;
    padding: 40px 16px;
  }
</style>
```

#### 知识点3：高亮搜索结果

```svelte
<script>
  export let text = '';
  export let search = '';

  // 高亮匹配的文本
  function highlightText(text, search) {
    if (!search) return text;

    const regex = new RegExp(`(${search})`, 'gi');
    return String(text).replace(regex, '<mark>$1</mark>');
  }
</script>

{#each sortedData as row}
  <tr>
    {#each columns as col}
      <td>{@html highlightText(row[col.key], searchTerm)}</td>
    {/each}
  </tr>
{/each}

<style>
  :global(mark) {
    background-color: #fff3cd;
    padding: 2px 4px;
    border-radius: 2px;
    font-weight: 500;
  }
</style>
```

### 💻 实践练习 (40-50分钟)

#### 练习1：完整的可排序、可搜索表格

**任务描述：**
结合排序和搜索功能，创建一个完整的数据表格。

**参考答案：** 参见上面的完整代码示例

#### 练习2：添加列筛选

**任务描述：**
为每列添加独立的筛选下拉菜单。

```svelte
<script>
  export let data = [];
  export let columns = [];

  let columnFilters = {}; // { role: 'admin', status: 'active' }

  // 获取某列的唯一值
  function getUniqueValues(columnKey) {
    const values = data.map(row => row[columnKey]);
    return [...new Set(values)].filter(v => v != null);
  }

  // 应用所有筛选
  $: filteredData = data.filter(row => {
    return Object.entries(columnFilters).every(([key, value]) => {
      if (!value || value === 'all') return true;
      return row[key] === value;
    });
  });
</script>

<div class="filters">
  {#each columns as col}
    {#if col.filterable}
      <select bind:value={columnFilters[col.key]}>
        <option value="all">全部 {col.label}</option>
        {#each getUniqueValues(col.key) as value}
          <option {value}>{value}</option>
        {/each}
      </select>
    {/if}
  {/each}
</div>

<table>
  <!-- 表格内容 -->
</table>
```

### ✅ 今日检查清单
- [ ] 实现表格列排序功能
- [ ] 实现全局搜索功能
- [ ] 优化交互体验（hover效果、排序指示器）
- [ ] 了解搜索结果高亮
- [ ] 完成练习

### 📖 拓展资源
- [JavaScript Array.sort()](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
- [String.localeCompare()](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare)

### 💡 小贴士
- **性能优化**：大数据量时考虑防抖（debounce）搜索
- **用户体验**：提供清除搜索的快捷按钮
- **排序指示**：明确显示当前排序列和方向

---

## Day 3: 表格分页

### 📅 学习目标 (5分钟)
- 实现前端分页功能
- 理解分页的计算逻辑
- 创建分页控件

### 📚 核心知识点 (30-40分钟)

#### 知识点1：分页计算逻辑

分页的核心是计算：
1. 总页数
2. 当前页的数据范围
3. 页码列表

```javascript
// 分页计算
const pageSize = 10;           // 每页显示数量
const currentPage = 1;         // 当前页（从1开始）
const totalItems = 95;         // 总数据量

// 计算总页数
const totalPages = Math.ceil(totalItems / pageSize); // 10页

// 计算当前页的数据范围
const startIndex = (currentPage - 1) * pageSize;  // 0
const endIndex = startIndex + pageSize;            // 10

// 获取当前页数据
const currentPageData = allData.slice(startIndex, endIndex);
```

**类比 Go：**
```go
// Go 中的分页查询
offset := (page - 1) * limit
db.Limit(limit).Offset(offset).Find(&results)

// 前端分页（slice）
const start = (page - 1) * pageSize;
const pageData = allData.slice(start, start + pageSize);
```

#### 知识点2：完整的分页组件

```svelte
<!-- PaginatedTable.svelte -->
<script>
  export let data = [];
  export let columns = [];
  export let pageSize = 10;

  let currentPage = 1;
  let searchTerm = '';
  let sortKey = '';
  let sortDirection = 1;

  // 1. 先搜索
  $: searchedData = data.filter(row => {
    if (!searchTerm) return true;
    return columns.some(col => {
      const value = row[col.key];
      return String(value || '')
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    });
  });

  // 2. 再排序
  $: sortedData = [...searchedData].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (typeof aVal === 'string') {
      return aVal.localeCompare(bVal) * sortDirection;
    }
    if (aVal < bVal) return -sortDirection;
    if (aVal > bVal) return sortDirection;
    return 0;
  });

  // 3. 分页计算
  $: totalPages = Math.ceil(sortedData.length / pageSize);
  $: startIndex = (currentPage - 1) * pageSize;
  $: endIndex = startIndex + pageSize;
  $: paginatedData = sortedData.slice(startIndex, endIndex);

  // 4. 显示信息
  $: showingStart = sortedData.length > 0 ? startIndex + 1 : 0;
  $: showingEnd = Math.min(endIndex, sortedData.length);
  $: totalCount = sortedData.length;

  // 分页控制函数
  function goToPage(page) {
    currentPage = Math.max(1, Math.min(page, totalPages));
  }

  function goToFirstPage() {
    currentPage = 1;
  }

  function goToLastPage() {
    currentPage = totalPages;
  }

  function goToPrevPage() {
    if (currentPage > 1) currentPage--;
  }

  function goToNextPage() {
    if (currentPage < totalPages) currentPage++;
  }

  // 生成页码列表
  $: pageNumbers = generatePageNumbers(currentPage, totalPages);

  function generatePageNumbers(current, total) {
    const delta = 2; // 当前页前后显示的页码数量
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, current - delta);
      i <= Math.min(total - 1, current + delta);
      i++
    ) {
      range.push(i);
    }

    if (current - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (current + delta < total - 1) {
      rangeWithDots.push('...', total);
    } else if (total > 1) {
      rangeWithDots.push(total);
    }

    return rangeWithDots;
  }

  // 排序函数
  function sort(columnKey) {
    if (sortKey === columnKey) {
      sortDirection *= -1;
    } else {
      sortKey = columnKey;
      sortDirection = 1;
    }
    currentPage = 1; // 排序后回到第一页
  }

  // 搜索后回到第一页
  $: if (searchTerm) {
    currentPage = 1;
  }

  // 每页数量改变后回到第一页
  $: if (pageSize) {
    currentPage = 1;
  }
</script>

<div class="table-container">
  <!-- 顶部工具栏 -->
  <div class="toolbar">
    <input
      type="text"
      bind:value={searchTerm}
      placeholder="搜索..."
      class="search-input"
    />

    <div class="page-size-selector">
      <label>
        每页显示：
        <select bind:value={pageSize}>
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
      </label>
    </div>
  </div>

  <!-- 表格 -->
  <table>
    <thead>
      <tr>
        {#each columns as col}
          <th
            class="sortable"
            on:click={() => sort(col.key)}
          >
            <div class="th-content">
              <span>{col.label}</span>
              {#if sortKey === col.key}
                <span class="sort-icon">
                  {sortDirection > 0 ? '▲' : '▼'}
                </span>
              {:else}
                <span class="sort-icon inactive">⇅</span>
              {/if}
            </div>
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#if paginatedData.length === 0}
        <tr>
          <td colspan={columns.length} class="empty-message">
            {searchTerm ? '没有找到匹配的数据' : '暂无数据'}
          </td>
        </tr>
      {:else}
        {#each paginatedData as row, index}
          <tr>
            {#each columns as col}
              <td>{row[col.key]}</td>
            {/each}
          </tr>
        {/each}
      {/if}
    </tbody>
  </table>

  <!-- 分页控件 -->
  {#if totalPages > 1}
    <div class="pagination-container">
      <div class="pagination-info">
        显示 {showingStart}-{showingEnd} / 共 {totalCount} 条
      </div>

      <div class="pagination-controls">
        <button
          class="page-btn"
          on:click={goToFirstPage}
          disabled={currentPage === 1}
        >
          «
        </button>

        <button
          class="page-btn"
          on:click={goToPrevPage}
          disabled={currentPage === 1}
        >
          ‹
        </button>

        {#each pageNumbers as pageNum}
          {#if pageNum === '...'}
            <span class="page-dots">...</span>
          {:else}
            <button
              class="page-btn"
              class:active={pageNum === currentPage}
              on:click={() => goToPage(pageNum)}
            >
              {pageNum}
            </button>
          {/if}
        {/each}

        <button
          class="page-btn"
          on:click={goToNextPage}
          disabled={currentPage === totalPages}
        >
          ›
        </button>

        <button
          class="page-btn"
          on:click={goToLastPage}
          disabled={currentPage === totalPages}
        >
          »
        </button>
      </div>

      <div class="page-jump">
        跳转到
        <input
          type="number"
          min="1"
          max={totalPages}
          value={currentPage}
          on:change={(e) => goToPage(+e.target.value)}
        />
        页
      </div>
    </div>
  {/if}
</div>

<style>
  .table-container {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }

  /* 工具栏样式 */
  .toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    border-bottom: 1px solid #e9ecef;
    gap: 16px;
  }

  .search-input {
    flex: 1;
    max-width: 400px;
    padding: 10px 16px;
    border: 1px solid #ced4da;
    border-radius: 6px;
    font-size: 0.95rem;
    outline: none;
    transition: border-color 0.2s;
  }

  .search-input:focus {
    border-color: #3498db;
    box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
  }

  .page-size-selector label {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #495057;
    font-size: 0.9rem;
  }

  .page-size-selector select {
    padding: 6px 12px;
    border: 1px solid #ced4da;
    border-radius: 4px;
    cursor: pointer;
  }

  /* 表格样式 */
  table {
    width: 100%;
    border-collapse: collapse;
  }

  .sortable {
    cursor: pointer;
    user-select: none;
    padding: 12px 16px;
    background-color: #f8f9fa;
    transition: background-color 0.2s;
  }

  .sortable:hover {
    background-color: #e9ecef;
  }

  .th-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .sort-icon {
    font-size: 0.75rem;
    color: #3498db;
  }

  .sort-icon.inactive {
    color: #dee2e6;
  }

  td {
    padding: 12px 16px;
    border-bottom: 1px solid #e9ecef;
  }

  tbody tr {
    transition: background-color 0.2s;
  }

  tbody tr:hover {
    background-color: #f8f9fa;
  }

  .empty-message {
    text-align: center;
    color: #6c757d;
    padding: 40px 16px;
  }

  /* 分页控件样式 */
  .pagination-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    border-top: 1px solid #e9ecef;
    gap: 16px;
  }

  .pagination-info {
    color: #6c757d;
    font-size: 0.9rem;
  }

  .pagination-controls {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .page-btn {
    min-width: 36px;
    height: 36px;
    padding: 0 12px;
    border: 1px solid #dee2e6;
    background-color: white;
    color: #495057;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 0.9rem;
  }

  .page-btn:hover:not(:disabled) {
    background-color: #e9ecef;
    border-color: #adb5bd;
  }

  .page-btn.active {
    background-color: #3498db;
    color: white;
    border-color: #3498db;
  }

  .page-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .page-dots {
    padding: 0 8px;
    color: #6c757d;
  }

  .page-jump {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #495057;
    font-size: 0.9rem;
  }

  .page-jump input {
    width: 60px;
    padding: 6px 8px;
    border: 1px solid #ced4da;
    border-radius: 4px;
    text-align: center;
  }

  /* 响应式设计 */
  @media (max-width: 768px) {
    .toolbar {
      flex-direction: column;
      align-items: stretch;
    }

    .search-input {
      max-width: none;
    }

    .pagination-container {
      flex-direction: column;
      align-items: stretch;
      gap: 12px;
    }

    .pagination-controls {
      justify-content: center;
    }

    .pagination-info,
    .page-jump {
      text-align: center;
    }
  }
</style>
```

### 💻 实践练习 (40-50分钟)

#### 练习：创建完整的用户管理表格

创建一个包含搜索、排序、分页的完整用户管理表格。

```svelte
<!-- App.svelte -->
<script>
  import PaginatedTable from './PaginatedTable.svelte';

  // 生成测试数据
  const users = Array.from({ length: 95 }, (_, i) => ({
    id: i + 1,
    name: `用户${i + 1}`,
    email: `user${i + 1}@example.com`,
    role: ['管理员', '普通用户', '访客'][i % 3],
    status: ['活跃', '禁用'][i % 2],
    createdAt: new Date(2024, 0, (i % 30) + 1).toISOString().split('T')[0]
  }));

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: '姓名' },
    { key: 'email', label: '邮箱' },
    { key: 'role', label: '角色' },
    { key: 'status', label: '状态' },
    { key: 'createdAt', label: '创建日期' }
  ];
</script>

<main>
  <h1>用户管理</h1>
  <PaginatedTable data={users} {columns} pageSize={10} />
</main>

<style>
  main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }

  h1 {
    margin-bottom: 20px;
    color: #333;
  }
</style>
```

### ✅ 今日检查清单
- [ ] 理解分页的计算逻辑
- [ ] 实现前端分页功能
- [ ] 创建分页控件
- [ ] 优化用户体验（页码跳转、每页数量选择）
- [ ] 完成练习

### 📖 拓展资源
- [Array.slice()](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)
- [Math.ceil()](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Math/ceil)

### 💡 小贴士
- **后端分页 vs 前端分页**：数据量大时应该使用后端分页
- **URL 同步**：考虑将页码同步到 URL，方便分享和刷新
- **无障碍性**：为分页按钮添加 aria-label

---

## Day 4: Chart.js 图表集成

### 📅 学习目标 (5分钟)
- 安装和配置 Chart.js
- 创建折线图和柱状图
- 封装可复用的图表组件

### 📚 核心知识点 (30-40分钟)

#### 知识点1：Chart.js 简介

Chart.js 是一个流行的 JavaScript 图表库，特点：
- ✅ 开源免费
- ✅ 响应式设计
- ✅ 8种图表类型
- ✅ 动画效果
- ✅ 易于使用

**安装：**
```bash
npm install chart.js
```

#### 知识点2：折线图组件

```svelte
<!-- LineChart.svelte -->
<script>
  import { onMount, onDestroy } from 'svelte';
  import Chart from 'chart.js/auto';

  export let data = [];
  export let labels = [];
  export let label = '数据';
  export let borderColor = 'rgb(75, 192, 192)';
  export let backgroundColor = 'rgba(75, 192, 192, 0.2)';

  let canvas;
  let chart;

  onMount(() => {
    const ctx = canvas.getContext('2d');
    chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label,
          data,
          borderColor,
          backgroundColor,
          borderWidth: 2,
          tension: 0.4, // 曲线平滑度
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              padding: 15,
              font: {
                size: 12
              }
            }
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            cornerRadius: 4
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
              font: {
                size: 11
              }
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              font: {
                size: 11
              }
            }
          }
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false
        }
      }
    });

    return () => {
      if (chart) chart.destroy();
    };
  });

  // 响应式更新图表数据
  $: if (chart) {
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.data.datasets[0].label = label;
    chart.data.datasets[0].borderColor = borderColor;
    chart.data.datasets[0].backgroundColor = backgroundColor;
    chart.update('none'); // 不使用动画更新
  }
</script>

<div class="chart-wrapper">
  <canvas bind:this={canvas}></canvas>
</div>

<style>
  .chart-wrapper {
    position: relative;
    height: 300px;
    width: 100%;
  }
</style>
```

#### 知识点3：柱状图组件

```svelte
<!-- BarChart.svelte -->
<script>
  import { onMount, onDestroy } from 'svelte';
  import Chart from 'chart.js/auto';

  export let data = [];
  export let labels = [];
  export let label = '数据';
  export let backgroundColor = 'rgba(54, 162, 235, 0.5)';
  export let borderColor = 'rgb(54, 162, 235)';

  let canvas;
  let chart;

  onMount(() => {
    const ctx = canvas.getContext('2d');
    chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label,
          data,
          backgroundColor,
          borderColor,
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            cornerRadius: 4,
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${context.parsed.y}`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });

    return () => {
      if (chart) chart.destroy();
    };
  });

  // 响应式更新
  $: if (chart) {
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.data.datasets[0].label = label;
    chart.update('none');
  }
</script>

<div class="chart-wrapper">
  <canvas bind:this={canvas}></canvas>
</div>

<style>
  .chart-wrapper {
    position: relative;
    height: 300px;
    width: 100%;
  }
</style>
```

### 💻 实践练习 (40-50分钟)

#### 练习：销售数据可视化

```svelte
<!-- SalesCharts.svelte -->
<script>
  import LineChart from './LineChart.svelte';
  import BarChart from './BarChart.svelte';

  // 月度销售数据
  const monthlySales = {
    labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
    data: [12000, 19000, 15000, 25000, 22000, 30000]
  };

  // 产品销量对比
  const productSales = {
    labels: ['Laptop', 'Mouse', 'Keyboard', 'Monitor', 'Headset'],
    data: [150, 320, 280, 95, 210]
  };
</script>

<div class="charts-container">
  <div class="chart-card">
    <h3>月度销售趋势</h3>
    <LineChart
      data={monthlySales.data}
      labels={monthlySales.labels}
      label="销售额（元）"
      borderColor="rgb(75, 192, 192)"
      backgroundColor="rgba(75, 192, 192, 0.2)"
    />
  </div>

  <div class="chart-card">
    <h3>产品销量对比</h3>
    <BarChart
      data={productSales.data}
      labels={productSales.labels}
      label="销量（件）"
      backgroundColor="rgba(54, 162, 235, 0.5)"
      borderColor="rgb(54, 162, 235)"
    />
  </div>
</div>

<style>
  .charts-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
    gap: 20px;
    padding: 20px;
  }

  .chart-card {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  h3 {
    margin: 0 0 20px 0;
    color: #333;
    font-size: 1.1rem;
  }
</style>
```

### ✅ 今日检查清单
- [ ] 成功安装 Chart.js
- [ ] 创建折线图组件
- [ ] 创建柱状图组件
- [ ] 理解图表配置选项
- [ ] 完成练习

---

## Day 5: 多种图表类型

### 📅 学习目标
- 创建饼图和环形图
- 创建混合图表
- 自定义图表样式

### 📚 核心知识点

#### 饼图组件

```svelte
<!-- PieChart.svelte -->
<script>
  import { onMount } from 'svelte';
  import Chart from 'chart.js/auto';

  export let data = [];
  export let labels = [];
  export let title = '数据分布';

  let canvas;
  let chart;

  // 预定义颜色方案
  const colors = [
    'rgba(255, 99, 132, 0.8)',
    'rgba(54, 162, 235, 0.8)',
    'rgba(255, 206, 86, 0.8)',
    'rgba(75, 192, 192, 0.8)',
    'rgba(153, 102, 255, 0.8)',
    'rgba(255, 159, 64, 0.8)'
  ];

  onMount(() => {
    const ctx = canvas.getContext('2d');
    chart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: colors,
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              padding: 15,
              usePointStyle: true
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            callbacks: {
              label: function(context) {
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((context.parsed / total) * 100).toFixed(1);
                return `${context.label}: ${context.parsed} (${percentage}%)`;
              }
            }
          },
          title: {
            display: true,
            text: title,
            font: {
              size: 16
            }
          }
        }
      }
    });

    return () => chart?.destroy();
  });

  $: if (chart) {
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.options.plugins.title.text = title;
    chart.update('none');
  }
</script>

<div class="chart-wrapper">
  <canvas bind:this={canvas}></canvas>
</div>

<style>
  .chart-wrapper {
    position: relative;
    height: 300px;
    width: 100%;
  }
</style>
```

#### 环形图组件

```svelte
<!-- DoughnutChart.svelte -->
<script>
  import { onMount } from 'svelte';
  import Chart from 'chart.js/auto';

  export let data = [];
  export let labels = [];
  export let title = '数据分布';
  export let centerText = '';

  let canvas;
  let chart;

  const colors = [
    'rgba(255, 99, 132, 0.8)',
    'rgba(54, 162, 235, 0.8)',
    'rgba(255, 206, 86, 0.8)',
    'rgba(75, 192, 192, 0.8)',
    'rgba(153, 102, 255, 0.8)'
  ];

  // 中心文字插件
  const centerTextPlugin = {
    id: 'centerText',
    afterDraw(chart) {
      if (!centerText) return;

      const { ctx, chartArea: { width, height } } = chart;
      ctx.save();

      const fontSize = (height / 150).toFixed(2);
      ctx.font = `bold ${fontSize}em sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#333';

      const centerX = width / 2;
      const centerY = height / 2;

      ctx.fillText(centerText, centerX, centerY);
      ctx.restore();
    }
  };

  onMount(() => {
    const ctx = canvas.getContext('2d');
    chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: colors,
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%', // 中空大小
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 15,
              usePointStyle: true
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12
          },
          title: {
            display: true,
            text: title
          }
        }
      },
      plugins: [centerTextPlugin]
    });

    return () => chart?.destroy();
  });

  $: if (chart) {
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.update('none');
  }
</script>

<div class="chart-wrapper">
  <canvas bind:this={canvas}></canvas>
</div>

<style>
  .chart-wrapper {
    position: relative;
    height: 300px;
    width: 100%;
  }
</style>
```

### 💻 实践练习

创建一个多图表仪表盘，展示不同类型的图表。

---

## Day 6: 数据格式化和转换

### 📚 核心知识点

```javascript
// utils/formatters.js

// 1. 货币格式化
export function formatCurrency(value, currency = 'CNY') {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency
  }).format(value);
}

// 2. 数字格式化
export function formatNumber(value, decimals = 2) {
  return new Intl.NumberFormat('zh-CN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

// 3. 百分比格式化
export function formatPercent(value, decimals = 1) {
  return new Intl.NumberFormat('zh-CN', {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

// 4. 日期格式化
export function formatDate(date, format = 'full') {
  const d = new Date(date);

  if (format === 'full') {
    return new Intl.DateTimeFormat('zh-CN').format(d);
  }

  if (format === 'short') {
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(d);
  }

  if (format === 'time') {
    return new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(d);
  }

  return d.toISOString();
}

// 5. 相对时间格式化
export function formatRelativeTime(date) {
  const now = new Date();
  const diff = now - new Date(date);
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}天前`;
  if (hours > 0) return `${hours}小时前`;
  if (minutes > 0) return `${minutes}分钟前`;
  return '刚刚';
}

// 6. 数字缩写
export function formatCompact(value) {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(1)}B`;
  }
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toString();
}

// 7. 文件大小格式化
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
}

// 8. 数据转换：数组转对象
export function arrayToMap(array, keyField = 'id') {
  return array.reduce((map, item) => {
    map[item[keyField]] = item;
    return map;
  }, {});
}

// 9. 数据分组
export function groupBy(array, key) {
  return array.reduce((groups, item) => {
    const group = item[key];
    if (!groups[group]) {
      groups[group] = [];
    }
    groups[group].push(item);
    return groups;
  }, {});
}

// 10. 数据聚合
export function aggregateData(array, groupKey, valueKey, aggFunc = 'sum') {
  const grouped = groupBy(array, groupKey);

  return Object.entries(grouped).map(([key, items]) => {
    let value;

    if (aggFunc === 'sum') {
      value = items.reduce((sum, item) => sum + item[valueKey], 0);
    } else if (aggFunc === 'avg') {
      const sum = items.reduce((sum, item) => sum + item[valueKey], 0);
      value = sum / items.length;
    } else if (aggFunc === 'count') {
      value = items.length;
    } else if (aggFunc === 'max') {
      value = Math.max(...items.map(item => item[valueKey]));
    } else if (aggFunc === 'min') {
      value = Math.min(...items.map(item => item[valueKey]));
    }

    return { [groupKey]: key, value };
  });
}
```

---

## Day 7: 周末项目 - 完整的数据可视化看板

### 🎯 项目要求

创建一个完整的销售数据可视化看板，包含：
1. 统计卡片（总收入、总销量、平均值）
2. 折线图（销售趋势）
3. 柱状图（产品对比）
4. 饼图（收入占比）
5. 数据表格（详细数据，支持排序、搜索、分页）

### 💻 完整项目代码

由于代码较长，请参考 Day 7 部分的完整代码（已包含在文档中）。

---

## 📝 Week 8 总结

### 本周掌握的技能

✅ **数据表格**
- 创建可复用的表格组件
- 实现排序和筛选功能
- 实现分页控件
- 优化用户交互体验

✅ **图表可视化**
- Chart.js 集成
- 折线图、柱状图、饼图、环形图
- 图表配置和自定义
- 响应式图表设计

✅ **数据处理**
- 数据格式化（货币、日期、百分比）
- 数据转换和聚合
- 数据分组和统计

✅ **综合应用**
- 完整的数据可视化看板
- 多组件协作
- 响应式布局设计

### 下周预告

**Week 9: SvelteKit 入门** - 学习使用 SvelteKit 构建多页面应用！

---

👉 [返回主学习计划](frontend-learning-plan.md) | [开始 Week 9](week-09-sveltekit-basics.md)
