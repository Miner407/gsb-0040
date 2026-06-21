import { Toolbar } from '@/components/Toolbar';
import { TemplateList } from '@/components/TemplateList';
import { TemplateEditor } from '@/components/TemplateEditor';
import { TemplateRenderer } from '@/components/TemplateRenderer';
import { ImportExportModal } from '@/components/ImportExportModal';
import { Toast } from '@/components/Toast';

export default function Home() {
  return (
    <div className="min-h-screen custom-scrollbar">
      <Toolbar />
      <main>
        <TemplateList />
      </main>
      <footer className="max-w-7xl mx-auto px-6 py-8 text-center">
        <p className="text-xs text-slate-500">
          数据本地存储 · 使用 localStorage 保存 · 刷新或关闭浏览器数据不会丢失
        </p>
      </footer>
      <TemplateEditor />
      <TemplateRenderer />
      <ImportExportModal />
      <Toast />
    </div>
  );
}
