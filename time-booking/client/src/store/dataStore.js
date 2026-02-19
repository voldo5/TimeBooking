import { create } from "zustand"

export const useRecordStore = create((set, get) => ({
    records: [],
    recordsById: {},

    setRecords: (newRecords) => {
        // would be better to use separate method for this
        const recordsById = newRecords.reduce((acc, record) => {
            acc[record.id] = record
            return acc
        }, {})
        set({ records: newRecords, recordsById })
    },

    addRecord: (newRecord) => set((state) => ({
        records: [...state.records, newRecord],
        recordsById: { ...state.recordsById, [newRecord.id]: newRecord }
    })),

    updateRecord: (updatedRecord) => set((state) => ({
        records: state.records.map((record) => (record.id === updatedRecord.id ? updatedRecord : record)),
        recordsById: { ...state.recordsById, [updatedRecord.id]: updatedRecord }
    })),

    deleteRecord: (deletedRecord) => {
        const recordsById = { ...get().recordsById }
        delete recordsById[deletedRecord.id]

        set((state) => ({
            records: state.records.filter(record => record.id !== deletedRecord.id),
            recordsById
        }))
    },

    deleteRecords: (projectName) => {
        const remainingRecords = get().records.filter((record) => record.project !== projectName)
          // would be better to use separate method for this
        const recordsById = remainingRecords.reduce((acc, record) => {
            acc[record.id] = record
            return acc
        }, {})
        set({ records: remainingRecords, recordsById })
    },

}))

export const useUserStore = create((set, get) => ({
    users: [],
    usersById: {},
    authUser: { username: "Admin", role: "Admin" },

    setUsers: (newUsers) => {
        // would be better to use separate method for this
        const usersById = newUsers.reduce((acc, user) => {
            acc[user.id] = user
            return acc
        }, {})
        set({ users: newUsers, usersById })
    },

    setAuthUser: (newUser) => set({ authUser: newUser }),

    addUser: (newUser) => set((state) => ({
        users: [...state.users, newUser],
        usersById: { ...state.usersById, [newUser.id]: newUser }
    })),

    updateUser: (updatedUser) => set((state) => ({
        users: state.users.map((user) => (user.id === updatedUser.id ? updatedUser : user)),
        usersById: { ...state.usersById, [updatedUser.id]: updatedUser }
    })),

    deleteUser: (deletedUser) => {
        const usersById = { ...get().usersById }
        delete usersById[deletedUser.id]

        set((state) => ({
            users: state.users.filter(user => user.id !== deletedUser.id),
            usersById
        }))
    },
}))

export const useProjectStore = create((set, get) => ({
    projects: [],
    projectsById: {},

    setProjects: (newProjects) => {
        // would be better to use separate method for this
        const projectsById = newProjects.reduce((acc, project) => {
            acc[project.id] = project
            return acc
        }, {})
        set({ projects: newProjects, projectsById })
    },

    addProject: (newProject) => set((state) => ({
        projects: [...state.projects, newProject],
        projectsById: { ...state.projectsById, [newProject.id]: newProject }
    })),

    updateProject: (updatedProject) => set((state) => ({
        projects: state.projects.map((project) => (project.id === updatedProject.id ? updatedProject : project)),
        projectsById: { ...state.projectsById, [updatedProject.id]: updatedProject }
    })),

    deleteProject: (deleted) => {
        const projectsById = { ...get().projectsById }
        delete projectsById[deleted.id]

        set((state) => ({
            projects: state.projects.filter(project => project.id !== deleted.id),
            projectsById
        }))
    }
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