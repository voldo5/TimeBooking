import { taskNames, projectNames } from "@config/dataForRecords";
import { getTodayDateString } from "@utils/generateDate";

// import { roles } from "@config/roles";

export const recordFormConfig = {
    fields: [
        {
            name: "date",
            label: "Date",
            type: "date",
            required: true,
            defaultValue: getTodayDateString(),
        },
        {
            name: "project",
            label: "Project",
            type: "select",
            options: projectNames,
            required: true,
            defaultValue: projectNames[0],
        },
        {
            name: "task",
            label: "Task",
            type: "select",
            options: taskNames,
            required: true,
            defaultValue: taskNames[0],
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
};


// const rolesArr = Object.values(roles);
const rolesArr = ["Admin", "User"];

export const userFormConfig = {
    fields: [
        {
            name: "username",
            label: "Username",
            type: "text",
            required: true,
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
            options: rolesArr,
            required: true,
            defaultValue: rolesArr[0],
        },
    ],
    title: {
        create: "Create a new user",
        edit: "Edit user",
    },
    page: "Users",
};