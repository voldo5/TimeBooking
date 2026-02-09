const { getTodayDateString, getRandomDate, getLocalDate } = require("./generateDate")
const { getRandomIntFromTo } = require("./generateRandomNumber")


function generateRecord(createdById, projectIds, taskNames) {
    const todayStr = getTodayDateString();
    const todayDate = new Date(todayStr);
    const date = getRandomDate(todayDate, -100, 0);

    const project = projectIds[getRandomIntFromTo(0, projectIds.length - 1)];
    const task = taskNames[getRandomIntFromTo(0, taskNames.length - 1)];
    const effort = getRandomIntFromTo(1, 8);
    const comment = "";

    return {
        date,
        project,
        task,
        effort,
        createdBy: createdById,
        comment,
    };
}

function generateRecords(count, createdById, projectIds, taskNames) {
    const records = [];
    for (let i = 0; i < count; i++) {
        records.push(generateRecord(createdById, projectIds, taskNames));
    }
    return records;
}

function formatRecord(record) {
    const comment = record.comment ? record.comment : `comment to record ${record._id}`

    return {
        id: record._id,
        project: record.project.name,
        task: record.task,
        effort: record.effort,
        comment,
        createdBy: record.createdBy.username,
        date: getLocalDate(record.date),
        lastEditor: record.lastEditor?.username || "",
        lastModifiedDate: record.lastModifiedDate ? getLocalDate(record.lastModifiedDate) : "",

        projectId: record.project._id,
        createdById: record.createdBy._id,
    }
}

function formatProject(project) {
    return {
        id: project._id,
        name: project.name,

        createdBy: project.createdBy?.username,
        createdById: project.createdBy?._id,

        projectAdmin: project.projectAdmin?.username || null,
        projectAdminId: project.projectAdmin?._id || null,

        disabled: project.disabled,
    }
}


function formatUser(user) {
    return {
        id: user.id,
        username: user.username,
        role: user.role?.value || null,
        projects: user.projects || [],

        deputyOf: user.deputyOf?.username || null,
        deputyOfId: user.deputyOf?._id || null,

        projectAdmins: user.projectAdmins?.map(projectAdmin => projectAdmin.username) || [],
        projectAdminsId: user.projectAdmins?.map(projectAdmin => projectAdmin._id) || [], 

        disabled: user.disabled || false,
    }
}

module.exports = {
    generateRecords,
    formatRecord,
    formatUser,
    formatProject,
}