import { create } from "zustand"

export const useRecordStore = create((set) => ({
    records: [],
    setRecords: (newRecords) => set({ records: [...newRecords] }),
    addRecord: (newRecord) => set((state) => ({ records: [...state.records, newRecord] })),
    updateRecord: (updatedRecord) => set((state) => ({ records: state.records.map((rec) => (rec.id === updatedRecord.id ? updatedRecord : rec)) })),
    deleteRecord: (deletedRecord) => set((state) => ({ records: state.records.filter((rec) => rec.id !== deletedRecord.id) })),
}))

export const useUserStore = create((set) => ({
    users: [],
    authUser: { username: "Admin", role: "Admin" },
    setUsers: (newUsers) => set({ users: [...newUsers] }),
    setAuthUser: (newUser) => set({ authUser: newUser }),
    addUser: (newUser) => set((state) => ({ users: [...state.users, newUser] })),
    updateUser: (updatedUser) => set((state) => ({ users: state.users.map((rec) => (rec.id === updatedUser.id ? updatedUser : rec)) })),
    deleteUser: (deletedUser) => set((state) => ({ users: state.users.filter((rec) => rec.id !== deletedUser.id) })),
}))


export const useLoadStore = create((set) => ({
    isLoading: false,
    // toggleLoader: () => set((state) => ({ isLoading: !state.isLoading })),
    setLoading: (value) => set({ isLoading: value }),
}))