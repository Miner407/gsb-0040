import { useState, useEffect } from 'react';
import { FileText, Type, Braces, Save, X, AlertCircle, Sparkles, Info, Tag, Plus, XCircle } from 'lucide-react';
import { Modal } from './Modal';
import { useTemplateStore } from '@/store/useTemplateStore';
import type { Variable } from '@/types';
import { syncVariablesWithContent, extractVariables } from '@/utils/templateParser';

type TabType = 'basic' | 'content' | 'variables';

export function TemplateEditor() {
  const {
    editorOpen,
    closeEditor,
    editingTemplate,
    addTemplate,
    updateTemplate,
    categories,
    allTags,
    showToast,
  } = useTemplateStore();

  const [activeTab, setActiveTab] = useState<TabType>('basic');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [variables, setVariables] = useState<Variable[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [newTagInput, setNewTagInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (editorOpen) {
      if (editingTemplate) {
        setName(editingTemplate.name);
        setCategory(editingTemplate.category);
        setDescription(editingTemplate.description);
        setContent(editingTemplate.content);
        setVariables(editingTemplate.variables.map((v) => ({ ...v })));
        setTags([...(editingTemplate.tags || [])]);
      } else {
        setName('');
        setCategory(categories[0] || '工作沟通');
        setDescription('');
        setContent('');
        setVariables([]);
        setTags([]);
      }
      setActiveTab('basic');
      setErrors({});
      setNewCategory('');
      setNewTagInput('');
    }
  }, [editorOpen, editingTemplate, categories]);

  useEffect(() => {
    if (editorOpen) {
      const synced = syncVariablesWithContent(content, variables);
      const changed =
        synced.length !== variables.length ||
        synced.some((v, i) => !variables[i] || v.name !== variables[i].name);
      if (changed) {
        setVariables(synced);
      }
    }
  }, [content, editorOpen, variables]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = '请输入模板名称';
    if (!category.trim() && !newCategory.trim()) newErrors.category = '请选择或输入分类';
    if (!content.trim()) newErrors.content = '请输入模板内容';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) {
      showToast('请完善必填信息', 'error');
      setActiveTab(errors.content ? 'content' : errors.name ? 'basic' : activeTab);
      return;
    }

    const finalCategory = newCategory.trim() || category.trim();
    const finalTags = Array.from(new Set(tags.map((t) => t.trim()).filter((t) => t.length > 0)));
    const data = {
      name: name.trim(),
      category: finalCategory,
      description: description.trim(),
      content: content,
      variables: variables,
      tags: finalTags,
    };

    if (editingTemplate) {
      updateTemplate(editingTemplate.id, data);
    } else {
      addTemplate(data);
    }
    closeEditor();
  };

  const updateVariable = (name: string, field: keyof Variable, value: string) => {
    setVariables((prev) =>
      prev.map((v) => (v.name === name ? { ...v, [field]: value } : v))
    );
  };

  const insertVariablePlaceholder = () => {
    const varName = prompt('请输入变量名（除空格和大括号外的任意字符）：', '新变量');
    if (!varName) return;
    if (varName.includes('{') || varName.includes('}') || varName.includes(' ')) {
      showToast('变量名不能包含空格或大括号', 'error');
      return;
    }
    if (varName.length === 0) {
      showToast('变量名不能为空', 'error');
      return;
    }
    setContent((prev) => prev + `{{${varName}}}`);
  };

  const addTag = () => {
    const tag = newTagInput.trim();
    if (!tag) return;
    if (tags.includes(tag)) {
      showToast('标签已存在', 'error');
      setNewTagInput('');
      return;
    }
    if (tag.length > 20) {
      showToast('标签长度不能超过 20 个字符', 'error');
      return;
    }
    setTags((prev) => [...prev, tag]);
    setNewTagInput('');
  };

  const addExistingTag = (tag: string) => {
    if (!tags.includes(tag)) {
      setTags((prev) => [...prev, tag]);
    }
  };

  const removeTag = (tag: string) => {
    setTags((prev) => prev.filter((t) => t !== tag));
  };

  const detectedVarNames = extractVariables(content);

  const tabs: { key: TabType; label: string; icon: React.ReactNode }[] = [
    { key: 'basic', label: '基本信息', icon: <FileText className="w-4 h-4" /> },
    { key: 'content', label: '模板内容', icon: <Type className="w-4 h-4" /> },
    { key: 'variables', label: '变量配置', icon: <Braces className="w-4 h-4" /> },
  ];

  return (
    <Modal
      open={editorOpen}
      onClose={closeEditor}
      title={editingTemplate ? '编辑模板' : '新建模板'}
      subtitle={editingTemplate ? '修改现有模板的配置' : '创建一个新的文本片段模板'}
      maxWidth="max-w-3xl"
    >
      <div className="px-6 py-5">
        <div className="flex gap-2 p-1 rounded-xl bg-slate-800/60 border border-slate-700/50 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/40'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'basic' && (
          <div className="space-y-5 animate-fade-in">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                模板名称 <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例如：周报模板、客服回复..."
                className={`w-full h-12 px-4 rounded-xl bg-slate-800/70 border text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                  errors.name
                    ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-700 focus:border-amber-500/60 focus:ring-amber-500/20'
                }`}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                分类 <span className="text-rose-400">*</span>
              </label>
              <div className="flex gap-3">
                <select
                  value={newCategory ? '' : category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setNewCategory('');
                  }}
                  disabled={!!newCategory}
                  className="flex-1 h-12 px-4 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-200 text-sm focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all disabled:opacity-50"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="或输入新分类..."
                  className="flex-1 h-12 px-4 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all"
                />
              </div>
              {errors.category && (
                <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                <span className="flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  标签
                  <span className="text-slate-500 ml-1 font-normal">（可选，可设置多个）</span>
                </span>
              </label>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTagInput}
                    onChange={(e) => setNewTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    placeholder="输入标签后按回车或点击添加"
                    className="flex-1 h-11 px-4 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="shrink-0 h-11 px-4 rounded-xl bg-amber-500/15 text-amber-400 text-sm font-medium border border-amber-500/25 hover:bg-amber-500/25 transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    添加
                  </button>
                </div>

                {allTags.length > 0 && (
                  <div>
                    <p className="text-xs text-slate-500 mb-2">常用标签：</p>
                    <div className="flex flex-wrap gap-1.5">
                      {allTags
                        .filter((t) => !tags.includes(t))
                        .slice(0, 15)
                        .map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => addExistingTag(tag)}
                            className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-400 text-xs hover:bg-slate-700/50 hover:text-slate-300 hover:border-slate-600 transition-all"
                          >
                            <Plus className="w-3 h-3" />
                            {tag}
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {tags.length > 0 && (
                  <div>
                    <p className="text-xs text-slate-500 mb-2">已添加标签：</p>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-amber-500/15 border border-amber-500/25 text-amber-400 text-xs"
                        >
                          <Tag className="w-3 h-3" />
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="ml-1 hover:text-amber-300 transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                描述说明
                <span className="text-slate-500 ml-1.5 font-normal">（可选）</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="简短描述这个模板的用途..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all resize-none"
              />
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-300">
                模板内容 <span className="text-rose-400">*</span>
              </label>
              <button
                onClick={insertVariablePlaceholder}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-amber-500/15 text-amber-400 text-xs font-medium border border-amber-500/25 hover:bg-amber-500/25 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                插入变量
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-950/50">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={`使用 {{变量名}} 语法定义变量\n\n示例：\n尊敬的 {{客户姓名}}，\n感谢您购买 {{产品名称}}...`}
                rows={14}
                className={`w-full px-4 py-4 bg-transparent text-slate-200 placeholder-slate-600 text-sm font-mono leading-relaxed focus:outline-none resize-none ${
                  errors.content ? 'ring-1 ring-rose-500/50' : ''
                }`}
                spellCheck={false}
              />
            </div>

            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-slate-800/40 border border-slate-700/50">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-400 space-y-1.5 leading-relaxed">
                <p>
                  <span className="text-slate-300 font-medium">变量语法：</span>
                  使用双大括号包裹变量名，例如{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-900 text-amber-300 font-mono">
                    {'{{用户名}}'}
                  </code>
                </p>
                <p>
                  已检测到{' '}
                  <span className="text-amber-400 font-semibold">
                    {detectedVarNames.length}
                  </span>{' '}
                  个变量：
                  {detectedVarNames.length > 0 && (
                    <span className="ml-1.5">
                      {detectedVarNames
                        .map((v) => `{{${v}}}`)
                        .join('、')}
                    </span>
                  )}
                </p>
              </div>
            </div>

            {errors.content && (
              <p className="text-xs text-rose-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.content}
              </p>
            )}
          </div>
        )}

        {activeTab === 'variables' && (
          <div className="space-y-4 animate-fade-in">
            {variables.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-slate-800/60 flex items-center justify-center border border-slate-700">
                  <Braces className="w-8 h-8 text-slate-500" />
                </div>
                <p className="text-slate-400 text-sm">
                  在"模板内容"中使用{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono">
                    {'{{变量名}}'}
                  </code>{' '}
                  语法自动创建变量
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {variables.map((variable, idx) => (
                  <div
                    key={variable.name}
                    className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 hover:border-slate-600/80 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500/25 to-orange-500/25 border border-amber-500/30 text-amber-400 text-xs font-bold">
                          {idx + 1}
                        </span>
                        <code className="px-2.5 py-1 rounded-lg bg-slate-950/60 border border-slate-700 text-amber-300 text-sm font-mono">
                          {'{{' + variable.name + '}}'}
                        </code>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                          默认值
                          <span className="text-slate-500 ml-1 font-normal">
                            （留空则强制用户填写）
                          </span>
                        </label>
                        <input
                          type="text"
                          value={variable.defaultValue}
                          onChange={(e) =>
                            updateVariable(variable.name, 'defaultValue', e.target.value)
                          }
                          placeholder="可选的默认填充值"
                          className="w-full h-9 px-3 rounded-lg bg-slate-900/60 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                          变量说明
                          <span className="text-slate-500 ml-1 font-normal">（可选）</span>
                        </label>
                        <input
                          type="text"
                          value={variable.description}
                          onChange={(e) =>
                            updateVariable(variable.name, 'description', e.target.value)
                          }
                          placeholder="提示用户这个变量应该填什么"
                          className="w-full h-9 px-3 rounded-lg bg-slate-900/60 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="sticky bottom-0 z-10 px-6 py-4 bg-slate-900/95 backdrop-blur border-t border-slate-800">
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={closeEditor}
            className="h-11 px-5 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-700/70 transition-all flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            取消
          </button>
          <button
            onClick={handleSave}
            className="h-11 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-medium shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:from-amber-400 hover:to-orange-400 transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {editingTemplate ? '保存修改' : '创建模板'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
