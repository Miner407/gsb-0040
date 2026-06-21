import { Play, Edit2, Trash2, Clock, Hash, ChevronRight, Star, Tag } from 'lucide-react';
import type { Template } from '@/types';
import { useTemplateStore } from '@/store/useTemplateStore';
import { formatDate, extractVariables } from '@/utils/templateParser';

interface Props {
  template: Template;
}

const categoryColors: Record<string, string> = {
  工作沟通: 'from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-400',
  代码开发: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-400',
  日常场景: 'from-violet-500/20 to-violet-600/10 border-violet-500/30 text-violet-400',
  运营推广: 'from-pink-500/20 to-pink-600/10 border-pink-500/30 text-pink-400',
};

const categoryBadgeColors: Record<string, string> = {
  工作沟通: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  代码开发: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  日常场景: 'bg-violet-500/15 text-violet-400 border-violet-500/25',
  运营推广: 'bg-pink-500/15 text-pink-400 border-pink-500/25',
};

export function TemplateCard({ template }: Props) {
  const { openRenderer, openEditor, deleteTemplate, toggleFavorite } = useTemplateStore();
  const variableCount = extractVariables(template.content).length;
  const lastUsed = formatDate(template.lastUsedAt);

  const cardColors =
    categoryColors[template.category] ||
    'from-slate-500/20 to-slate-600/10 border-slate-500/30 text-slate-400';
  const badgeColors =
    categoryBadgeColors[template.category] ||
    'bg-slate-500/15 text-slate-400 border-slate-500/25';

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`确定要删除模板"${template.name}"吗？此操作不可撤销。`)) {
      deleteTemplate(template.id);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    openEditor(template);
  };

  const handleUse = (e: React.MouseEvent) => {
    e.stopPropagation();
    openRenderer(template);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(template.id);
  };

  const contentPreview = template.content.replace(/\{\{\s*[a-zA-Z0-9_]+\s*\}\}/g, '___').slice(0, 120);

  return (
    <div
      onClick={() => openRenderer(template)}
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${cardColors} backdrop-blur-sm p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/30`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-base font-semibold text-white truncate group-hover:text-amber-300 transition-colors">
                {template.name}
              </h3>
              <button
                onClick={handleFavorite}
                className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                  template.isFavorite
                    ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                    : 'text-slate-500 hover:text-amber-400 hover:bg-slate-700/50'
                }`}
                title={template.isFavorite ? '取消收藏' : '添加收藏'}
              >
                <Star
                  className={`w-3.5 h-3.5 ${template.isFavorite ? 'fill-current' : ''}`}
                />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1 h-6 px-2.5 rounded-full border text-xs font-medium ${badgeColors}`}>
                <Hash className="w-3 h-3" />
                {template.category}
              </span>
              {variableCount > 0 && (
                <span className="inline-flex items-center gap-1 h-6 px-2.5 rounded-full bg-slate-700/50 border border-slate-600 text-slate-300 text-xs">
                  {variableCount} 个变量
                </span>
              )}
            </div>
          </div>
          <button
            onClick={handleUse}
            className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/30 hover:from-amber-400 hover:to-orange-400 transition-all opacity-0 group-hover:opacity-100"
            title="使用模板"
          >
            <Play className="w-4 h-4 fill-current" />
          </button>
        </div>

        {template.description && (
          <p className="text-sm text-slate-300/80 mb-3 line-clamp-2">{template.description}</p>
        )}

        {template.tags && template.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {template.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 h-5 px-2 rounded-md bg-slate-800/60 border border-slate-700/50 text-slate-400 text-[11px]"
              >
                <Tag className="w-2.5 h-2.5" />
                {tag}
              </span>
            ))}
            {template.tags.length > 5 && (
              <span className="inline-flex items-center h-5 px-2 rounded-md bg-slate-800/60 border border-slate-700/50 text-slate-500 text-[11px]">
                +{template.tags.length - 5}
              </span>
            )}
          </div>
        )}

        <div className="p-3 rounded-xl bg-black/30 backdrop-blur-sm border border-white/5 mb-4">
          <p className="text-xs text-slate-400 font-mono leading-relaxed truncate">
            {contentPreview}
            {template.content.length > 120 && <span className="text-slate-500">...</span>}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            <span>{lastUsed}</span>
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleEdit}
              className="w-8 h-8 rounded-lg bg-slate-700/60 hover:bg-slate-600/80 text-slate-300 hover:text-white flex items-center justify-center transition-all"
              title="编辑"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleDelete}
              className="w-8 h-8 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-400 hover:text-rose-300 flex items-center justify-center transition-all"
              title="删除"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-50 transition-opacity">
          <ChevronRight className="w-5 h-5 text-slate-500" />
        </div>
      </div>
    </div>
  );
}
