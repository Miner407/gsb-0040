# 文本模板管理器

一款基于 React + TypeScript + Vite 构建的本地文本片段模板管理器，支持模板变量渲染、多标签分类、收藏夹、最近使用、以及 JSON 格式的导入导出等功能。所有数据均存储在浏览器 localStorage 中，无需后端服务。

## ✨ 功能特性

- **模板管理**：创建、编辑、删除文本模板，支持富文本变量
- **变量渲染**：使用 `{{变量名}}` 语法定义模板变量，实时预览渲染结果
- **分类管理**：为模板设置分类，按分类快速筛选
- **多标签系统**：每个模板可设置多个标签，支持多标签组合筛选
- **视图切换**：全部模板 / 收藏模板 / 最近使用 三种视图
- **收藏功能**：一键收藏常用模板，收藏状态持久化保存
- **最近使用**：自动记录模板使用时间，按最近使用时间排序
- **关键词搜索**：支持搜索模板名称、描述、分类、内容和标签
- **JSON 导入**：导入前预览数量、检测重名、支持覆盖或追加模式
- **JSON 导出**：可选择导出全部、当前筛选结果或仅收藏模板
- **本地持久化**：所有数据自动保存至 localStorage，刷新不丢失
- **深色主题**：优雅的深色界面设计，护眼舒适

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- npm >= 9 或 pnpm >= 8 / yarn >= 1.22

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

启动后访问终端输出的本地地址（默认 `http://localhost:5173`）即可使用。

### 构建生产版本

```bash
npm run build
```

构建产物输出至 `dist/` 目录。

### 本地预览生产构建

```bash
npm run preview
```

## 🔍 验证与检查

### 类型检查

```bash
npm run check
```

使用 TypeScript 编译器进行类型检查，无代码输出。

### Lint 检查

```bash
npm run lint
```

使用 ESLint + TypeScript ESLint 检查代码规范，配置见 [eslint.config.js](file:///e:/solo/项目/gsb-0040/eslint.config.js)。

### 构建验证

```bash
npm run build
```

该命令会先执行类型检查（`tsc -b`），再执行 Vite 生产构建，确保构建前类型无误。

### 功能验证清单

完成以上命令后，可手动在浏览器中验证以下功能：

1. **模板渲染**：点击任意模板卡 → 填写变量 → 复制渲染结果
2. **组合筛选**：选择分类 + 多个标签 + 输入关键词，确认筛选正确
3. **收藏功能**：点击模板卡上的星星图标 → 切换到「收藏」视图 → 确认收藏持久化
4. **最近使用**：使用任意模板 → 切换到「最近使用」视图 → 确认排序正确
5. **标签编辑**：编辑模板 → 添加/删除标签 → 保存后确认标签生效
6. **JSON 导入**：点击「导入」→ 选择 JSON 文件 → 预览数量和重名提示 → 选择覆盖/追加
7. **JSON 导出**：点击「导出」→ 选择全部/筛选结果/仅收藏 → 确认导出文件内容
8. **数据持久化**：刷新页面 → 确认所有模板、收藏、最近使用时间均保留

## 💾 localStorage 数据说明

### 存储 Key

所有数据存储在浏览器 localStorage 的以下 Key 中：

| Key | 说明 |
|-----|------|
| `template-manager-storage` | Zustand persist 序列化存储，包含所有模板数据 |

### 数据结构

`template-manager-storage` 的值为 JSON 对象，结构如下：

```json
{
  "state": {
    "templates": [
      {
        "id": "tpl_xxx_xxx",
        "name": "模板名称",
        "category": "分类名",
        "tags": ["标签1", "标签2"],
        "description": "模板描述",
        "content": "模板内容，使用 {{变量名}} 定义变量",
        "variables": [
          {
            "name": "变量名",
            "defaultValue": "默认值",
            "description": "变量说明"
          }
        ],
        "isFavorite": true,
        "createdAt": "2024-06-20T10:00:00.000Z",
        "updatedAt": "2024-06-20T10:00:00.000Z",
        "lastUsedAt": "2024-06-20T10:30:00.000Z"
      }
    ]
  },
  "version": 0
}
```

### 字段说明

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | `string` | 模板唯一 ID，格式 `tpl_{时间戳}_{随机串}` |
| `name` | `string` | 模板名称 |
| `category` | `string` | 模板分类 |
| `tags` | `string[]` | 模板标签数组 |
| `description` | `string` | 模板描述 |
| `content` | `string` | 模板内容，使用 `{{变量名}}` 语法 |
| `variables` | `Variable[]` | 变量定义数组 |
| `variables[].name` | `string` | 变量名称 |
| `variables[].defaultValue` | `string` | 变量默认值（空字符串表示强制用户填写） |
| `variables[].description` | `string` | 变量说明文字 |
| `isFavorite` | `boolean` | 是否已收藏 |
| `createdAt` | `string` | 创建时间（ISO 8601 格式） |
| `updatedAt` | `string` | 最后更新时间（ISO 8601 格式） |
| `lastUsedAt` | `string \| null` | 最后使用时间（ISO 8601 格式），未使用过为 `null` |

### 数据重置

如需清除所有本地数据，可在浏览器控制台执行：

```javascript
localStorage.removeItem('template-manager-storage');
location.reload();
```

或在应用内点击顶部工具栏的「恢复」按钮恢复默认示例模板。

## 📁 导出 JSON 格式

导出的 JSON 文件结构如下：

```json
{
  "version": "1.1.0",
  "exportedAt": "2024-06-20T10:00:00.000Z",
  "exportScope": "all",
  "templates": [
    {
      "id": "tpl_xxx_xxx",
      "name": "模板名称",
      "category": "分类名",
      "tags": ["标签1"],
      "description": "描述",
      "content": "模板内容",
      "variables": [],
      "isFavorite": false,
      "createdAt": "...",
      "updatedAt": "...",
      "lastUsedAt": null
    }
  ]
}
```

`exportScope` 字段说明导出时选择的范围：`all`（全部）、`filtered`（当前筛选结果）、`favorites`（仅收藏）。

## 🛠️ 技术栈

- **React 18** - 前端框架
- **TypeScript** - 类型安全
- **Vite 6** - 构建工具
- **Zustand** - 状态管理（含 persist 中间件）
- **Tailwind CSS** - 原子化 CSS
- **lucide-react** - 图标库
- **clsx + tailwind-merge** - 类名组合工具

## 📂 项目结构

```
src/
├── components/          # React 组件
│   ├── EmptyState.tsx       # 空状态展示
│   ├── ImportExportModal.tsx # 导入导出对话框
│   ├── Modal.tsx            # 通用模态框
│   ├── TemplateCard.tsx     # 模板卡片
│   ├── TemplateEditor.tsx   # 模板编辑器
│   ├── TemplateList.tsx     # 模板列表
│   ├── TemplateRenderer.tsx # 模板渲染器
│   ├── Toast.tsx            # 消息提示
│   └── Toolbar.tsx          # 顶部工具栏
├── data/
│   └── sampleTemplates.ts   # 内置示例模板
├── hooks/
│   └── useTheme.ts          # 主题 Hook
├── lib/
│   └── utils.ts             # 通用工具函数
├── pages/
│   └── Home.tsx             # 主页
├── store/
│   └── useTemplateStore.ts  # Zustand 全局状态
├── types/
│   └── index.ts             # TypeScript 类型定义
├── utils/
│   ├── clipboard.ts         # 剪贴板工具
│   └── templateParser.ts    # 模板解析与渲染工具
├── App.tsx
├── index.css
└── main.tsx
```
