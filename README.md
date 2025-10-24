# ODE UI CLI

一个类似 shadcn/ui 的自定义 UI 组件 CLI 工具，支持 TypeScript。

## 功能特性

- ✅ TypeScript 支持
- ✅ React 组件模板
- ✅ 类型安全的组件接口
- ✅ 现代化的开发体验
- ✅ 内置 `cn` 工具函数（twMerge + clsx）
- ✅ 自动配置项目结构
- ✅ 中文交互界面

## 安装

```bash
npm install -g .
```

## 使用方法

### 初始化项目

首次使用前，需要初始化项目配置：

```bash
my-ui init
```

这将会：
- 创建 `lib/utils.ts` 文件，包含 `cn` 函数（类似 shadcn/ui 的 twMerge 功能）
- 创建 `components.json` 配置文件
- 创建 `components/` 目录
- 提示安装必要的依赖

### 添加组件

```bash
# 添加 button 组件
my-ui add button

# 开发模式（直接运行 TypeScript）
npm run dev add button
```

### 开发脚本

```bash
# 编译 TypeScript
npm run build

# 开发模式
npm run dev

# 生产模式
npm run start
```

## 组件模板

### Button 组件

生成的 Button 组件包含以下特性：

- TypeScript 接口定义
- 多种变体：primary, secondary, outline
- 多种尺寸：sm, md, lg
- 完整的类型支持
- 无障碍访问支持
- 使用 `cn` 函数进行样式合并

```tsx
import { Button } from '@/components/button/button';

// 基础用法
<Button>Click me</Button>

// 带变体和尺寸
<Button variant="outline" size="lg">Large Outline Button</Button>

// 带自定义样式
<Button className="custom-class">Custom Button</Button>

// 带事件处理
<Button onClick={() => console.log('clicked')}>Click me</Button>
```

### cn 工具函数

`lib/utils.ts` 中的 `cn` 函数结合了 `clsx` 和 `tailwind-merge`，可以智能合并 Tailwind CSS 类名：

```tsx
import { cn } from '@/lib/utils';

// 合并类名，自动处理冲突
cn('px-2 py-1', 'px-4') // 输出: 'py-1 px-4'

// 条件类名
cn('base-class', condition && 'conditional-class')

// 对象形式
cn({ 'active': isActive, 'disabled': isDisabled })
```

## 项目结构

```
src/
├── bin/
│   └── index.ts          # CLI 入口点
├── commands/
│   ├── init.ts           # 初始化项目命令
│   └── add.ts            # 添加组件命令
├── types/
│   └── index.ts          # TypeScript 类型定义
templates/
├── button/
│   └── button.tsx        # TypeScript React 组件
```

## 必要的依赖

初始化后需要安装以下依赖：

```bash
# 核心依赖
npm install clsx tailwind-merge

# 开发依赖
npm install -D tailwindcss @types/node
```

## 开发

1. 修改 `src/` 目录下的 TypeScript 文件
2. 运行 `npm run build` 编译
3. 测试：`npm run dev add button`

## 类型定义

项目包含完整的 TypeScript 类型定义：

- `ComponentConfig`: 组件配置
- `ComponentFile`: 组件文件
- `AddCommandOptions`: 添加命令选项
- `TemplateVariables`: 模板变量
- `ProjectConfig`: 项目配置
