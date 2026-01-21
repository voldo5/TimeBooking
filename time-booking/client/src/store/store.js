import { create } from "zustand"

export const useRecordStore = create((set) => ({
    records: [],
    setRecords: (newRecords) => set({ records: [...newRecords] }),
    addRecord: (newRecord) => set((state) => ({ records: [...state.records, newRecord] })),
    updateRecord: (updatedRecord) => set((state) => ({ records: state.records.map((rec) => (rec.id === updatedRecord.id ? updatedRecord : rec)) })),
    deleteRecord: (deletedRecord) => set((state) => ({ records: state.records.filter((rec) => rec.id !== deletedRecord.id) })),
    deleteRecords: (projectName) => set((state) => ({ records: state.records.filter((rec) => rec.project !== projectName) })),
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


export const useProjectStore = create((set) => ({
    projects: [],
    setProjects: (newProjects) => set({ projects: [...newProjects] }),
    addProject: (newProject) => set((state) => ({ projects: [...state.projects, newProject] })),
    updateProject: (updatedProject) => set((state) => ({
        projects: state.projects.map((proj) => (proj._id === updatedProject._id ? updatedProject : proj))
    })),
    deleteProject: (deleted) => set((state) => ({ projects: state.projects.filter((proj) => proj._id !== deleted._id) })),
}))

export const useTaskStore = create((set) => ({
    tasks: [],
    setTasks: (newTasks) => set({ tasks: [...newTasks] }),
    addTask: (newTask) => set((state) => ({ tasks: [...state.tasks, newTask] })),
    updateTask: (updatedTask) => set((state) => ({
        tasks: state.tasks.map((task) =>
            (task === updatedTask.oldData ? updatedTask.name : task))
    })),
    deleteTask: (deleted) => set((state) => ({ tasks: state.tasks.filter((task) => task !== deleted.name) })),
}))

export const useRoleStore = create((set) => ({
    roles: [],
    setRoles: (newRoles) => set({ roles: [...newRoles] }),
}))

export const useUIStore = create((set) => ({
    sidebarOpen: false,
    setSidebarStatus: (value) => set({ sidebarOpen: value }),
    toggleSidebarStatus: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));