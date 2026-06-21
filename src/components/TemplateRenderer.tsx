import { useState, useEffect, useMemo } from 'react';
import {
  Copy,
  Check,
  AlertTriangle,
  CheckCircle2,
  X,
  RotateCcw,
  Sparkles,
  Hash,
} from 'lucide-react';
import { Modal } from './Modal';
import { useTemplateStore } from '@/store/useTemplateStore';
import { renderTemplate, extractVariables } from '@/utils/templateParser';
import { copyToClipboard } from '@/utils/clipboard';

export function TemplateRenderer() {
  const {
    rendererOpen,
    closeRenderer,
    renderingTemplate,
    markAsUsed,
    showToast,
  } = useTemplateStore();

  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (rendererOpen && renderingTemplate) {
      const initialValues: Record<string, string> = {};
      for (const v of renderingTemplate.variables) {
        initialValues[v.name] = v.defaultValue || '';
      }
      setValues(initialValues);
      setCopied(false);
    }
  }, [rendererOpen, renderingTemplate]);

  const result = useMemo(() => {
    if (!renderingTemplate) return { text: '', missingVariables: [] };
    return renderTemplate(renderingTemplate.content, renderingTemplate.variables, values);
  }, [renderingTemplate, values]);

  const contentVarNames = useMemo(() => {
    if (!renderingTemplate) return [];
    return extractVariables(renderingTemplate.content);
  }, [renderingTemplate]);

  const handleValueChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = async () => {
    const success = await copyToClipboard(result.text);
    if (success) {
      setCopied(true);
      if (renderingTemplate) {
        markAsUsed(renderingTemplate.id);
      }
      showToast('已复制到剪贴板', 'success');
      setTimeout(() => setCopied(false), 2000);
    } else {
      showToast('复制失败，请手动复制', 'error');
    }
  };

  const handleReset = () => {
    if (!renderingTemplate) return;
    const initialValues: Record<string, string> = {};
    for (const v of renderingTemplate.variables) {
      initialValues[v.name] = v.defaultValue || '';
    }
    setValues(initialValues);
    setCopied(false);
  };

  const fillMissingWithEmpty = () => {
    const newValues = { ...values };
    for (const name of result.missingVariables) {
      if (!newValues[name]) newValues[name] = '';
    }
    setValues(newValues);
  };

  const renderTextWithHighlight = (text: string, missing: string[]) => {
    if (missing.length === 0) {
      return <span className="whitespace-pre-wrap break-words">{text}</span>;
    }

    const parts: React.ReactNode[] = [];
    const regex = /\{\{\s*([^\s{}][^{}]*?)\s*\}\}/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let key = 0;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(
          <span key={key++} className="whitespace-pre-wrap break-words">
            {text.slice(lastIndex, match.index)}
          </span>
        );
      }

      const varName = match[1].trim();
      const isMissing = missing.includes(varName);

      parts.push(
        <span
          key={key++}
          className={`inline-block px-1.5 py-0.5 rounded-md font-mono text-sm mx-0.5 ${
            isMissing
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 underline decoration-rose-400 decoration-wavy underline-offset-2'
              : 'bg-slate-700/50 text-slate-300 border border-slate-600'
          }`}
        >
          {match[0]}
        </span>
      );

      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(
        <span key={key++} className="whitespace-pre-wrap break-words">
          {text.slice(lastIndex)}
        </span>
      );
    }

    return <>{parts}</>;
  };

  if (!renderingTemplate) return null;

  return (
    <Modal
      open={rendererOpen}
      onClose={closeRenderer}
      title={renderingTemplate.name}
      subtitle={renderingTemplate.description || `分类：${renderingTemplate.category}`}
      maxWidth="max-w-5xl"
    >
      <div className="px-6 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                填写变量
              </h3>
              <span className="inline-flex items-center gap-1 h-6 px-2.5 rounded-full bg-slate-800/60 border border-slate-700 text-slate-400 text-xs">
                <Hash className="w-3 h-3" />
                {renderingTemplate.category}
              </span>
            </div>

            {contentVarNames.length === 0 ? (
              <div className="p-6 rounded-xl bg-slate-800/30 border border-slate-700/50 text-center">
                <p className="text-sm text-slate-400">此模板不包含变量，可直接复制使用</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar pr-1">
                {renderingTemplate.variables
                  .filter((v) => contentVarNames.includes(v.name))
                  .map((variable) => {
                    const isMissing = result.missingVariables.includes(variable.name);
                    return (
                      <div
                        key={variable.name}
                        className={`p-4 rounded-xl border transition-all ${
                          isMissing
                            ? 'bg-rose-500/5 border-rose-500/30'
                            : values[variable.name]
                              ? 'bg-emerald-500/5 border-emerald-500/20'
                              : 'bg-slate-800/30 border-slate-700/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <label className="text-sm font-medium text-slate-200 flex items-center gap-2">
                            <code className="px-1.5 py-0.5 rounded bg-slate-900/70 border border-slate-700 text-amber-300 font-mono text-xs">
                              {'{{' + variable.name + '}}'}
                            </code>
                            {isMissing && (
                              <span className="inline-flex items-center gap-1 text-xs text-rose-400 font-medium">
                                <AlertTriangle className="w-3 h-3" />
                                待填写
                              </span>
                            )}
                            {!isMissing && values[variable.name] && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            )}
                          </label>
                        </div>
                        {variable.description && (
                          <p className="text-xs text-slate-500 mb-2 leading-relaxed">
                            {variable.description}
                          </p>
                        )}
                        <textarea
                          value={values[variable.name] || ''}
                          onChange={(e) => handleValueChange(variable.name, e.target.value)}
                          rows={variable.defaultValue && variable.defaultValue.includes('\n') ? 3 : 1}
                          placeholder={variable.defaultValue ? `默认：${variable.defaultValue.slice(0, 40)}${variable.defaultValue.length > 40 ? '...' : ''}` : `请输入${variable.name}...`}
                          className={`w-full min-h-[40px] px-3 py-2.5 rounded-lg bg-slate-950/60 border text-slate-200 placeholder-slate-500 text-sm font-mono focus:outline-none focus:ring-2 transition-all resize-y ${
                            isMissing
                              ? 'border-rose-500/40 focus:border-rose-500 focus:ring-rose-500/15'
                              : 'border-slate-700 focus:border-amber-500/50 focus:ring-amber-500/15'
                          }`}
                        />
                      </div>
                    );
                  })}
              </div>
            )}
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                {result.missingVariables.length > 0 ? (
                  <>
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    渲染预览
                    <span className="inline-flex items-center h-5 px-2 rounded-full bg-amber-500/15 text-amber-400 text-xs font-medium border border-amber-500/25">
                      {result.missingVariables.length} 个未填写
                    </span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    渲染预览
                    <span className="inline-flex items-center h-5 px-2 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-medium border border-emerald-500/25">
                      已就绪
                    </span>
                  </>
                )}
              </h3>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-slate-800/60 border border-slate-700 text-slate-400 text-xs hover:bg-slate-700/60 hover:text-slate-200 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重置
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-slate-700/60 bg-gradient-to-br from-slate-950/80 to-slate-900/60">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/80 border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                </div>
                <span className="ml-2 text-xs text-slate-500 font-mono">rendered-output.txt</span>
                <span className="ml-auto text-xs text-slate-600">
                  {result.text.length} 字符
                </span>
              </div>
              <div className="p-5 min-h-[320px] max-h-[500px] overflow-y-auto custom-scrollbar">
                <pre className="text-sm text-slate-200 font-mono leading-relaxed">
                  {renderTextWithHighlight(result.text, result.missingVariables)}
                </pre>
              </div>
            </div>

            {result.missingVariables.length > 0 && (
              <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-500/8 border border-amber-500/25">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-amber-300 font-medium mb-1">
                    还有 {result.missingVariables.length} 个变量未填写
                  </p>
                  <p className="text-xs text-amber-400/70 leading-relaxed">
                    未填写的变量将以{' '}
                    <code className="px-1 py-0.5 rounded bg-slate-900/50 font-mono">
                      {'{{变量名}}'}
                    </code>{' '}
                    形式保留在输出中。已填写默认值的变量会自动填充。
                  </p>
                  <button
                    onClick={fillMissingWithEmpty}
                    className="mt-2 text-xs text-amber-400 hover:text-amber-300 underline underline-offset-2 transition-colors"
                  >
                    仍要复制（保持占位符）
                  </button>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                onClick={handleCopy}
                disabled={result.missingVariables.length > 0}
                className={`flex-1 h-12 px-6 rounded-xl font-medium text-sm shadow-lg transition-all flex items-center justify-center gap-2 ${
                  result.missingVariables.length > 0
                    ? 'bg-slate-800/60 border border-slate-700 text-slate-500 cursor-not-allowed'
                    : copied
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald-500/25'
                      : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-orange-500/25 hover:shadow-orange-500/40 hover:from-amber-400 hover:to-orange-400'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-5 h-5" />
                    已复制成功
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5" />
                    {result.missingVariables.length > 0
                      ? '请先填写所有变量'
                      : '复制到剪贴板'}
                  </>
                )}
              </button>
              {result.missingVariables.length > 0 && (
                <button
                  onClick={handleCopy}
                  className="shrink-0 h-12 px-5 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-700/70 hover:border-slate-600 transition-all flex items-center gap-2"
                  title="强制复制，保留未填充的占位符"
                >
                  <Copy className="w-4 h-4" />
                  强制复制
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
