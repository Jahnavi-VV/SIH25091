document.addEventListener('DOMContentLoaded', () => {
    fetchStudents();
    fetchFaculty();
    fetchTimetable();

    document.getElementById('btn-generate').addEventListener('click', () => {
        fetch('/api/generate', { method: 'POST' })
            .then(res => res.json())
            .then(data => populateTimetable(data));
    });
});

function fetchStudents() {
    fetch('/api/students')
        .then(res => res.json())
        .then(data => {
            let ul = document.getElementById('student-list');
            ul.innerHTML = '';
            data.forEach(s => {
                let li = document.createElement('li');
                li.textContent = `${s.student_name} -> ${s.course_name}`;
                ul.appendChild(li);
            });
        });
}

function fetchFaculty() {
    fetch('/api/faculty')
        .then(res => res.json())
        .then(data => {
            let ul = document.getElementById('faculty-list');
            ul.innerHTML = '';
            data.forEach(f => {
                let li = document.createElement('li');
                li.textContent = `${f.faculty_name} -> ${f.available_times}`;
                ul.appendChild(li);
            });
        });
}

function fetchTimetable() {
    fetch('/api/timetable')
        .then(res => res.json())
        .then(data => populateTimetable(data));
}

function populateTimetable(data) {
    let tbody = document.querySelector('#timetable tbody');
    tbody.innerHTML = '';
    data.forEach(row => {
        let tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.course_name}</td>
            <td>${row.faculty_name}</td>
            <td>${row.time_slot}</td>
            <td>${row.room}</td>
        `;
        tbody.appendChild(tr);
    });
}
document.getElementById("btn-generate").addEventListener("click", async () => {
    let res = await fetch("http://localhost:5000/admin/generate", {
        method: "POST"
    });

    let data = await res.json();

    if(data.success){
        alert(data.message);

        // Populate timetable table
        let tbody = document.querySelector("#timetable tbody");
        tbody.innerHTML = ""; // clear previous rows

        data.timetable.forEach(row => {
            let tr = document.createElement("tr");
            tr.innerHTML = `<td>${row.course}</td>
                            <td>${row.faculty}</td>
                            <td>${row.day} ${row.time}</td>
                            <td>${row.room}</td>`;
            tbody.appendChild(tr);
        });
    }
});

