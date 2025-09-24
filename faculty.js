const FACULTY_KEY = "faculty_slots";

// Save to local storage
function saveSlots(slots) {
  localStorage.setItem(FACULTY_KEY, JSON.stringify(slots));
}

// Read from local storage
function readSlots() {
  return JSON.parse(localStorage.getItem(FACULTY_KEY)) || [];
}

// Show slots on UI
function displaySlots() {
  const list = document.getElementById("faculty-slots");
  list.innerHTML = "";
  const slots = readSlots();

  slots.forEach((s, idx) => {
    const li = document.createElement("li");
    li.textContent = `${s.day} - ${s.time} | Subject: ${s.subject}`;
    list.appendChild(li);
  });
}

// Save button
document.getElementById("btn-save").addEventListener("click", () => {
  const day = document.getElementById("day").value;
  const time = document.getElementById("time").value;
  const subject = document.getElementById("subject").value.trim();

  if (!subject) {
    showMsg("Enter subject!", "error");
    return;
  }

  const slots = readSlots();
  slots.push({ day, time, subject });
  saveSlots(slots);
  showMsg("Availability saved!", "success");
  displaySlots();
});

// Show messages
function showMsg(text, kind) {
  const el = document.getElementById("msg");
  el.className = "msg " + kind;
  el.textContent = text;
  el.style.display = "block";
  setTimeout(() => (el.style.display = "none"), 2000);
}

// Initialize
document.getElementById("faculty-name").textContent =
  localStorage.getItem("loggedFaculty") || "Faculty";
displaySlots();
