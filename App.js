let tasks = [];
let notes = [];

const taskList = document.getElementById("taskList");
const noteList = document.getElementById("noteList");
const sidebar = document.querySelector(".sidebar");
const toggleBtn = document.getElementById("sidebarToggle");
const darkModeBtn = document.getElementById("darkModeToggle");

let activeLabelFilter = null;  // Keeps track of selected label


/* ===================================================
        STRICT DATE VALIDATION (yyyy-mm-dd)
=================================================== */
/* ===================================================
        STRICT DATE VALIDATION (yyyy-mm-dd)
        (Correct year limit: max 4 digits)
=================================================== */
/* ===================================================
        STRICT DATE VALIDATION (yyyy-mm-dd)
        Year limited to 4 digits
=================================================== */
const taskDateInput = document.getElementById("taskDate");

taskDateInput.addEventListener("input", (e) => {
    let value = e.target.value;

    // Split the date parts
    let parts = value.split("-");

    // YEAR: maximum 4 digits
    if (parts[0]) {
        parts[0] = parts[0].slice(0, 4);
    }

    // MONTH: max 2 digits, cannot exceed 12
    if (parts[1]) {
        let month = parts[1].slice(0, 2);
        if (Number(month) > 12) month = "12";
        parts[1] = month;
    }

    // DAY: max 2 digits, cannot exceed 31
    if (parts[2]) {
        let day = parts[2].slice(0, 2);
        if (Number(day) > 31) day = "31";
        parts[2] = day;
    }

    // Rebuild the date string
    e.target.value = parts.join("-");
});




/* Update Stats */
function updateStats() {
    document.getElementById("pendingCount").innerText =
        tasks.filter(t => !t.done).length;

    document.getElementById("completedCount").innerText =
        tasks.filter(t => t.done).length;

    document.getElementById("noteCount").innerText = notes.length;
}


/* Render ALL tasks OR filtered */
function renderTasks() {
    taskList.innerHTML = "";

    let list = activeLabelFilter
        ? tasks.filter(t => t.label === activeLabelFilter)
        : tasks;

    list.forEach((t, i) => {
        const div = document.createElement("div");
        div.className = "task-item";
        div.innerHTML = `
            <p class="task-title ${t.done ? "done" : ""}">${t.title}</p>
            <p>${t.details}</p>
            <small>📅 ${t.date} ⏰ ${t.time} 🏷 ${t.label}</small><br><br>
            <button onclick="toggleTask(${i})">Done</button>
            <button onclick="editTask(${i})">Edit</button>
            <button onclick="deleteTask(${i})">Delete</button>
        `;
        taskList.appendChild(div);
    });

    updateStats();
}


/* Render notes OR filtered notes */
function renderNotes() {
    noteList.innerHTML = "";

    let list = activeLabelFilter
        ? notes.filter(n => n.label === activeLabelFilter)
        : notes;

    list.forEach((n, i) => {
        const div = document.createElement("div");
        div.className = "note-item";
        div.innerHTML = `
            <p>${n.text}</p>
            <small>🏷 ${n.label || "No Label"}</small><br><br>
            <button onclick="editNote(${i})">Edit</button>
            <button onclick="deleteNote(${i})">Delete</button>
        `;
        noteList.appendChild(div);
    });

    updateStats();
}



/* Add/Edit task */
document.getElementById("addTaskBtn").onclick = () => {
    const title = document.getElementById("taskTitle").value;
    if (!title.trim()) return;

    const details = document.getElementById("taskDetails").value;
    const date = document.getElementById("taskDate").value;
    const time = document.getElementById("taskTime").value;
    const label = document.getElementById("taskLabel").value;

    if (document.getElementById("addTaskBtn").dataset.editIndex !== undefined) {
        const index = document.getElementById("addTaskBtn").dataset.editIndex;
        tasks[index] = { ...tasks[index], title, details, date, time, label };
        delete document.getElementById("addTaskBtn").dataset.editIndex;
        document.getElementById("addTaskBtn").innerText = "Add Task";
    } else {
        tasks.push({ title, details, date, time, label, done: false });
    }

    clearTaskInputs();
    renderTasks();
};

function clearTaskInputs() {
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDetails").value = "";
    document.getElementById("taskDate").value = "";
    document.getElementById("taskTime").value = "";
    document.getElementById("taskLabel").value = "";
}


/* Toggle task done */
function toggleTask(i) {
    tasks[i].done = !tasks[i].done;
    renderTasks();
}


/* Edit task */
function editTask(i) {
    const t = tasks[i];
    document.getElementById("taskTitle").value = t.title;
    document.getElementById("taskDetails").value = t.details;
    document.getElementById("taskDate").value = t.date;
    document.getElementById("taskTime").value = t.time;
    document.getElementById("taskLabel").value = t.label;

    document.getElementById("addTaskBtn").dataset.editIndex = i;
    document.getElementById("addTaskBtn").innerText = "Update Task";
}


/* Delete task */
function deleteTask(i) {
    tasks.splice(i, 1);
    renderTasks();
}


/* Add/Edit notes (NOW STORES LABEL) */
document.getElementById("addNoteBtn").onclick = () => {
    const text = document.getElementById("noteInput").value;
    const label = document.getElementById("noteLabel").value;

    if (!text.trim()) return;

    if (document.getElementById("addNoteBtn").dataset.editIndex !== undefined) {
        const index = document.getElementById("addNoteBtn").dataset.editIndex;
        notes[index].text = text;
        notes[index].label = label;

        delete document.getElementById("addNoteBtn").dataset.editIndex;
        document.getElementById("addNoteBtn").innerText = "Save Note";
    } else {
        notes.push({ text, label });
    }

    document.getElementById("noteInput").value = "";
    document.getElementById("noteLabel").value = "";

    renderNotes();
};


/* Edit note */
function editNote(i) {
    document.getElementById("noteInput").value = notes[i].text;
    document.getElementById("noteLabel").value = notes[i].label;

    document.getElementById("addNoteBtn").dataset.editIndex = i;
    document.getElementById("addNoteBtn").innerText = "Update Note";
}


/* Delete note */
function deleteNote(i) {
    notes.splice(i, 1);
    renderNotes();
}


/* Tabs (Tasks / Notes) */
document.getElementById("tasksTab").onclick = () => {
    document.getElementById("taskSection").style.display = "block";
    document.getElementById("notesSection").style.display = "none";

    document.getElementById("tasksTab").classList.add("active");
    document.getElementById("notesTab").classList.remove("active");
};

document.getElementById("notesTab").onclick = () => {
    document.getElementById("taskSection").style.display = "none";
    document.getElementById("notesSection").style.display = "block";

    document.getElementById("notesTab").classList.add("active");
    document.getElementById("tasksTab").classList.remove("active");
};


/* Sidebar toggle */
toggleBtn.onclick = () => {
    sidebar.classList.toggle("collapsed");
};


/* Dark mode toggle */
darkModeBtn.onclick = () => {
    document.body.classList.toggle("dark");
};


/* =========================================
       LABEL FILTERING (Corrected)
========================================= */
document.querySelectorAll(".label-item").forEach(label => {
    label.onclick = () => {
        const selectedLabel = label.dataset.label;
        
        if (selectedLabel === "All") {
            activeLabelFilter = null; // Show all tasks/notes
        } else {
            activeLabelFilter = selectedLabel; // Filter by specific label
        }

        renderTasks();
        renderNotes();
    };
});



/* Init */
updateStats();