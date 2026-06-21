import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Template, Variable } from '@/types';
import { sampleTemplates } from '@/data/sampleTemplates';
import { generateId } from '@/utils/templateParser';

interface TemplateStore {
  templates: Template[];
  searchKeyword: string;
  filterCategory: string | null;
  selectedTemplateId: string | null;
  editorOpen: boolean;
  rendererOpen: boolean;
  editingTemplate: Template | null;
  renderingTemplate: Template | null;
  categories: string[];
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;

  setSearchKeyword: (keyword: string) => void;
  setFilterCategory: (category: string | null) => void;
  setSelectedTemplateId: (id: string | null) => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  hideToast: () => void;

  openEditor: (template?: Template | null) => void;
  closeEditor: () => void;
  openRenderer: (template: Template) => void;
  closeRenderer: () => void;

  addTemplate: (template: Omit<Template, 'id' | 'createdAt' | 'updatedAt' | 'lastUsedAt'>) => void;
  updateTemplate: (id: string, data: Partial<Template>) => void;
  deleteTemplate: (id: string) => void;
  markAsUsed: (id: string) => void;
  restoreDefaults: () => void;

  exportTemplates: () => string;
  importTemplates: (json: string) => { success: boolean; count: number; message: string };

  getFilteredTemplates: () => Template[];
  updateCategories: () => void;
}

function cloneSampleTemplates(): Template[] {
  return sampleTemplates.map((t) => ({
    ...t,
    id: generateId(),
    variables: t.variables.map((v) => ({ ...v })),
  }));
}

export const useTemplateStore = create<TemplateStore>()(
  persist(
    (set, get) => ({
      templates: cloneSampleTemplates(),
      searchKeyword: '',
      filterCategory: null,
      selectedTemplateId: null,
      editorOpen: false,
      rendererOpen: false,
      editingTemplate: null,
      renderingTemplate: null,
      categories: Array.from(new Set(sampleTemplates.map((t) => t.category))),
      toast: null,

      setSearchKeyword: (keyword) => set({ searchKeyword: keyword }),
      setFilterCategory: (category) => set({ filterCategory: category }),
      setSelectedTemplateId: (id) => set({ selectedTemplateId: id }),

      showToast: (message, type) => {
        set({ toast: { message, type } });
        setTimeout(() => {
          set({ toast: null });
        }, 3000);
      },
      hideToast: () => set({ toast: null }),

      openEditor: (template) => {
        set({
          editorOpen: true,
          editingTemplate: template ? { ...template, variables: template.variables.map((v) => ({ ...v })) } : null,
        });
      },
      closeEditor: () => set({ editorOpen: false, editingTemplate: null }),

      openRenderer: (template) => {
        set({ rendererOpen: true, renderingTemplate: template });
      },
      closeRenderer: () => set({ rendererOpen: false, renderingTemplate: null }),

      addTemplate: (templateData) => {
        const now = new Date().toISOString();
        const newTemplate: Template = {
          ...templateData,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
          lastUsedAt: null,
        };
        const templates = [...get().templates, newTemplate];
        set({ templates });
        get().updateCategories();
        get().showToast('模板创建成功', 'success');
      },

      updateTemplate: (id, data) => {
        const templates = get().templates.map((t) =>
          t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t
        );
        set({ templates });
        get().updateCategories();
        get().showToast('模板更新成功', 'success');
      },

      deleteTemplate: (id) => {
        const templates = get().templates.filter((t) => t.id !== id);
        set({ templates });
        get().updateCategories();
        get().showToast('模板已删除', 'info');
      },

      markAsUsed: (id) => {
        const now = new Date().toISOString();
        const templates = get().templates.map((t) =>
          t.id === id ? { ...t, lastUsedAt: now } : t
        );
        set({ templates });
      },

      restoreDefaults: () => {
        const defaults = cloneSampleTemplates();
        set({ templates: defaults });
        get().updateCategories();
        get().showToast('已恢复默认示例模板', 'success');
      },

      exportTemplates: () => {
        const data = {
          version: '1.0.0',
          exportedAt: new Date().toISOString(),
          templates: get().templates,
        };
        return JSON.stringify(data, null, 2);
      },

      importTemplates: (json) => {
        try {
          const data = JSON.parse(json);
          let imported: Template[];

          if (data.templates && Array.isArray(data.templates)) {
            imported = data.templates;
          } else if (Array.isArray(data)) {
            imported = data;
          } else {
            return { success: false, count: 0, message: '无效的文件格式' };
          }

          const validTemplates: Template[] = [];
          const now = new Date().toISOString();
          for (const t of imported) {
            if (t && t.name && typeof t.content === 'string') {
              validTemplates.push({
                id: t.id && typeof t.id === 'string' ? t.id : generateId(),
                name: String(t.name),
                category: t.category ? String(t.category) : '未分类',
                description: t.description ? String(t.description) : '',
                content: String(t.content),
                variables: Array.isArray(t.variables)
                  ? t.variables
                      .filter((v: Variable) => v && typeof v.name === 'string')
                      .map((v: Variable) => ({
                        name: String(v.name),
                        defaultValue: v.defaultValue ? String(v.defaultValue) : '',
                        description: v.description ? String(v.description) : '',
                      }))
                  : [],
                createdAt: t.createdAt || now,
                updatedAt: t.updatedAt || now,
                lastUsedAt: t.lastUsedAt || null,
              });
            }
          }

          if (validTemplates.length === 0) {
            return { success: false, count: 0, message: '未找到有效的模板数据' };
          }

          const existing = get().templates;
          const existingIds = new Set(existing.map((t) => t.id));
          const merged = [...existing];

          for (const t of validTemplates) {
            if (existingIds.has(t.id)) {
              t.id = generateId();
            }
            merged.push(t);
          }

          set({ templates: merged });
          get().updateCategories();
          return { success: true, count: validTemplates.length, message: `成功导入 ${validTemplates.length} 个模板` };
        } catch {
          return { success: false, count: 0, message: 'JSON 解析失败' };
        }
      },

      getFilteredTemplates: () => {
        const { templates, searchKeyword, filterCategory } = get();
        let result = [...templates];

        if (filterCategory) {
          result = result.filter((t) => t.category === filterCategory);
        }

        if (searchKeyword.trim()) {
          const keyword = searchKeyword.toLowerCase().trim();
          result = result.filter(
            (t) =>
              t.name.toLowerCase().includes(keyword) ||
              t.description.toLowerCase().includes(keyword) ||
              t.category.toLowerCase().includes(keyword) ||
              t.content.toLowerCase().includes(keyword)
          );
        }

        result.sort((a, b) => {
          const timeA = a.lastUsedAt ? new Date(a.lastUsedAt).getTime() : 0;
          const timeB = b.lastUsedAt ? new Date(b.lastUsedAt).getTime() : 0;
          if (timeB !== timeA) return timeB - timeA;
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        });

        return result;
      },

      updateCategories: () => {
        const cats = Array.from(new Set(get().templates.map((t) => t.category))).sort();
        set({ categories: cats });
      },
    }),
    {
      name: 'template-manager-storage',
      partialize: (state) => ({ templates: state.templates }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.categories = Array.from(new Set(state.templates.map((t) => t.category))).sort();
        }
      },
    }
  )
);
