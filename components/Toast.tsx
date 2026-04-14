import React, { useEffect } from 'react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
}

const toastStyles: Record<ToastMessage['type'], { bg: string; border: string; icon: string }> = {
  success: { bg: 'bg-green-900/80', border: 'border-green-500/50', icon: '✓' },
  error: { bg: 'bg-red-900/80', border: 'border-red-500/50', icon: '✕' },
  info: { bg: 'bg-blue-900/80', border: 'border-blue-500/50', icon: 'ℹ' },
};

const ToastItem: React.FC<{ toast: ToastMessage; onRemove: () => void }> = ({ toast, onRemove }) => {
  const style = toastStyles[toast.type];

  useEffect(() => {
    const timer = setTimeout(onRemove, 3500);
    return () => clearTimeout(timer);
  }, [onRemove]);

  return (
    <div
      className={`${style.bg} ${style.border} border backdrop-blur-md rounded-lg px-4 py-3 shadow-lg flex items-center space-x-3 animate-slide-in min-w-[280px] max-w-[420px]`}
    >
      <span className="text-white font-bold text-lg leading-none">{style.icon}</span>
      <p className="text-white text-sm flex-1">{toast.message}</p>
      <button onClick={onRemove} className="text-gray-300 hover:text-white text-lg leading-none ml-2">&times;</button>
    </div>
  );
};

export const ToastContainer: React.FC<ToastProps> = ({ toasts, removeToast }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col space-y-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={() => removeToast(toast.id)} />
      ))}
    </div>
  );
};
