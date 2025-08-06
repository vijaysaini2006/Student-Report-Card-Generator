document.getElementById("reportForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("studentName").value;
  const cls = document.getElementById("studentClass").value;
  const marks = [
    parseInt(document.getElementById("maths").value),
    parseInt(document.getElementById("science").value),
    parseInt(document.getElementById("english").value),
    parseInt(document.getElementById("hindi").value),
    parseInt(document.getElementById("sst").value),
    parseInt(document.getElementById("computer").value)
  ];

  const total = marks.reduce((a, b) => a + b, 0);
  const percentage = total / 6;
  let grade = "";
  let animation = "";

  if (percentage >= 90) {
    grade = "A+";
    animation = "🎉 Great Job Champ! You're a topper! 👑";
  } else if (percentage >= 75) {
    grade = "A";
    animation = "👍 Excellent Work! Keep shining!";
  } else if (percentage >= 60) {
    grade = "B";
    animation = "💪 Keep it up! You're doing good.";
  } else if (percentage >= 40) {
    grade = "C";
    animation = "✨ You can do better! Work harder.";
  } else {
    grade = "F";
    animation = "🌱 Don't give up! Grow and try again! 💖";
  }

  document.getElementById("summary").textContent = `👦 Name: ${name} | 🎓 Class: ${cls}`;
  document.getElementById("percentage").textContent = `📊 Percentage: ${percentage.toFixed(2)}%`;
  document.getElementById("grade").textContent = `🏅 Grade: ${grade}`;
  document.getElementById("animation").textContent = animation;

  document.getElementById("reportCard").classList.remove("hidden");
});
