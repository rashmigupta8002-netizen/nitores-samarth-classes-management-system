// COMMON CONTENT FUNCTION

function showContent(title, content) {
    const contentArea =
        document.getElementById("studentContent") ||
        document.getElementById("facultyContent");

    if (contentArea) {
        contentArea.innerHTML = `
            <h1>${title}</h1>
            <div class="student-info">
                ${content}
            </div>
        `;
    }
}


// GET STUDENT DETAILS FROM LOGIN

const params = new URLSearchParams(window.location.search);

const studentName = params.get("name") || "Student";
const studentClass = params.get("class") || "10";
const studentId = params.get("id") || "STU001";


// =========================
// STUDENT DASHBOARD
// =========================

const student = document.getElementById("studentContent");

if (student) {

    const welcomeName = document.getElementById("welcomeName");

    if (welcomeName) {
        welcomeName.textContent = studentName;
    }


    // Dashboard

    document.getElementById("studentDashboard").onclick = function () {

        location.reload();

    };


    // My Profile

    document.getElementById("studentProfile").onclick = function () {

        showContent(
            "My Profile",

            `
            <p><strong>Name:</strong> ${studentName}</p>

            <p><strong>Class:</strong> ${studentClass}</p>

            <p><strong>Student ID:</strong> ${studentId}</p>
            `
        );

    };


    // Feedback

    document.getElementById("studentFeedback").onclick = function () {

        showContent(
            "Feedback",

            `
            <form action="/feedback" method="POST">

                <input
                    type="text"
                    name="name"
                    value="${studentName}"
                    placeholder="Your Name"
                    required
                >

                <textarea
                    name="message"
                    placeholder="Write your feedback"
                    required
                ></textarea>

                <button type="submit">
                    Submit Feedback
                </button>

            </form>
            `
        );

    };

}


// =========================
// FACULTY DASHBOARD
// =========================

const faculty = document.getElementById("facultyContent");

if (faculty) {

    // Dashboard

    document.getElementById("facultyDashboard").onclick = function () {

        location.reload();

    };


    // My Profile

    document.getElementById("facultyProfile").onclick = function () {

        showContent(
            "My Profile",

            `
            <p><strong>Name:</strong> Faculty Name</p>

            <p><strong>Subject:</strong> Computer Science</p>

            <p><strong>Faculty ID:</strong> FAC001</p>
            `
        );

    };


    // Student Records

    document.getElementById("studentRecords").onclick = function () {

        showContent(
            "Student Records",

            `
            <h3>Student List</h3>

            <p><strong>1.</strong> Rashmi - Class 10</p>

            <p><strong>2.</strong> Priya - Class 10</p>

            <p><strong>3.</strong> Rahul - Class 9</p>

            <p><strong>4.</strong> Sneha - Class 9</p>
            `
        );

    };


    // Attendance

    document.getElementById("attendance").onclick = function () {

        showContent(
            "Attendance",

            `
            <h3>Attendance Details</h3>

            <p><strong>Rashmi:</strong> Present</p>

            <p><strong>Priya:</strong> Present</p>

            <p><strong>Rahul:</strong> Absent</p>

            <p><strong>Sneha:</strong> Present</p>
            `
        );

    };


    // Assignments

    document.getElementById("assignments").onclick = function () {

        showContent(
            "Assignments",

            `
            <h3>Assignments</h3>

            <p><strong>Assignment 1:</strong> HTML Basics</p>

            <p><strong>Assignment 2:</strong> CSS Styling</p>

            <p><strong>Assignment 3:</strong> JavaScript Basics</p>

            <p><strong>Assignment 4:</strong> Database Introduction</p>
            `
        );

    };

}