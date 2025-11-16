#!/bin/bash

# 运行所有练习的脚本

echo "================================"
echo "   第8天 TypeScript 练习测试"
echo "================================"
echo ""

# 检查 ts-node 是否安装
if ! command -v ts-node &> /dev/null; then
    echo "❌ 错误: 未找到 ts-node"
    echo "请先安装: npm install -g ts-node"
    exit 1
fi

# 练习列表
exercises=(
    "01-ip-validator.ts:IP 地址验证器"
    "02-flow-filter.ts:流量数据过滤器"
    "03-event-bus.ts:事件总线系统"
    "04-storage-manager.ts:本地存储管理器"
    "05-api-client.ts:API 客户端"
    "06-state-manager.ts:状态管理器"
)

total=${#exercises[@]}
passed=0
failed=0

echo "开始运行 $total 个练习..."
echo ""

# 运行每个练习
for item in "${exercises[@]}"; do
    IFS=':' read -r file name <<< "$item"

    if [ ! -f "$file" ]; then
        echo "⚠️  跳过 $name: 文件不存在"
        ((failed++))
        continue
    fi

    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "📝 练习: $name"
    echo "📄 文件: $file"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

    # 运行练习
    if npx ts-node "$file" 2>&1; then
        echo ""
        echo "✅ $name - 通过"
        ((passed++))
    else
        echo ""
        echo "❌ $name - 失败"
        ((failed++))
    fi

    echo ""
    echo "按 Enter 继续下一个练习..."
    read -r
done

# 显示总结
echo "================================"
echo "           测试总结"
echo "================================"
echo "总计: $total 个练习"
echo "✅ 通过: $passed"
echo "❌ 失败: $failed"
echo ""

if [ $failed -eq 0 ]; then
    echo "🎉 恭喜！所有练习都通过了！"
    exit 0
else
    echo "💪 继续加油！还有 $failed 个练习需要完善。"
    exit 1
fi
