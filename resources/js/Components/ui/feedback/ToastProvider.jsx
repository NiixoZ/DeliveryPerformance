import { createContext, useCallback, useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import Toast from '@/Components/ui/feedback/Toast';
import cn from '@/Components/ui/utils/cn';

const ToastContext = createContext(null);
const LEAVE_MS = 200;
let idSeq = 0;

/** Mounts once near the app root; lets any component call `useToast().show(...)` to fire a toast. */
export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const dismiss = useCallback((id) => {
        setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
        setTimeout(() => {
            setToasts((list) => list.filter((t) => t.id !== id));
        }, LEAVE_MS);
    }, []);

    const show = useCallback(
        ({ duration = 4000, ...toast }) => {
            const id = ++idSeq;
            setToasts((list) => [...list, { id, ...toast }]);
            if (duration) setTimeout(() => dismiss(id), duration);
            return id;
        },
        [dismiss],
    );

    return (
        <ToastContext.Provider value={{ show, dismiss }}>
            {children}
            {createPortal(
                <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-3 w-full max-w-sm px-4 sm:px-0">
                    {toasts.map((toast) => (
                        <div
                            key={toast.id}
                            className={cn(
                                'transition-all duration-200 ease-out',
                                toast.leaving ? 'opacity-0 translate-x-4 scale-95' : 'animate-so-pop',
                            )}
                        >
                            <Toast {...toast} />
                        </div>
                    ))}
                </div>,
                document.body,
            )}
        </ToastContext.Provider>
    );
}

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error('useToast must be used within a <ToastProvider>');
    return ctx;
}
