#!/bin/bash

echo "正在安装 AHYK API Router VSCode 插件..."

# 检查是否安装了 Node.js
if ! command -v node &> /dev/null; then
    echo "错误: 请先安装 Node.js"
    exit 1
fi

# 检查是否安装了 npm
if ! command -v npm &> /dev/null; then
    echo "错误: 请先安装 npm"
    exit 1
fi

# 安装依赖
echo "安装依赖包..."
npm install

# 编译插件
echo "编译插件..."
npm run compile

echo "安装完成！"
echo ""
echo "使用方法："
echo "1. 在 VSCode 中按 F5 启动调试模式"
echo "2. 将光标放在路由文本上（如：IndexInit/index）"
echo "3. 按 Ctrl+Shift+R (Windows/Linux) 或 Cmd+Shift+R (Mac)"
echo "4. 插件会自动跳转到对应的控制器方法"
echo ""
echo "配置说明："
echo "在 VSCode 设置中搜索 'ahykApiRouter' 进行配置" 