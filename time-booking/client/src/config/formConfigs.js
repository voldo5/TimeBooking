import { getTodayDateString } from "@utils/generateDate";

//KD: I see that this function is used in the same functions in DatePage and MainPage 
// so may be it is better to create custom hook for this ?

export const getRecordFormConfig = (projects, tasks, defaultDate = getTodayDateString()) => {
    return {
        fields: [
            {
                name: "date",
                label: "Date",
                type: "date",
                required: true,
                filter: true,
                defaultValue: defaultDate,
            },
            {
                name: "project",
                label: "Project",
                type: "select",
                options: projects || [],
                required: true,
                filter: true,
                defaultValue: projects[0] || "",
            },
            {
                name: "task",
                label: "Task",
                type: "select",
                options: tasks || [],
                required: true,
                filter: true,
                defaultValue: tasks[0] || "",
            },
            {
                name: "effort",
                label: "Effort",
                type: "number",
                required: true,
                defaultValue: 0,
            },
            {
                name: "comment",
                label: "Comment",
                type: "textarea",
                required: false,
                defaultValue: "",
            },
        ],
        title: {
            create: "Create a new record",
            edit: "Edit record",
        },
        page: "Main",
    }
}



export const getUserFormConfig = (roles, projectAdmins) => {
    return {
        fields: [
            {
                name: "username",
                label: "Username",
                type: "text",
                required: true,
                filter: true,
                defaultValue: "",
            },
            {
                name: "password",
                label: "Password",
                type: "text",
                required: true,
                defaultValue: "",
            },
            {
                name: "role",
                label: "Role",
                type: "select",
                options: roles || [],
                required: true,
                filter: true,
                defaultValue: "Admin",
            },
            {
                name: "deputyOf",
                label: "DeputyOf",
                type: "select",
                options: projectAdmins || [],
                defaultValue: "",
            },
            {
                name: "projectAdmins",
                label: "Project Admins",
                type: "multiSelect",
                options: projectAdmins || [],
                filter: true,
                defaultValue: "",
            },
            {
                name: "disabled",
                label: "Disabled",
                type: "checkbox",
                defaultValue: false,
            },
        ],
        title: {
            create: "Create a new user",
            edit: "Edit user",
        },
        page: "Users",
    }
}

export const getProjectsTasksFormConfig = (projectAdmins) => {
    return {
        fields: [
            {
                name: "type",
                label: "Type",
                type: "select",
                options: ["Project", "Task"],
                required: true,
                defaultValue: "Project",
            },
            {
                name: "name",
                label: "Name",
                type: "text",
                required: true,
                filter: true,
                defaultValue: "",
            },
            {
                name: "projectAdmin",
                label: "Project Admin",
                type: "select",
                options: projectAdmins || [],
                filter: true,
                defaultValue: "",
            },
            {
                name: "disabled",
                label: "Disabled",
                type: "checkbox",
                defaultValue: false,
            },
        ],
        title: {
            create: "Create Project/Task",
            edit: "Edit Project/Task",
        },
        page: "Projects/Tasks",
    }
}


export const getAuthUserConfig = () => {
    return {
        fields: [
            {
                name: "username",
                label: "Username",
                type: "text",
                defaultValue: "",
            },
            {
                name: "password",
                label: "Password",
                type: "text",
                defaultValue: "",
            }
        ],
        title: {
            edit: "Settings",
        },
        page: "Sidebar",
    }
}