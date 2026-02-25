import { create } from 'zustand';
import { nanoid } from 'nanoid';

export interface User {
  id: string;
  name?: string;
  email?: string;
  role?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

export interface UserStoreState {
  items: User[];
  selected: User | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  page: number;
  pageSize: number;
  total: number;
}

export interface UserStoreActions {
  add: (data: Partial<User>) => User;
  update: (id: string, patch: Partial<User>) => void;
  remove: (id: string) => void;
  getById: (id: string) => User | undefined;
  setAll: (items: User[]) => void;
  select: (item: User | null) => void;
  selectById: (id: string) => void;
  fetchAll: (fetcher: () => Promise<User[]>) => Promise<void>;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchQuery: (query: string) => void;
  setPagination: (patch: { page?: number; pageSize?: number; total?: number }) => void;
  reset: () => void;
}

export type UserStore = UserStoreState & UserStoreActions;

const defaultState: UserStoreState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
  searchQuery: '',
  page: 1,
  pageSize: 10,
  total: 0,
};

export function createUserStore(initial: User[] = []) {
  return create<UserStore>((set, get) => ({
    ...defaultState,
    items: initial,
    total: initial.length,

    add: (data) => {
      const id = data.id || nanoid();
      const now = new Date().toISOString();
      const item: User = { id, ...data, createdAt: data.createdAt || now, updatedAt: now } as User;
      set((s) => ({ items: [...s.items, item], total: s.total + 1 }));
      return item;
    },
    update: (id, patch) => {
      const now = new Date().toISOString();
      set((s) => ({
        items: s.items.map((i) => (i.id === id ? { ...i, ...patch, updatedAt: now } : i)),
        selected: s.selected?.id === id ? { ...s.selected, ...patch, updatedAt: now } : s.selected,
      }));
    },
    remove: (id) => set((s) => ({
      items: s.items.filter((i) => i.id !== id),
      total: Math.max(0, s.total - 1),
      selected: s.selected?.id === id ? null : s.selected,
    })),
    getById: (id) => get().items.find((i) => i.id === id),
    setAll: (items) => set({ items, total: items.length }),
    select: (item) => set({ selected: item }),
    selectById: (id) => set({ selected: get().items.find((i) => i.id === id) || null }),
    fetchAll: async (fetcher) => {
      set({ loading: true, error: null });
      try {
        const items = await fetcher();
        set({ items, loading: false, total: items.length });
      } catch (e) {
        set({ loading: false, error: e?.message || 'Failed to fetch users' });
      }
    },
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
    setSearchQuery: (searchQuery) => set({ searchQuery }),
    setPagination: (patch) => set((s) => ({
      page: patch.page ?? s.page,
      pageSize: patch.pageSize ?? s.pageSize,
      total: patch.total ?? s.total,
    })),
    reset: () => set({ ...defaultState, items: initial, total: initial.length }),
  }));
}

export default createUserStore;

// Shared singleton store (used by generated pages/components)
// Seed the shared store with demo users so the UI shows data immediately
const demoUsers: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin', active: true, createdAt: new Date().toISOString() },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'editor', active: true, createdAt: new Date().toISOString() },
  { id: '3', name: 'Carol Lee', email: 'carol@example.com', role: 'viewer', active: false, createdAt: new Date().toISOString() },
];

export const userStore = createUserStore(demoUsers);
