import { useRef } from 'react';
import {
  Search,
  Plus,
  Download,
  Upload,
  RotateCcw,
  Layers,
  X,
} from 'lucide-react';
import { useTemplateStore } from '@/store/useTemplateStore';

export function Toolbar() {
  const {
    searchKeyword,
    setSearchKeyword,
    filterCategory,
    setFilterCategory,
    categories,
    openEditor,
    exportTemplates,
    importTemplates,
    restoreDefaults,
    templates,
    showToast,
  } = useTemplateStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    if (templates.length === 0) {
      showToast('没有可导出的模板', 'error');
      return;
    }
    const json = exportTemplates();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `templates-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('导出成功', 'success');
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const result = importTemplates(text);
      if (result.success) {
        showToast(result.message, 'success');
      } else {
        showToast(result.message, 'error');
      }
    };
    reader.onerror = () => {
      showToast('文件读取失败', 'error');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="sticky top-0 z-30 backdrop-blur-xl bg-slate-900/80 border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Layers className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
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
                placeholder="搜索模板名称、分类或内容..."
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
              onClick={handleImportClick}
              className="h-11 px-4 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 text-sm hover:bg-slate-700/70 hover:border-slate-600 transition-all flex items-center gap-2"
              title="导入 JSON"
            >
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">导入</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              onClick={handleExport}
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

        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-slate-800">
            <span className="text-xs text-slate-500 mr-1 font-medium">分类筛选：</span>
            <button
              onClick={() => setFilterCategory(null)}
              className={`h-8 px-4 rounded-full text-xs font-medium transition-all ${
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
                className={`h-8 px-4 rounded-full text-xs font-medium transition-all ${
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
    </div>
  );
}
