// Data is in the form like we get it from json method
const quizData = [
  {
    question: "What does HTML stands for?",
    options: [
      "HyperText Markup Language",
      "HyperLink Markup Language",
      "HyperText Machine Language",
      "Hyper Transfer Markup Language",
    ],
    correct: 0,
  },
  {
    question:
      "Which css property is used to control the spacing between Elements?",
    options: ["margin", "padding", "spacing", "border-spacing"],
    correct: 1,
  },
  {
    question: "What JS funcion is used to select an HTML element by its id?",
    options: [
      "document.query",
      "getELementById",
      "selectElement",
      "getELementByClassName",
    ],
    correct: 1,
  },
  {
    question:
      "In react.js which hook is used to perform side effects in a function component?",
    options: ["useEffect", "useState", "useContext", "useReduce"],
    correct: 0,
  },
  {
    question: "Which HTML element is used to creat an ordered list?",
    options: ["<ul>", "<ui>", "<ol>", "<dl>"],
    correct: 2,
  },
];

const answerElm = document.querySelectorAll(".option");

const [questionEle, option1, option2, option3, option4] =
  document.querySelectorAll(
    "#question",
    "#option-1",
    "#option-2",
    "#option-3",
    "#option-4"
  );

const submitBtn = document.querySelector("#button");
const quiz = document.querySelector(".quiz");

let currentQuiz = 0;
let score = 0;

// step 3

const loadQuiz = () => {
  const { question, options } = quizData[currentQuiz];
  console.log(question);
  questionEle.innerText = `${currentQuiz + 1}:${question}`;
  options.forEach((curOption, index) => {
    window[`option-${index + 1}`].innerText = curOption;
  });
};
loadQuiz();

// step 4

const getSelectionOption = () => {
  let ansIndex;
  answerElm.forEach((curOption, index) => {
    if (curOption.checked) {
      ansIndex = index;
    }
  });
  return ansIndex;
};

const deselectedAnswers = () => {
  return answerElm.forEach((curElem) => {
    curElem.checked = false;
  });
};

submitBtn.addEventListener("click", () => {
  const selectedOptionIndex = getSelectionOption();
  console.log(selectedOptionIndex);

  // statement for increment in the score if the answer is correct
  if (selectedOptionIndex === quizData[currentQuiz].correct) {
    score = score + 1;
  }

  currentQuiz++;

  if (currentQuiz < quizData.length) {
    deselectedAnswers();
    loadQuiz();
  } else {
    quiz.innerHTML = `
        <div class="result">
        <h2>Your score: ${score}/${quizData.length} Correct Answers</h2>
        <p id="para">Congratulations on completiong the quiz! </p>
        <button id="reloadBtn" onclick="location.reload()">Play Again</button>
        </div>`;
  }
});
