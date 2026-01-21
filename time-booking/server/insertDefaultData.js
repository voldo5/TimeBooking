const { generateRecords } = require("./utils/generateRecords")

const Record = require("./models/Record")
const User = require("./models/User")
const Role = require("./models/Role")
const Project = require("./models/Project")
const Task = require("./models/Task")

const bcrypt = require("bcryptjs")


async function insertDefaultData(recordCount = 50) {
    try {
        const roles = await Role.find()
        if (roles.length < 4) {
            const allRoles = [
                new Role({ value: "Admin" }),
                new Role({ value: "User" }),
                new Role({ value: "ProjectAdmin" }),
                new Role({ value: "ProjectAdminDeputy" }),
            ];
            await Role.insertMany(allRoles);
            console.log("Default roles inserted")
        }

        const users = await User.find()
        if (users.length === 0) {
            const adminRole = await Role.findOne({ value: "Admin" });
            const projectAdminRole = await Role.findOne({ value: "ProjectAdmin" });
            const deputyRole = await Role.findOne({ value: "ProjectAdminDeputy" });
            const userRole = await Role.findOne({ value: "User" });

            const hashPassword = bcrypt.hashSync(`123`, 7);

            const testUsers = [
                new User({ username: "Admin", password: hashPassword, role: adminRole._id }),
                new User({ username: "ProjectAdmin", password: hashPassword, role: projectAdminRole._id }),
                new User({ username: "ProjectAdminDeputy", password: hashPassword, role: deputyRole._id }),
                new User({ username: "Vlad", password: hashPassword, role: userRole._id })
            ];

            await User.insertMany(testUsers)
            console.log("Default admin user inserted")
        }

        const projects = await Project.find()
        const defaultProjects = [
            { name: "General-Activities" },
            { name: "Timebooking Prj" },
            { name: "Database-connect" },
            { name: "GitHub Mastering" },
        ]
        if (projects.length === 0) {
            await Project.insertMany(defaultProjects)
            console.log("Default projects inserted")
        }

        const tasks = await Task.find()
        const defaultTasks = [
            { name: "Learn Js" },
            { name: "Learn Html" },
            { name: "Learn Css" },
            { name: "Gui design" },
            { name: "Coding Tasks" },
            { name: "Communication" },
        ]
        if (tasks.length === 0) {
            await Task.insertMany(defaultTasks)
            console.log("Default tasks inserted")
        }

        const records = await Record.find()
        if (records.length === 0 || !records) {
            const adminUser = await User.findOne({ username: "Admin" });
            const allProjects = await Project.find({}, '_id name');
            const allTasks = await Task.find({}, 'name');

            const projectIds = allProjects.map(project => project._id);
            const taskNames = allTasks.map(task => task.name);

            const defaultData = generateRecords(recordCount, adminUser._id, projectIds, taskNames);
            await Record.insertMany(defaultData);
            console.log("Records inserted");
        }
    }
    catch (e) {
        console.log({ message: "Inserting default data failed", error: e.message })
    }

}

module.exports = {
    insertDefaultData,
}