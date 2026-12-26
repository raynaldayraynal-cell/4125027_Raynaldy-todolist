const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const errorMsg = document.getElementById("error-msg");
const taskCounter = document.getElementById("task-counter");
const emptyState = document.getElementById("empty-state");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

// 1. Tambah tugas saat form di-submit (klik tombol "Tambah" atau tekan Enter)
todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskText = todoInput.value.trim();

  // Validasi: input kosong tidak boleh menambah item
  if (taskText === "") {
    errorMsg.textContent = "Tugas tidak boleh kosong.";
    todoInput.focus();
    return;
  }

  errorMsg.textContent = "";

  // Buat elemen tugas baru dengan createElement & tempelkan dengan appendChild
  const newTaskItem = createTaskElement(taskText);
  todoList.appendChild(newTaskItem);

  // Kosongkan input otomatis setelah berhasil ditambahkan
  todoInput.value = "";
  todoInput.focus();

  updateUI();
});

// Hilangkan pesan error saat pengguna mulai mengetik
todoInput.addEventListener("input", () => {
  if (todoInput.value.trim() !== "") {
    errorMsg.textContent = "";
  }
});

// 2. Fungsi pembuat elemen tugas menggunakan createElement & appendChild
function createTaskElement(text) {
  const li = document.createElement("li");
  li.className = "todo-item";

  const contentDiv = document.createElement("div");
  contentDiv.className = "todo-content";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "todo-checkbox";

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Hapus";

  // 3. Tandai selesai menggunakan classList.toggle
  contentDiv.addEventListener("click", (event) => {
    const isCompleted = li.classList.toggle("completed");

    // Sinkronkan status checkbox jika yang diklik adalah teks/area baris
    if (event.target !== checkbox) {
      checkbox.checked = isCompleted;
    }

    updateUI();
  });

  // 4. Hapus tugas menggunakan .remove()
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateUI();
  });

  // Rangkai elemen dengan appendChild
  contentDiv.appendChild(checkbox);
  contentDiv.appendChild(span);

  li.appendChild(contentDiv);
  li.appendChild(deleteBtn);

  return li;
}

// Fitur ekstra: Filter tugas (Semua / Belum / Selesai)
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    applyFilter();
  });
});

function applyFilter() {
  const items = todoList.querySelectorAll(".todo-item");

  items.forEach((item) => {
    const isCompleted = item.classList.contains("completed");

    if (currentFilter === "all") {
      item.classList.remove("hidden");
    } else if (currentFilter === "active") {
      item.classList.toggle("hidden", isCompleted);
    } else if (currentFilter === "completed") {
      item.classList.toggle("hidden", !isCompleted);
    }
  });
}

// Perbarui penghitung tugas tersisa & pesan kosong
function updateUI() {
  const allItems = todoList.querySelectorAll(".todo-item");
  const activeItems = todoList.querySelectorAll(".todo-item:not(.completed)");

  taskCounter.textContent = `${activeItems.length} tugas tersisa`;
  emptyState.classList.toggle("hidden", allItems.length > 0);

  applyFilter();
}

updateUI();