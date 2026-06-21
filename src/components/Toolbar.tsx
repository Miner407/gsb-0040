import {
  Search,
  Plus,
  Download,
  Upload,
  RotateCcw,
  Layers,
  X,
  Star,
  Clock,
  Tag,
  FilterX,
} from 'lucide-react';
import { useTemplateStore } from '@/store/useTemplateStore';
import type { ViewMode } from '@/types';

export function Toolbar() {
  const {
    searchKeyword,
    setSearchKeyword,
    filterCategory,
    setFilterCategory,
    filterTags,
    toggleFilterTag,
    setFilterTags,
    viewMode,
    setViewMode,
    categories,
    allTags,
    openEditor,
    openImportModal,
    openExportModal,
    restoreDefaults,
    templates,
    getViewTemplates,
  } = useTemplateStore();

  const viewModes: { key: ViewMode; label: string; icon: React.ReactNode; count: number }[] = [
    {
      key: 'all',
      label: '全部',
      icon: <Layers className="w-3.5 h-3.5" />,
      count: templates.length,
    },
    {
      key: 'favorites',
      label: '收藏',
      icon: <Star className="w-3.5 h-3.5" />,
      count: templates.filter((t) => t.isFavorite).length,
    },
    {
      key: 'recent',
      label: '最近使用',
      icon: <Clock className="w-3.5 h-3.5" />,
      count: templates.filter((t) => t.lastUsedAt).length,
    },
  ];

  const hasActiveFilters =
    filterCategory !== null || filterTags.length > 0 || searchKeyword.trim() !== '';

  const clearAllFilters = () => {
    setSearchKeyword('');
    setFilterCategory(null);
    setFilterTags([]);
  };

  const currentCount = getViewTemplates().length;

  return (
    <div className="sticky top-0 z-30 backdrop-blur-xl bg-slate-900/80 border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Layers className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1
                className="text-2xl font-bold text-white tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                文本模板管理器
              </h1>
              <p className="text-sm text-slate-400 mt-0.5">本地存储 · 快速生成 · 高效管理</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:flex-none lg:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="搜索模板名称、分类、标签或内容..."
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all"
              />
              {searchKeyword && (
                <button
                  onClick={() => setSearchKeyword('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-700 rounded-md transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-slate-400" />
                </button>
              )}
            </div>

            <button
              onClick={() => openEditor()}
              className="h-11 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:from-amber-400 hover:to-orange-400 transition-all flex items-center gap-2 min-w-[120px] justify-center"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              新建模板
            </button>

            <button
              onClick={openImportModal}
              className="h-11 px-4 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 text-sm hover:bg-slate-700/70 hover:border-slate-600 transition-all flex items-center gap-2"
              title="导入 JSON"
            >
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">导入</span>
            </button>

            <button
              onClick={openExportModal}
              className="h-11 px-4 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 text-sm hover:bg-slate-700/70 hover:border-slate-600 transition-all flex items-center gap-2"
              title="导出 JSON"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">导出</span>
            </button>

            <button
              onClick={restoreDefaults}
              className="h-11 px-4 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 text-sm hover:bg-slate-700/70 hover:border-slate-600 transition-all flex items-center gap-2"
              title="恢复默认示例"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">恢复</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-5 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-800/60 border border-slate-700/50">
            {viewModes.map((vm) => (
              <button
                key={vm.key}
                onClick={() => setViewMode(vm.key)}
                className={`flex items-center gap-1.5 h-9 px-4 rounded-lg text-xs font-medium transition-all ${
                  viewMode === vm.key
                    ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/40'
                }`}
              >
                {vm.icon}
                {vm.label}
                <span
                  className={`inline-flex items-center justify-center h-4 min-w-[20px] px-1.5 rounded-full text-[10px] ${
                    viewMode === vm.key
                      ? 'bg-amber-500/25 text-amber-300'
                      : 'bg-slate-700/60 text-slate-500'
                  }`}
                >
                  {vm.count}
                </span>
              </button>
            ))}
          </div>

          <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3">
            {categories.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-500 mr-0.5 font-medium shrink-0">分类:</span>
                <button
                  onClick={() => setFilterCategory(null)}
                  className={`h-7 px-3 rounded-full text-xs font-medium transition-all ${
                    filterCategory === null
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-600 hover:text-slate-300'
                  }`}
                >
                  全部
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`h-7 px-3 rounded-full text-xs font-medium transition-all ${
                      filterCategory === cat
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-600 hover:text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium shrink-0">
              共 <span className="text-amber-400 font-semibold">{currentCount}</span> 个
            </span>
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 h-7 px-3 rounded-full text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/25 hover:bg-rose-500/20 transition-all"
              >
                <FilterX className="w-3 h-3" />
                清除筛选
              </button>
            )}
          </div>
        </div>

        {allTags.length > 0 && (
          <div className="flex flex-wrap items-start gap-2 mt-4 pt-4 border-t border-slate-800/50">
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium shrink-0 mt-0.5">
              <Tag className="w-3 h-3" />
              标签:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {allTags.map((tag) => {
                const isActive = filterTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleFilterTag(tag)}
                    className={`inline-flex items-center gap-1 h-6 px-2.5 rounded-md text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40'
                        : 'bg-slate-800/40 text-slate-400 border border-slate-700/50 hover:border-slate-600 hover:text-slate-300'
                    }`}
                  >
                    {tag}
                    {isActive && <X className="w-3 h-3" />}
                  </button>
                );
              })}
              {filterTags.length > 0 && (
                <button
                  onClick={() => setFilterTags([])}
                  className="inline-flex items-center gap-1 h-6 px-2 rounded-md text-xs text-slate-500 hover:text-slate-300 transition-all"
                >
                  清除
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
