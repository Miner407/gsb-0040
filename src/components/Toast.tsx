import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useTemplateStore } from '@/store/useTemplateStore';

export function Toast() {
  const { toast, hideToast } = useTemplateStore();

  if (!toast) return null;

  const config = {
    success: {
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
      bg: 'bg-gradient-to-r from-emerald-500/15 to-teal-500/10 border-emerald-500/30',
      text: 'text-emerald-300',
    },
    error: {
      icon: <AlertCircle className="w-5 h-5 text-rose-400" />,
      bg: 'bg-gradient-to-r from-rose-500/15 to-red-500/10 border-rose-500/30',
      text: 'text-rose-300',
    },
    info: {
      icon: <Info className="w-5 h-5 text-blue-400" />,
      bg: 'bg-gradient-to-r from-blue-500/15 to-indigo-500/10 border-blue-500/30',
      text: 'text-blue-300',
    },
  }[toast.type];

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] animate-slide-down">
      <div
        className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl backdrop-blur-xl border shadow-2xl shadow-black/30 ${config.bg}`}
      >
        {config.icon}
        <span className={`text-sm font-medium ${config.text}`}>{toast.message}</span>
        <button
          onClick={hideToast}
          className="ml-1 w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 text-white/60 hover:text-white" />
        </button>
      </div>
    </div>
  );
}
