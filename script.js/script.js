
const goals = [
  "Matematika: PK / PM",
  "Penalaran Umum",
  "English Daily Reading",
  "Literasi Bahasa Indonesia"
];

const goalList = document.getElementById("goalList");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

let completed = JSON.parse(
  localStorage.getItem("lulaGoals") || "[]"
);

function renderGoals() {
  goalList.innerHTML = "";

  goals.forEach((goal, index) => {
    const label = document.createElement("label");
    label.className = "goal-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed.includes(index);

    const text = document.createElement("span");
    text.textContent = goal;

    if (checkbox.checked) {
      text.classList.add("completed");
    }

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        completed.push(index);
      } else {
        completed = completed.filter(
          item => item !== index
        );
      }

      localStorage.setItem(
        "lulaGoals",
        JSON.stringify(completed)
      );

      renderGoals();
    });

    label.append(checkbox, text);
    goalList.appendChild(label);
  });

  const percent = Math.round(
    completed.length / goals.length * 100
  );

  progressBar.style.width = percent + "%";
  progressText.textContent = percent + "% completed";
}

renderGoals();

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    navigation.classList.toggle("show");
  });
}
