// Sample faculty assignment (dummy AI timetable)
const facultyMap = {
  "AI": "Prof. A",
  "ML": "Prof. B",
  "DS": "Prof. C",
  "Robotics": "Prof. D",
  "Coding": "Prof. E",
  "Data Analytics": "Prof. F",
  "Yoga": "Prof. G",
  "Public Speaking": "Prof. H",
  "Soft Skills": "Prof. I"
};

const times = ["9-10 AM", "10-11 AM", "11-12 PM", "12-1 PM"];
const rooms = ["Room101", "Room102", "Room103", "Room104"];

function showMsg(text, kind) {
  const el = document.getElementById("msg");
  el.className = "msg " + kind;
  el.textContent = text;
  el.style.display = "block";
  setTimeout(()=> el.style.display="none",2000);
}

// Save selected courses
document.getElementById("btn-save").addEventListener("click", () => {
  const major = document.getElementById("major").value;
  const minor = document.getElementById("minor").value;
  const skill = document.getElementById("skill").value;
  const value = document.getElementById("value").value;

  const courses = [major, minor, skill, value];
  localStorage.setItem("student_courses", JSON.stringify(courses));
  showMsg("Courses saved! Timetable generated below.", "success");

  generateTimetable(courses);
});

// Generate dummy timetable
function generateTimetable(courses) {
  const tbody = document.querySelector("#timetable tbody");
  tbody.innerHTML = "";

  courses.forEach((c,i)=>{
    const tr = document.createElement("tr");
    const faculty = facultyMap[c] || "TBA";
    const time = times[i % times.length];
    const room = rooms[i % rooms.length];

    tr.innerHTML = `<td>${c}</td><td>${faculty}</td><td>${time}</td><td>${room}</td>`;
    tbody.appendChild(tr);
  });
}

// Export to Excel using simple CSV method
document.getElementById("btn-export").addEventListener("click", () => {
  const courses = JSON.parse(localStorage.getItem("student_courses") || "[]");
  if(courses.length===0){ showMsg("No courses selected!","error"); return;}

  let csv = "Course,Faculty,Time,Room\n";
  courses.forEach((c,i)=>{
    const faculty = facultyMap[c] || "TBA";
    const time = times[i % times.length];
    const room = rooms[i % rooms.length];
    csv += `${c},${faculty},${time},${room}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "timetable.csv";
  a.click();
});
fetch(`http://localhost:5000/timetable/${localStorage.getItem("username")}`)
  .then(res => res.json())
  .then(data => {
      let tbody = document.querySelector("#timetable tbody");
      tbody.innerHTML = ""; // clear old rows
      data.forEach(row => {
          let tr = document.createElement("tr");
          tr.innerHTML = `<td>${row.course}</td>
                          <td>${row.faculty}</td>
                          <td>${row.day} ${row.time}</td>
                          <td>${row.room}</td>`;
          tbody.appendChild(tr);
      });
  });

