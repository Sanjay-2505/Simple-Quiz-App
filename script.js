
const questions = [
    {
        question: "Which language is used for web development?",
        answers: [
            "Python",
            "HTML",
            "Java",
            "C++"
        ],
        correct: "HTML"
    },
    {
        question: "Which language is used to style web pages?",
        answers: [
            "CSS",
            "Python",
            "SQL",
            "C"
        ],
        correct: "CSS"
    },
    {
        question: "Which language makes web pages interactive?",
        answers: [
            "HTML",
            "SQL",
            "JavaScript",
            "C++"
        ],
        correct: "JavaScript"
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");

function showQuestion() {
    answered = false;

    feedback.textContent = "";
    nextButton.style.display = "none";
    answerButtons.innerHTML = "";

    let current = questions[currentQuestion];

    questionElement.textContent =
        (currentQuestion + 1) + ". " + current.question;

    current.answers.forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            checkAnswer(button, answer);
        });

        answerButtons.appendChild(button);
    });
}

function checkAnswer(button, selectedAnswer) {

    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;

    if (selectedAnswer === correctAnswer) {
        score++;
        feedback.textContent = "Correct Answer!";
        feedback.style.color = "green";
        button.classList.add("correct");
    } else {
        feedback.textContent = "Incorrect! Correct answer: " + correctAnswer;
        feedback.style.color = "red";
        button.classList.add("incorrect");
    }

    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        }
    });

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {

    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");

    document.getElementById("score").textContent =
        "Your Score: " + score + " / " + questions.length;
}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;
    answered = false;

    quizBox.classList.remove("hide");
    resultBox.classList.add("hide");

    showQuestion();
}

showQuestion();
