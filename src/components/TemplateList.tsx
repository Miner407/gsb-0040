import { useTemplateStore } from '@/store/useTemplateStore';
import { TemplateCard } from './TemplateCard';
import { EmptyState } from './EmptyState';

export function TemplateList() {
  const templates = useTemplateStore((state) => state.templates);
  const viewMode = useTemplateStore((state) => state.viewMode);
  const searchKeyword = useTemplateStore((state) => state.searchKeyword);
  const filterCategory = useTemplateStore((state) => state.filterCategory);
  const filterTags = useTemplateStore((state) => state.filterTags);
  const getViewTemplates = useTemplateStore((state) => state.getViewTemplates);

  const viewTemplates = getViewTemplates();

  if (templates.length === 0) {
    return <EmptyState variant="empty" />;
  }

  if (viewTemplates.length === 0) {
    return (
      <EmptyState
        variant="no-results"
        viewMode={viewMode}
        searchKeyword={searchKeyword}
        filterCategory={filterCategory}
        filterTags={filterTags}
      />
    );
  }

  const viewLabels: Record<string, string> = {
    all: '全部模板',
    favorites: '收藏模板',
    recent: '最近使用',
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-slate-400">
          <span className="text-slate-300 font-medium">{viewLabels[viewMode]}</span>
          {' · '}
          共找到 <span className="text-amber-400 font-semibold">{viewTemplates.length}</span> 个模板
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {viewTemplates.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>
    </div>
  );
}
