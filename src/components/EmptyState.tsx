import { FileText, SearchX, RotateCcw, Plus } from 'lucide-react';
import { useTemplateStore } from '@/store/useTemplateStore';

interface Props {
  variant: 'empty' | 'no-results';
  searchKeyword?: string;
  filterCategory?: string | null;
}

export function EmptyState({ variant, searchKeyword, filterCategory }: Props) {
  const { restoreDefaults, openEditor, setSearchKeyword, setFilterCategory } = useTemplateStore();

  if (variant === 'empty') {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-slate-700 shadow-xl">
            <FileText className="w-12 h-12 text-slate-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">还没有模板</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            开始创建您的第一个文本模板，或恢复内置示例模板来快速体验功能。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => openEditor()}
              className="h-12 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:from-amber-400 hover:to-orange-400 transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" strokeWidth={2.5} />
              创建模板
            </button>
            <button
              onClick={restoreDefaults}
              className="h-12 px-6 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 font-medium hover:bg-slate-700/70 hover:border-slate-600 transition-all flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              恢复示例模板
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="text-center">
        <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-slate-700 shadow-xl">
          <SearchX className="w-12 h-12 text-slate-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">未找到匹配的模板</h2>
        <p className="text-slate-400 mb-2 leading-relaxed">
          {searchKeyword && `关键词"${searchKeyword}"`}
          {searchKeyword && filterCategory && ' + '}
          {filterCategory && `分类"${filterCategory}"`}
        </p>
        <p className="text-slate-500 text-sm mb-8">尝试调整搜索条件或清除筛选</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {searchKeyword && (
            <button
              onClick={() => setSearchKeyword('')}
              className="h-11 px-5 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 text-sm hover:bg-slate-700/70 transition-all"
            >
              清除关键词
            </button>
          )}
          {filterCategory && (
            <button
              onClick={() => setFilterCategory(null)}
              className="h-11 px-5 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 text-sm hover:bg-slate-700/70 transition-all"
            >
              清除分类筛选
            </button>
          )}
          <button
            onClick={() => openEditor()}
            className="h-11 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-medium shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            新建模板
          </button>
        </div>
      </div>
    </div>
  );
}
