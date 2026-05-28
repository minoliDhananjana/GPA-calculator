const modules = {
    BIT: {
        sem1: [
        { name: "Fundamentals of Information Technology", credit: 3 },
        { name: "Mathematics for Computing", credit: 2 },
        { name: "Descriptive Statistics and Probability", credit: 2 },
        { name: "Programming Fundamentals Using Java", credit: 3 },
        { name: "Operating Systems", credit: 3 },
        { name: "English", credit: 3 },
        { name: "Office Automation and Productavity Tools", credit: 3 }

    ],
    sem2: [
        { name: "Fundamental of Database Management", credit: 3 },
        { name: "Multimedia Technologies", credit: 3 },
        { name: "Introduction to System Development", credit: 3 },
        { name: "Web Technologies", credit: 3 },
        { name: "Soft Skills and Entrepreneurship", credit: 2 },
        { name: "Business Management", credit: 3 }
    ],
    sem3: [
        { name: "Software Engineering", credit: 3 },
        { name: "Computer Networks", credit: 3 },
        { name: "Research Methods", credit: 3 }
    ],
    sem4: [
        { name: "Research Methodology for IS", credit: 2 },
        { name: "IT Management and Enterprise Modeling", credit: 2 },
        { name: "Advanced Data Management", credit: 3 },
        { name: "IT Project Management", credit: 2 },
        { name: "Agile system Development", credit: 2 },
        { name: "Mobile Application Development", credit: 3 },
        { name: "E-Business Technology", credit: 2 },
        { name: "Service Oriented Computing", credit: 2 },
        { name: "Object Oriented System Development", credit: 2 }
    
    ],
    sem5: [
        { name: "Cloud Computing", credit: 3 },
        { name: "Technoprenureship", credit: 3 },
        { name: "Systems and Network Administration", credit: 3 }
    ],
    sem6: [
        { name: "Final Year Project", credit: 6 }
    ]

    },
    IT: {
        sem1: [
            { name: "IT Fundamentals", credit: 3 },
            { name: "Computer Networks", credit: 3 },
            { name: "Discrete Math", credit: 2 }
        ],
        sem2: [
            { name: "Cyber Security", credit: 3 },
            { name: "Cloud Computing", credit: 3 },
            { name: "Data Structures", credit: 2 }
        ]
    },
    SE: {
        sem1: [
            { name: "Software Engineering", credit: 3 },
            { name: "Java Programming", credit: 3 },
            { name: "Mathematics", credit: 2 }
        ],
        sem2: [
            { name: "Mobile App Dev", credit: 3 },
            { name: "System Design", credit: 3 },
            { name: "Algorithms", credit: 2 }
        ]
    }
};


const gradePoints = {
    "A+": 4.0, 
    "A": 4.0,
    "A-": 3.7,
    "B+": 3.3,
    "B": 3.0,
    "B-": 2.7,
    "C+": 2.3,
    "C": 2.0,
    "C-": 1.7,
    "D+": 1.3,
    "D": 1.0,
    "E": 0.0,
    "MC": 0.0,
    "AB": 0.0
};

let overallTotalPoints = 0;
let overallTotalCredits = 0;
let storedSemesters = {};

let allGrades = [];

const degreeSelect = document.getElementById("degree");
const semesterSelect = document.getElementById("semester");
const moduleSection = document.getElementById("moduleSection");
const calculateBtn = document.getElementById("calculateBtn");

degreeSelect.addEventListener("change", loadModules);
semesterSelect.addEventListener("change", loadModules);

function loadModules() {
    const degree = degreeSelect.value;
    const semester = semesterSelect.value;

    moduleSection.innerHTML = "";

    if (!degree || !semester) return;

    const selectedModules = modules[degree][semester];

    let table = `<table border="1" cellpadding="10">
        <tr>
            <th>Module</th>
            <th>Credit</th>
            <th>Grade</th>
        </tr>`;

    selectedModules.forEach((mod, index) => {
        table += `
        <tr>
            <td>${mod.name}</td>
            <td>${mod.credit}</td>
            <td>
                <select class="grade" data-credit="${mod.credit}">
                    <option value="">Select</option>
                    ${Object.keys(gradePoints).map(g => 
                        `<option value="${g}">${g}</option>`).join("")}
                </select>
            </td>
        </tr>`;
    });

    table += "</table>";

    moduleSection.innerHTML = table;
}

calculateBtn.addEventListener("click", function () {

    const semester = semesterSelect.value;

    if (!semester) {
        alert("Please select semester!");
        return;
    }

    const gradeSelects = document.querySelectorAll(".grade");

    let semesterPoints = 0;
    let semesterCredits = 0;
    let semesterGrades = [];

    gradeSelects.forEach(select => {
        const grade = select.value;
        const credit = parseInt(select.dataset.credit);

        if (grade) {
            semesterPoints += gradePoints[grade] * credit;
            semesterCredits += credit;
            semesterGrades.push({ grade, credit });
        }
    });

    if (semesterCredits === 0) {
        alert("Please select grades!");
        return;
    }

    const semesterGPA = semesterPoints / semesterCredits;
    document.getElementById("semesterGPA").innerText = semesterGPA.toFixed(2);

    if (storedSemesters[semester]) {
        overallTotalPoints -= storedSemesters[semester].points;
        overallTotalCredits -= storedSemesters[semester].credits;
    }

    storedSemesters[semester] = {
        points: semesterPoints,
        credits: semesterCredits,
        grades: semesterGrades
    };

    overallTotalPoints += semesterPoints;
    overallTotalCredits += semesterCredits;

    const overallGPA = overallTotalPoints / overallTotalCredits;
    document.getElementById("overallGPA").innerText = overallGPA.toFixed(2);

    updateDegreeClass();
});

function calculateOverallGPA() {

    const gradeSelects = document.querySelectorAll(".grade");

    let totalPoints = 0;
    let totalCredits = 0;

    gradeSelects.forEach(select => {
        const grade = select.value;
        const credit = parseInt(select.dataset.credit);

        if (grade) {
            totalPoints += gradePoints[grade] * credit;
            totalCredits += credit;
        }
    });

    if (totalCredits === 0) return;

    const overall = totalPoints / totalCredits;

    document.getElementById("overallGPA").innerText = overall.toFixed(2);

    calculateDegreeClass(overall);
}

function calculateDegreeClass(gpa, grades) {

    if (!grades || grades.length === 0) {
        document.getElementById("DegreeClass").innerText = "-";
        return;
    }

    const totalCourses = grades.length;

    const countA = grades.filter(g => gradePoints[g] >= 4.0).length;
    const countAminusOrBetter = grades.filter(g => gradePoints[g] >= 3.7).length;
    const countBplusOrBetter = grades.filter(g => gradePoints[g] >= 3.3).length;
    const poorGrades = grades.filter(g => g === "C-" || g === "D+").length;
    const belowC = grades.filter(g => gradePoints[g] < 2.0).length;

    let result = "No Class";

    if (
        gpa >= 3.70 &&
        countA >= totalCourses / 2 &&
        belowC === 0
    ) {
        result = "First Class Standing";
    }
    else if (
        gpa >= 3.30 &&
        countAminusOrBetter >= totalCourses / 2 &&
        poorGrades <= 2
    ) {
        result = "Second Class (Upper Division)";
    }
    else if (
        gpa >= 3.00 &&
        countBplusOrBetter >= totalCourses / 2 &&
        poorGrades <= 2
    ) {
        result = "Second Class (Lower Division)";
    }

    else if (
        gpa < 2.99 &&
        countBplusOrBetter >= totalCourses / 2 &&
        poorGrades <= 2
    ) {
        result = "General Class";
    }

    document.getElementById("DegreeClass").innerText = result;
}
function updateDegreeClass() {

    let allGrades = [];

    for (let sem in storedSemesters) {
        storedSemesters[sem].grades.forEach(item => {
            allGrades.push(item.grade);
        });
    }

    if (overallTotalCredits === 0) return;

    const gpa = overallTotalPoints / overallTotalCredits;

    calculateDegreeClass(gpa, allGrades);
}