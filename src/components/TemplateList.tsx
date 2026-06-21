import { useMemo } from 'react';
import { useTemplateStore } from '@/store/useTemplateStore';
import { TemplateCard } from './TemplateCard';
import { EmptyState } from './EmptyState';

export function TemplateList() {
  const templates = useTemplateStore((state) => state.templates);
  const searchKeyword = useTemplateStore((state) => state.searchKeyword);
  const filterCategory = useTemplateStore((state) => state.filterCategory);

  const filteredTemplates = useMemo(() => {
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
  }, [templates, searchKeyword, filterCategory]);

  if (templates.length === 0) {
    return <EmptyState variant="empty" />;
  }

  if (filteredTemplates.length === 0) {
    return (
      <EmptyState
        variant="no-results"
        searchKeyword={searchKeyword}
        filterCategory={filterCategory}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-slate-400">
          共找到 <span className="text-amber-400 font-semibold">{filteredTemplates.length}</span> 个模板
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredTemplates.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>
    </div>
  );
}
