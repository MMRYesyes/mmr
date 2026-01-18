let currentQuestion = 0;
const questions = document.querySelectorAll(".question");

function scrollToQuiz() {
  document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
}

function nextQuestion() {
  questions[currentQuestion].classList.add("hidden");
  currentQuestion++;
  questions[currentQuestion].classList.remove("hidden");
}

function showResult() {
  questions[currentQuestion].classList.add("hidden");
  document.querySelector(".result").classList.remove("hidden");
}
