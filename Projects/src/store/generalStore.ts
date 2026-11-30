import { create } from 'zustand';

interface HomeStore {
  loading: boolean;
  setLoading: (data: boolean) => void;
}

export const useHomeStore = create<HomeStore>()((set) => ({
  loading: false,
  setLoading: (data) => set(() => ({ loading: data })),
}));
