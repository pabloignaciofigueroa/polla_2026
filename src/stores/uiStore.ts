import { create } from "zustand";

export type ToastKind = "info" | "success" | "warning" | "error";

export interface ToastEntry {
  id: string;
  kind: ToastKind;
  message: string;
}

interface UIStoreState {
  toasts: ToastEntry[];
  modalOpen: boolean;
  modalContent: string | null;
  pushToast: (kind: ToastKind, message: string) => void;
  dismissToast: (id: string) => void;
  openModal: (content: string) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIStoreState>((set) => ({
  toasts: [],
  modalOpen: false,
  modalContent: null,
  pushToast: (kind, message) => {
    const id = crypto.randomUUID();
    set((s) => ({ toasts: [...s.toasts, { id, kind, message }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 3000);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  openModal: (content) => set({ modalOpen: true, modalContent: content }),
  closeModal: () => set({ modalOpen: false, modalContent: null }),
}));
