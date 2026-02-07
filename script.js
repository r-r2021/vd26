const intro = document.querySelector('.intro');
const quiz = document.querySelector('.quiz');
const final = document.querySelector('.final');

const startBtn = document.querySelector('.start-btn');
const questionEl = document.querySelector('.question');
const answersDiv = document.querySelector('.answers');
const inputArea = document.querySelector('.input-area');
const inputField = document.querySelector('input');
const submitBtn = document.querySelector('.submit-btn');
const feedback = document.querySelector('.feedback');

let currentQuestion = 0;

startBtn.addEventListener('click', () => {
  intro.classList.add('hidden');
  quiz.classList.remove('hidden');
  loadQuestion();
});

/* QUESTIONS ARRAY */
const questions = [

  {
    type: "text",
    question: "What was my first ever nickname for you?",
    checkAnswer: (answer) => {
      const cleaned = answer.toLowerCase().replace(/\s+/g, '');
      return cleaned.includes("lilpp");
    },
    correctMessage: "You finally aren't having the memory of a goldfish 🙄"
  },

  
  {
    type: "mcq",
    question: "Where did we use to hang out during recess when we FIRST started talking?",
    answers: [
      "Staircase", // updated
      "Canteen",
      "Oval"
    ],
    correct: 0,
    wrongMessages: [
      "", // placeholder for correct
      "Oh wow. That’s just embarrassing 😏",
      "Try again, goldfish 🙃"
    ],
    correctMessage: "I knew you'd remember!"
  },

  
  {
    type: "mcq",
    question: "What made you start falling for me?",
    answers: [
      "The way you talk without even realizing it",
      "How comfortable everything felt with you",
      "The way you cared more than you admitted",
      "All of the above"
    ],
    correct: 3,
    correctMessage: "YAYAYAYAYAY!"
  }
];

/* LOAD QUESTION */
function loadQuestion() {
  feedback.innerText = "";
  answersDiv.innerHTML = "";
  inputArea.classList.add('hidden');

  const q = questions[currentQuestion];
  questionEl.innerText = q.question;

  if (q.type === "text") {
    inputArea.classList.remove('hidden');
    inputField.value = "";
  } else {
    q.answers.forEach((answer, index) => {
      const btn = document.createElement('button');
      btn.innerText = answer;
      btn.style.display = "block";
      btn.style.margin = "10px auto";
      btn.onclick = () => handleMCQ(index);
      answersDiv.appendChild(btn);
    });
  }
}

/* TEXT INPUT SUBMIT */
submitBtn.addEventListener('click', () => {
  const answer = inputField.value;
  const q = questions[currentQuestion];

  if (q.checkAnswer(answer)) {
    feedback.innerText = q.correctMessage;
    nextQuestion();
  } else {
    feedback.innerText = "Think harder 😌";
  }
});

/* MCQ HANDLER */
function handleMCQ(index) {
  const q = questions[currentQuestion];

  if (index === q.correct) {
    feedback.innerText = q.correctMessage;
    nextQuestion();
  } else {
    feedback.innerText = q.wrongMessages?.[index] || "Nope. Try again 😏";
  }
}

/* NEXT QUESTION */
function nextQuestion() {
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion >= questions.length) {
      quiz.classList.add('hidden');
      final.classList.remove('hidden');
    } else {
      loadQuestion();
    }
  }, 2500); // increased from 1200ms → 2500ms
}
