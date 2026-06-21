import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Template, Variable, ViewMode, ExportScope } from '@/types';
import { sampleTemplates } from '@/data/sampleTemplates';
import { generateId } from '@/utils/templateParser';

interface ImportPreviewResult {
  validTemplates: Template[];
  duplicateNames: string[];
  totalCount: number;
}

interface TemplateStore {
  templates: Template[];
  searchKeyword: string;
  filterCategory: string | null;
  filterTags: string[];
  viewMode: ViewMode;
  selectedTemplateId: string | null;
  editorOpen: boolean;
  rendererOpen: boolean;
  importModalOpen: boolean;
  exportModalOpen: boolean;
  editingTemplate: Template | null;
  renderingTemplate: Template | null;
  categories: string[];
  allTags: string[];
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  pendingImport: ImportPreviewResult | null;
  pendingExportScope: ExportScope;

  setSearchKeyword: (keyword: string) => void;
  setFilterCategory: (category: string | null) => void;
  setFilterTags: (tags: string[]) => void;
  toggleFilterTag: (tag: string) => void;
  setViewMode: (mode: ViewMode) => void;
  setSelectedTemplateId: (id: string | null) => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  hideToast: () => void;

  openEditor: (template?: Template | null) => void;
  closeEditor: () => void;
  openRenderer: (template: Template) => void;
  closeRenderer: () => void;
  openImportModal: () => void;
  closeImportModal: () => void;
  openExportModal: () => void;
  closeExportModal: () => void;
  setPendingExportScope: (scope: ExportScope) => void;

  addTemplate: (template: Omit<Template, 'id' | 'createdAt' | 'updatedAt' | 'lastUsedAt' | 'isFavorite'>) => void;
  updateTemplate: (id: string, data: Partial<Template>) => void;
  deleteTemplate: (id: string) => void;
  toggleFavorite: (id: string) => void;
  markAsUsed: (id: string) => void;
  restoreDefaults: () => void;

  exportTemplates: (scope: ExportScope) => string;
  previewImport: (json: string) => ImportPreviewResult | { error: string };
  confirmImport: (mode: 'overwrite' | 'append') => { success: boolean; count: number; message: string };
  clearPendingImport: () => void;

  getFilteredTemplates: () => Template[];
  getViewTemplates: () => Template[];
  getExportTemplates: (scope: ExportScope) => Template[];
  updateCategories: () => void;
  updateAllTags: () => void;
}

function cloneSampleTemplates(): Template[] {
  return sampleTemplates.map((t) => ({
    ...t,
    id: generateId(),
    tags: [...(t.tags || [])],
    variables: t.variables.map((v) => ({ ...v })),
  }));
}

export const useTemplateStore = create<TemplateStore>()(
  persist(
    (set, get) => ({
      templates: cloneSampleTemplates(),
      searchKeyword: '',
      filterCategory: null,
      filterTags: [],
      viewMode: 'all',
      selectedTemplateId: null,
      editorOpen: false,
      rendererOpen: false,
      importModalOpen: false,
      exportModalOpen: false,
      editingTemplate: null,
      renderingTemplate: null,
      categories: Array.from(new Set(sampleTemplates.map((t) => t.category))),
      allTags: Array.from(new Set(sampleTemplates.flatMap((t) => t.tags || []))).sort(),
      toast: null,
      pendingImport: null,
      pendingExportScope: 'all',

      setSearchKeyword: (keyword) => set({ searchKeyword: keyword }),
      setFilterCategory: (category) => set({ filterCategory: category }),
      setFilterTags: (tags) => set({ filterTags: tags }),
      toggleFilterTag: (tag) =>
        set((state) => ({
          filterTags: state.filterTags.includes(tag)
            ? state.filterTags.filter((t) => t !== tag)
            : [...state.filterTags, tag],
        })),
      setViewMode: (mode) => set({ viewMode: mode }),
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
          editingTemplate: template
            ? {
                ...template,
                tags: [...(template.tags || [])],
                variables: template.variables.map((v) => ({ ...v })),
              }
            : null,
        });
      },
      closeEditor: () => set({ editorOpen: false, editingTemplate: null }),

      openRenderer: (template) => {
        set({ rendererOpen: true, renderingTemplate: template });
      },
      closeRenderer: () => set({ rendererOpen: false, renderingTemplate: null }),

      openImportModal: () => set({ importModalOpen: true }),
      closeImportModal: () => set({ importModalOpen: false, pendingImport: null }),
      openExportModal: () => set({ exportModalOpen: true, pendingExportScope: 'all' }),
      closeExportModal: () => set({ exportModalOpen: false }),
      setPendingExportScope: (scope) => set({ pendingExportScope: scope }),

      addTemplate: (templateData) => {
        const now = new Date().toISOString();
        const newTemplate: Template = {
          ...templateData,
          tags: templateData.tags || [],
          id: generateId(),
          isFavorite: false,
          createdAt: now,
          updatedAt: now,
          lastUsedAt: null,
        };
        const templates = [...get().templates, newTemplate];
        set({ templates });
        get().updateCategories();
        get().updateAllTags();
        get().showToast('模板创建成功', 'success');
      },

      updateTemplate: (id, data) => {
        const templates = get().templates.map((t) =>
          t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t
        );
        set({ templates });
        get().updateCategories();
        get().updateAllTags();
        get().showToast('模板更新成功', 'success');
      },

      deleteTemplate: (id) => {
        const templates = get().templates.filter((t) => t.id !== id);
        set({ templates });
        get().updateCategories();
        get().updateAllTags();
        get().showToast('模板已删除', 'info');
      },

      toggleFavorite: (id) => {
        const templates = get().templates.map((t) =>
          t.id === id ? { ...t, isFavorite: !t.isFavorite, updatedAt: new Date().toISOString() } : t
        );
        set({ templates });
        const tpl = templates.find((t) => t.id === id);
        get().showToast(tpl?.isFavorite ? '已添加收藏' : '已取消收藏', 'success');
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
        set({ templates: defaults, filterTags: [], filterCategory: null, searchKeyword: '' });
        get().updateCategories();
        get().updateAllTags();
        get().showToast('已恢复默认示例模板', 'success');
      },

      getExportTemplates: (scope) => {
        const state = get();
        switch (scope) {
          case 'favorites':
            return state.templates.filter((t) => t.isFavorite);
          case 'filtered':
            return state.getFilteredTemplates();
          case 'all':
          default:
            return state.templates;
        }
      },

      exportTemplates: (scope) => {
        const templates = get().getExportTemplates(scope);
        const data = {
          version: '1.1.0',
          exportedAt: new Date().toISOString(),
          exportScope: scope,
          templates,
        };
        return JSON.stringify(data, null, 2);
      },

      previewImport: (json) => {
        try {
          const data = JSON.parse(json);
          let imported: Template[];

          if (data.templates && Array.isArray(data.templates)) {
            imported = data.templates;
          } else if (Array.isArray(data)) {
            imported = data;
          } else {
            return { error: '无效的文件格式' };
          }

          const validTemplates: Template[] = [];
          const now = new Date().toISOString();
          for (const t of imported) {
            if (t && t.name && typeof t.content === 'string') {
              validTemplates.push({
                id: t.id && typeof t.id === 'string' ? t.id : generateId(),
                name: String(t.name),
                category: t.category ? String(t.category) : '未分类',
                tags: Array.isArray(t.tags) ? t.tags.filter((tag) => typeof tag === 'string') : [],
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
                isFavorite: typeof t.isFavorite === 'boolean' ? t.isFavorite : false,
                createdAt: t.createdAt || now,
                updatedAt: t.updatedAt || now,
                lastUsedAt: t.lastUsedAt || null,
              });
            }
          }

          if (validTemplates.length === 0) {
            return { error: '未找到有效的模板数据' };
          }

          const existingNames = new Set(get().templates.map((t) => t.name));
          const duplicateNames = validTemplates
            .filter((t) => existingNames.has(t.name))
            .map((t) => t.name);

          const result: ImportPreviewResult = {
            validTemplates,
            duplicateNames,
            totalCount: validTemplates.length,
          };

          set({ pendingImport: result });
          return result;
        } catch {
          return { error: 'JSON 解析失败' };
        }
      },

      confirmImport: (mode) => {
        const pending = get().pendingImport;
        if (!pending) {
          return { success: false, count: 0, message: '没有待导入的数据' };
        }

        let templates: Template[];
        const now = new Date().toISOString();

        if (mode === 'overwrite') {
          templates = pending.validTemplates.map((t) => ({
            ...t,
            id: generateId(),
            createdAt: now,
            updatedAt: now,
          }));
        } else {
          const existing = get().templates;
          const existingNames = new Set(existing.map((t) => t.name));
          templates = [...existing];

          for (const t of pending.validTemplates) {
            if (existingNames.has(t.name)) {
              templates.push({
                ...t,
                id: generateId(),
                name: `${t.name} (导入)`,
                createdAt: now,
                updatedAt: now,
              });
            } else {
              templates.push({
                ...t,
                id: generateId(),
                createdAt: now,
                updatedAt: now,
              });
            }
          }
        }

        set({ templates, pendingImport: null, importModalOpen: false });
        get().updateCategories();
        get().updateAllTags();
        return {
          success: true,
          count: pending.validTemplates.length,
          message: `成功导入 ${pending.validTemplates.length} 个模板`,
        };
      },

      clearPendingImport: () => set({ pendingImport: null }),

      getFilteredTemplates: () => {
        const { templates, searchKeyword, filterCategory, filterTags } = get();
        let result = [...templates];

        if (filterCategory) {
          result = result.filter((t) => t.category === filterCategory);
        }

        if (filterTags.length > 0) {
          result = result.filter((t) =>
            filterTags.every((tag) => t.tags && t.tags.includes(tag))
          );
        }

        if (searchKeyword.trim()) {
          const keyword = searchKeyword.toLowerCase().trim();
          result = result.filter(
            (t) =>
              t.name.toLowerCase().includes(keyword) ||
              t.description.toLowerCase().includes(keyword) ||
              t.category.toLowerCase().includes(keyword) ||
              t.content.toLowerCase().includes(keyword) ||
              (t.tags && t.tags.some((tag) => tag.toLowerCase().includes(keyword)))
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

      getViewTemplates: () => {
        const { viewMode, getFilteredTemplates } = get();
        const filtered = getFilteredTemplates();

        switch (viewMode) {
          case 'favorites':
            return filtered.filter((t) => t.isFavorite);
          case 'recent':
            return filtered
              .filter((t) => t.lastUsedAt)
              .sort((a, b) => {
                const timeA = a.lastUsedAt ? new Date(a.lastUsedAt).getTime() : 0;
                const timeB = b.lastUsedAt ? new Date(b.lastUsedAt).getTime() : 0;
                return timeB - timeA;
              });
          case 'all':
          default:
            return filtered;
        }
      },

      updateCategories: () => {
        const cats = Array.from(new Set(get().templates.map((t) => t.category))).sort();
        set({ categories: cats });
      },

      updateAllTags: () => {
        const tags = Array.from(new Set(get().templates.flatMap((t) => t.tags || []))).sort();
        set({ allTags: tags });
      },
    }),
    {
      name: 'template-manager-storage',
      partialize: (state) => ({ templates: state.templates }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.categories = Array.from(new Set(state.templates.map((t) => t.category))).sort();
          state.allTags = Array.from(new Set(state.templates.flatMap((t) => t.tags || []))).sort();
        }
      },
    }
  )
);
