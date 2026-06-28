// =========================
// Student Data
// =========================

let student = {};

function enrollStudent() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let grade = document.getElementById("grade").value;

    let message = document.getElementById("message");

    if (name === "" || age === "" || grade === "") {
        message.textContent = "❌ Please fill all fields!";
        return;
    }

    student = { name, age, grade };

    message.textContent = "✅ Welcome " + name + " to Bright Future School!";
}

// =========================
// Profile Page
// =========================

function showEmail() {
    document.getElementById("contact").textContent = "Email: student@school.com";
}

function showPhone() {
    document.getElementById("contact").textContent = "Phone: +93 700 000 000";
}

function hideContact() {
    document.getElementById("contact").textContent = "";
}

function updateStatus() {

    let status = document.getElementById("statusInput").value;

    if (status === "") {
        alert("Enter status");
        return;
    }

    document.getElementById("status").textContent = status;
}

// =========================
// Courses Page
// =========================

let courses = [
    { name: "Math", instructor: "Mr. Khan", grade: "10", description: "Algebra & Geometry" },
    { name: "Physics", instructor: "Dr. Ahmad", grade: "11", description: "Motion & Energy" }
];

function renderCourses() {

    let container = document.getElementById("coursesContainer");
    container.innerHTML = "";

    for (let course of courses) {

        container.innerHTML += `
            <div class="card">
                <h3>${course.name}</h3>
                <p>${course.instructor}</p>
                <p>Grade: ${course.grade}</p>
                <button onclick="viewCourse('${course.name}')">View Details</button>
            </div>
        `;
    }
}

function viewCourse(name) {

    for (let course of courses) {
        if (course.name === name) {
            alert(course.name + "\n" + course.description);
        }
    }
}

function addCourse() {

    let name = document.getElementById("cName").value;
    let instructor = document.getElementById("cInstructor").value;
    let grade = document.getElementById("cGrade").value;
    let desc = document.getElementById("cDesc").value;

    if (name === "" || instructor === "" || grade === "") {
        alert("Fill all fields");
        return;
    }

    courses.push({
        name,
        instructor,
        grade,
        description: desc
    });

    renderCourses();
}

// =========================
// Contact Page
// =========================

function sendMessage() {

    let name = document.getElementById("cName").value;
    let email = document.getElementById("cEmail").value;
    let message = document.getElementById("cMessage").value;

    if (name === "" || email === "" || message === "") {
        alert("❌ Fill all fields!");
        return;
    }

    alert("✅ Message sent successfully!");

    document.getElementById("contactForm").reset();
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}
