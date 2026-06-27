let habits = JSON.parse(localStorage.getItem("habits")) || [];

let streak = localStorage.getItem("streak") || 0;

document.getElementById("streak").innerText = streak + " Days";

function saveData() {
  localStorage.setItem("habits", JSON.stringify(habits));

  localStorage.setItem("streak", streak);
}

function renderHabits() {
  const list = document.getElementById("habitList");

  list.innerHTML = "";

  habits.forEach((habit, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${habit.done ? "completed" : ""}">${habit.name}</span>

      <div class="actions">
        <button onclick="toggleHabit(${index})">
          ✅
        </button>

        <button onclick="deleteHabit(${index})">
          ❌
        </button>
      </div>
    `;

    list.appendChild(li);
  });

  updateProgress();
  saveData();
}

function addHabit() {
  const input = document.getElementById("habitInput");

  if (input.value.trim() === "") return;

  habits.push({
    name: input.value,
    done: false,
  });

  input.value = "";
  renderHabits();
}

function toggleHabit(index) {
  habits[index].done = !habits[index].done;

  streak++;

  document.getElementById("streak").innerText = streak + " Days";

  renderHabits();
}

function deleteHabit(index) {
  habits.splice(index, 1);
  renderHabits();
}

function updateProgress() {
  const completed = habits.filter((h) => h.done).length;

  const percent = habits.length === 0 ? 0 : (completed / habits.length) * 100;

  document.getElementById("progress").style.width = percent + "%";

  document.getElementById("progressText").innerText =
    Math.round(percent) + "% Completed";
}

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

renderHabits();
