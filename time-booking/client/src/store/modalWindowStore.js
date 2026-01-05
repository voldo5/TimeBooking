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
