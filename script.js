const courses = [
  {
    id: 1,
    title: "HTML Basics",
    description: "Learn the structure of web pages.",
    lessons: ["Intro to HTML", "Tags & Elements", "Forms"],
    completed: false
  },
  {
    id: 2,
    title: "CSS Fundamentals",
    description: "Style your web pages beautifully.",
    lessons: ["Selectors", "Box Model", "Flexbox"],
    completed: false
  },
  {
    id: 3,
    title: "JavaScript Essentials",
    description: "Make your pages interactive.",
    lessons: ["Variables", "Functions", "DOM Manipulation"],
    completed: false
  }
];

const courseList = document.getElementById("course-list");
const courseDetail = document.getElementById("course-detail");

function renderCourses() {
  courseList.innerHTML = "";
  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <p>Status: ${course.completed ? "✅ Completed" : "⏳ In Progress"}</p>
    `;
    card.onclick = () => showCourseDetail(course.id);
    courseList.appendChild(card);
  });
}

function showCourseDetail(id) {
  const course = courses.find(c => c.id === id);
  courseDetail.classList.remove("hidden");
  courseDetail.innerHTML = `
    <h2>${course.title}</h2>
    <p>${course.description}</p>
    <h4>Lessons:</h4>
    <ul>${course.lessons.map(lesson => `<li>${lesson}</li>`).join("")}</ul>
    <button onclick="markCompleted(${course.id})">Mark as Completed</button>
    <button onclick="goBack()">← Back to Courses</button>
  `;
  courseList.classList.add("hidden");
}

function markCompleted(id) {
  const course = courses.find(c => c.id === id);
  course.completed = true;
  alert(`${course.title} marked as completed!`);
  goBack();
}

function goBack() {
  courseDetail.classList.add("hidden");
  courseList.classList.remove("hidden");
  renderCourses();
}

renderCourses();