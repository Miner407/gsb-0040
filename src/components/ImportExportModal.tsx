import { useState, useRef } from 'react';
import {
  Upload,
  Download,
  FileJson,
  AlertTriangle,
  CheckCircle2,
  Layers,
  Star,
  Filter,
  X,
  FileCheck,
} from 'lucide-react';
import { Modal } from './Modal';
import { useTemplateStore } from '@/store/useTemplateStore';
import type { ExportScope } from '@/types';

type DialogMode = 'import' | 'export';

export function ImportExportModal() {
  const {
    importModalOpen,
    exportModalOpen,
    closeImportModal,
    closeExportModal,
    pendingImport,
    previewImport,
    confirmImport,
    clearPendingImport,
    pendingExportScope,
    setPendingExportScope,
    exportTemplates,
    getExportTemplates,
    templates,
    getFilteredTemplates,
    showToast,
  } = useTemplateStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<DialogMode>('import');
  const [parseError, setParseError] = useState<string>('');

  const open = importModalOpen || exportModalOpen;

  const handleClose = () => {
    if (mode === 'import') {
      closeImportModal();
    } else {
      closeExportModal();
    }
    clearPendingImport();
    setParseError('');
  };

  const handleOpen = () => {
    if (importModalOpen) {
      setMode('import');
      clearPendingImport();
      setParseError('');
    } else if (exportModalOpen) {
      setMode('export');
      setPendingExportScope('all');
    }
  };

  if (open) {
    setTimeout(handleOpen, 0);
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const result = previewImport(text);
      if ('error' in result) {
        setParseError(result.error);
      } else {
        setParseError('');
      }
    };
    reader.onerror = () => {
      setParseError('文件读取失败');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmImport = (importMode: 'overwrite' | 'append') => {
    const result = confirmImport(importMode);
    if (result.success) {
      showToast(result.message, 'success');
    } else {
      showToast(result.message, 'error');
    }
  };

  const handleExport = () => {
    const scopeTemplates = getExportTemplates(pendingExportScope);
    if (scopeTemplates.length === 0) {
      showToast('没有可导出的模板', 'error');
      return;
    }
    const json = exportTemplates(pendingExportScope);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `templates-${pendingExportScope}-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`成功导出 ${scopeTemplates.length} 个模板`, 'success');
    closeExportModal();
  };

  const exportScopeOptions: { key: ExportScope; label: string; icon: React.ReactNode; desc: string }[] = [
    {
      key: 'all',
      label: '全部模板',
      icon: <Layers className="w-4 h-4" />,
      desc: `共 ${templates.length} 个模板`,
    },
    {
      key: 'filtered',
      label: '当前筛选结果',
      icon: <Filter className="w-4 h-4" />,
      desc: `共 ${getFilteredTemplates().length} 个模板`,
    },
    {
      key: 'favorites',
      label: '仅收藏模板',
      icon: <Star className="w-4 h-4" />,
      desc: `共 ${templates.filter((t) => t.isFavorite).length} 个模板`,
    },
  ];

  if (!open) return null;

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={mode === 'import' ? '导入模板' : '导出模板'}
      subtitle={mode === 'import' ? '从 JSON 文件导入模板数据' : '选择导出范围并下载 JSON 文件'}
      maxWidth="max-w-xl"
    >
      <div className="px-6 py-5">
        {mode === 'import' && (
          <div className="space-y-5 animate-fade-in">
            {!pendingImport && !parseError && (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500/20 to-indigo-500/10 border border-blue-500/30 flex items-center justify-center mb-5">
                  <FileJson className="w-10 h-10 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">选择 JSON 文件</h3>
                <p className="text-sm text-slate-400 mb-6 text-center">
                  支持导出的模板 JSON 文件，导入前将预览内容和冲突情况
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="h-12 px-8 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-medium text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:from-blue-400 hover:to-indigo-400 transition-all flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  选择文件
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            )}

            {parseError && (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-rose-500/20 to-red-500/10 border border-rose-500/30 flex items-center justify-center mb-5">
                  <AlertTriangle className="w-10 h-10 text-rose-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">解析失败</h3>
                <p className="text-sm text-rose-400 mb-6 text-center">{parseError}</p>
                <button
                  onClick={() => {
                    setParseError('');
                    clearPendingImport();
                    fileInputRef.current?.click();
                  }}
                  className="h-11 px-6 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-700/70 transition-all flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  重新选择文件
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            )}

            {pendingImport && (
              <div className="space-y-5">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-800/40 border border-slate-700/60">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0">
                    <FileCheck className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-white mb-1">导入预览</h4>
                    <p className="text-sm text-slate-400">
                      文件中共识别到{' '}
                      <span className="text-emerald-400 font-semibold">
                        {pendingImport.totalCount}
                      </span>{' '}
                      个有效模板
                    </p>
                  </div>
                </div>

                {pendingImport.duplicateNames.length > 0 && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/8 border border-amber-500/25">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-amber-300 mb-1">发现重名模板</h4>
                      <p className="text-xs text-amber-400/80 mb-2">
                        以下 {pendingImport.duplicateNames.length} 个模板名称已存在：
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {pendingImport.duplicateNames.slice(0, 6).map((name) => (
                          <span
                            key={name}
                            className="inline-flex items-center h-6 px-2.5 rounded-md bg-amber-500/15 border border-amber-500/25 text-amber-400 text-xs truncate max-w-[150px]"
                          >
                            {name}
                          </span>
                        ))}
                        {pendingImport.duplicateNames.length > 6 && (
                          <span className="inline-flex items-center h-6 px-2 rounded-md bg-amber-500/10 text-amber-400/70 text-xs">
                            +{pendingImport.duplicateNames.length - 6} 更多
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleConfirmImport('overwrite')}
                    className="p-4 rounded-xl bg-rose-500/8 border border-rose-500/25 hover:bg-rose-500/15 transition-all text-left group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <X className="w-4 h-4 text-rose-400" />
                      <span className="text-sm font-semibold text-rose-300">覆盖现有</span>
                    </div>
                    <p className="text-xs text-rose-400/70 leading-relaxed">
                      删除所有现有模板，用导入的模板替换
                    </p>
                  </button>
                  <button
                    onClick={() => handleConfirmImport('append')}
                    className="p-4 rounded-xl bg-emerald-500/8 border border-emerald-500/25 hover:bg-emerald-500/15 transition-all text-left group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="text-sm font-semibold text-emerald-300">追加导入</span>
                    </div>
                    <p className="text-xs text-emerald-400/70 leading-relaxed">
                      保留现有模板，重名模板自动添加 "(导入)" 后缀
                    </p>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {mode === 'export' && (
          <div className="space-y-5 animate-fade-in">
            <p className="text-sm text-slate-400">
              选择要导出的模板范围，导出为 JSON 文件，可用于备份或分享。
            </p>
            <div className="space-y-2.5">
              {exportScopeOptions.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setPendingExportScope(opt.key)}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                    pendingExportScope === opt.key
                      ? 'bg-amber-500/10 border-amber-500/40 shadow-sm shadow-amber-500/10'
                      : 'bg-slate-800/40 border-slate-700/60 hover:border-slate-600 hover:bg-slate-800/60'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      pendingExportScope === opt.key
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-slate-700/60 text-slate-400'
                    }`}
                  >
                    {opt.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-sm font-medium ${
                        pendingExportScope === opt.key ? 'text-amber-300' : 'text-white'
                      }`}
                    >
                      {opt.label}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      pendingExportScope === opt.key
                        ? 'border-amber-500 bg-amber-500'
                        : 'border-slate-600'
                    }`}
                  >
                    {pendingExportScope === opt.key && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {mode === 'export' && (
        <div className="sticky bottom-0 z-10 px-6 py-4 bg-slate-900/95 backdrop-blur border-t border-slate-800">
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={handleClose}
              className="h-11 px-5 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-700/70 transition-all flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              取消
            </button>
            <button
              onClick={handleExport}
              className="h-11 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-medium shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:from-emerald-400 hover:to-teal-400 transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              确认导出
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
