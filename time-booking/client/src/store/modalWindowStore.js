import { create } from 'zustand';

export const useAlertStore = create((set) => ({
    alerts: [],
    //  type: 'success'||'error'
    addAlert: (title, message, type = 'success') => {
        const id = Date.now();
        set((state) => ({
            alerts: [
                { id, title, message, type, fade: false },
                ...state.alerts
            ]
        }));

        setTimeout(() => {
            set((state) => ({
                alerts: state.alerts.map(alert =>
                    alert.id === id ? { ...alert, fade: true } : alert
                )
            }));
        }, 10000);

        setTimeout(() => {
            set((state) => ({
                alerts: state.alerts.filter(alert => alert.id !== id)
            }));
        }, 15000);
    },

    removeAlert: (id) => {
        set((state) => ({
            alerts: state.alerts.filter(alert => alert.id !== id)
        }));
    }
}));

export const useConfirmStore = create((set, get) => ({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: null,
    onCancel: null,

    open: (title, message, onConfirm, onCancel) => {
        set({
            isOpen: true,
            title,
            message,
            onConfirm,
            onCancel,
        })
    },
    
    confirm: () => {
        get().onConfirm?.();
        set({ isOpen: false, onConfirm: null, onCancel: null });
    },

    cancel: () => {
        get().onCancel?.();
        set({ isOpen: false, onConfirm: null, onCancel: null });
    },
}));

