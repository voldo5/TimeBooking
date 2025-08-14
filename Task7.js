// --- task7
// You have generate a random an array of the objects of the following structure, see example:
// {user: "John",date: "2025-01-01",  proj:"p1", task: "t1", efforts: 1}

// your html page: should let user enter the number of records to generate, and output the resulting records.

// Tip: to generate name use an array of popular first names, last names.
// The project names: just get a random selection of the project name from an array of some reasonable project names.
// The same for tasks.
// The same for users.
// Efforts: there should be generate a random number of spent hours from 0 to 8


const { groupTheRecordsByUser } = require('./Task8.js')

const names = [
    "John Smith",
    "Emily Johnson",
    "Michael Brown",
    "Sarah Miller",
    "David Wilson",
    "Olivia Taylor",
    "James Anderson",
    "Sophia Martinez",
    "Daniel Thomas",
    "Isabella Moore"
];

const projects = [
    "AI Chatbot Development",
    "E-commerce Platform",
    "Mobile Banking App",
    "Social Media Analytics",
    "Fitness Tracker",
    "Online Learning Portal",
    "Smart Home Automation",
    "Food Delivery Service",
    "Blockchain Payment System",
    "Weather Forecasting Tool"
];

const tasks = [
    "Design UI mockups",
    "Implement authentication",
    "Create database schema",
    "Write API documentation",
    "Fix critical bugs",
    "Optimize performance",
    "Integrate payment gateway",
    "Set up CI/CD pipeline",
    "Conduct user testing",
    "Deploy to production"
];



let count = 80
let arrayOfRecords = generateArrayOfRecords(count)
console.log(arrayOfRecords)

console.log(groupTheRecordsByUser(arrayOfRecords))


function generateArrayOfRecords(count) {
    let arrayOfRecords = []
    for (let i = 0; i < count; i++) {
        arrayOfRecords.push({
            user: names[Math.floor(Math.random() * names.length)],
            date: randomDate(new Date(), new Date(2025, 11, 31)),
            proj: projects[Math.floor(Math.random() * projects.length)],
            task: tasks[Math.floor(Math.random() * tasks.length)],
            efforts: Math.floor(Math.random() * 9)
        })
    }
    return arrayOfRecords
}


function randomDate(start, end) {
    let date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
    return date.toISOString().split("T")[0];
}


