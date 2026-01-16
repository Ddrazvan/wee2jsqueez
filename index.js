const questions = [
  {
    question: "What does HTML stand for?",
    answers: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Tool Markup Language"],
    correct: 0
  },
  {
    question: "Which language styles web pages?",
    answers: ["HTML", "CSS", "JavaScript"],
    correct: 1
  },
  {
    question: "Which language adds interactivity?",
    answers: ["HTML", "CSS", "JavaScript"],
    correct: 2
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: ["//", "<!-- -->", "#"],
    correct: 0
  },
  {
    question: "Which tag links a JS file?",
    answers: ["<js>", "<script>", "<link>"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;

  const answersForm = document.getElementById("answers");
  answersForm.innerHTML = "";

  q.answers.forEach((answer, index) => {
    answersForm.innerHTML += `
      <label>
        <input type="radio" name="answer" value="${index}">
        ${answer}
      </label>
    `;
  });
}

function nextQuestion() {
  const selected = document.querySelector('input[name="answer"]:checked');

  if (!selected) return;

  if (parseInt(selected.value) === questions[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("score").innerText =
    `You scored ${score} out of ${questions.length}`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById("result").classList.add("hidden");
  document.getElementById("intro").classList.remove("hidden");
}
