## 1. 架构设计

```mermaid
flowchart TB
    subgraph "浏览器层"
        A["React 组件层"] --> B["Zustand 状态管理层"]
        B --> C["localStorage 持久化层"]
    end
    subgraph "核心服务"
        D["模板服务"]
        E["变量解析服务"]
        F["导入导出服务"]
        G["剪贴板服务"]
    end
    subgraph "数据层"
        H["模板数据模型"]
        I["变量数据模型"]
        J["内置示例数据"]
    end
    B --> D
    B --> E
    B --> F
    B --> G
    D --> H
    E --> I
    F --> H
    J --> H
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **样式方案**：TailwindCSS@3
- **状态管理**：Zustand（含 persist 中间件实现 localStorage 持久化）
- **图标库**：Lucide React
- **路由**：无需路由（单页面应用，使用状态控制弹窗切换）
- **初始化工具**：vite-init

## 3. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    TEMPLATE {
        string id PK "唯一标识"
        string name "模板名称"
        string category "分类"
        string description "描述"
        string content "模板内容（含变量占位符）"
        array variables "变量定义列表"
        string createdAt "创建时间"
        string updatedAt "更新时间"
        string lastUsedAt "最近使用时间"
    }
    VARIABLE {
        string name "变量名"
        string defaultValue "默认值"
        string description "变量说明"
    }
    TEMPLATE ||--o{ VARIABLE : "包含多个"
```

### 6.2 TypeScript 类型定义

```typescript
interface Variable {
  name: string;
  defaultValue: string;
  description: string;
}

interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  content: string;
  variables: Variable[];
  createdAt: string;
  updatedAt: string;
  lastUsedAt: string | null;
}

interface TemplateStore {
  templates: Template[];
  searchKeyword: string;
  filterCategory: string | null;
  categories: string[];
  addTemplate: (template: Omit<Template, 'id' | 'createdAt' | 'updatedAt' | 'lastUsedAt'>) => void;
  updateTemplate: (id: string, data: Partial<Template>) => void;
  deleteTemplate: (id: string) => void;
  markAsUsed: (id: string) => void;
  restoreDefaults: () => void;
  exportTemplates: () => string;
  importTemplates: (json: string) => { success: boolean; count: number };
  getFilteredTemplates: () => Template[];
}
```

### 6.3 内置示例模板数据

初始化时自动注入不少于 8 条示例模板，涵盖多个分类：
- 工作沟通：会议邀请、周报模板、请假申请
- 代码开发：Bug 报告、PR 描述、API 文档模板
- 日常场景：邮件模板、短信通知、自我介绍
- 运营推广：活动公告、客服回复

## 4. 目录结构

```
src/
├── components/
│   ├── TemplateList.tsx       # 模板列表组件
│   ├── TemplateCard.tsx       # 模板卡片组件
│   ├── TemplateEditor.tsx     # 模板编辑器（新建/编辑）
│   ├── TemplateRenderer.tsx   # 模板渲染器（填写变量+复制）
│   ├── Toolbar.tsx            # 顶部工具栏
│   ├── VariableForm.tsx       # 变量输入表单
│   ├── Modal.tsx              # 通用弹窗组件
│   └── EmptyState.tsx         # 空状态组件
├── store/
│   └── useTemplateStore.ts    # Zustand 状态管理
├── utils/
│   ├── templateParser.ts      # 模板解析与变量渲染
│   ├── storage.ts             # localStorage 工具
│   └── clipboard.ts           # 剪贴板工具
├── data/
│   └── sampleTemplates.ts     # 内置示例模板
├── types/
│   └── index.ts               # 类型定义
├── App.tsx
├── main.tsx
└── index.css
```
