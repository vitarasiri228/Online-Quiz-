const questions = [

    {
        question: "Which Git command is used to download a repository from a remote server to your local machine?",

        options: [
            "Pull",
            "Clone",
            "Push",
            "Fetch"
        ],

        answer: "Clone"
    },

    {
        question: "Which language is used for styling web pages?",

        options: [
            "HTML",
            "JQuery",
            "CSS",
            "XML"
        ],

        answer: "CSS"
    },

    {
        question: "Which company developed JavaScript?",

        options: [
            "Microsoft",
            "Google",
            "Netscape",
            "Oracle"
        ],

        answer: "Netscape"
    },

    {
        question: "Which is not a JavaScript framework?",

        options: [
            "React",
            "Angular",
            "Vue",
            "Python Script"
        ],

        answer: "Python Script"
    },

    {
        question: "What term is used to describe a computer program that translates high-level source code into machine language all at once before execution?",

        options: [
            "Compiler",
            "Interpreter",
            "Assembler",
            "Linker"
        ],

        answer: "Compiler"
    }

];


questions.sort(() => Math.random() - 0.5);

let currentQuestion = 0;

let score = 0;

let userName = "";

let timeLeft = 30;

const questionElement =
    document.getElementById("question");

const optionButtons =
    document.querySelectorAll(".option-btn");

const nextButton =
    document.getElementById("next-btn");

const timerElement =
    document.getElementById("timer");

function startQuiz() {

    userName =
        document.getElementById("username").value;

    if (userName === "") {

        alert("Please Enter Your Name");

        return;
    }

    document.getElementById("login-box")
        .classList.add("hide");

    document.getElementById("quiz-container")
        .classList.remove("hide");

    loadQuestion();

    startTimer();
}

function loadQuestion() {

    let currentQuiz =
        questions[currentQuestion];

    questionElement.innerText =
        currentQuiz.question;

    optionButtons.forEach((button, index) => {

        button.innerText =
            currentQuiz.options[index];

        button.disabled = false;

        button.onclick = () => {

            checkAnswer(button.innerText);
        };
    });

    nextButton.style.display = "none";
}

function checkAnswer(selectedAnswer) {

    if (
        selectedAnswer ===
        questions[currentQuestion].answer
    ) {

        score++;

    } else {

        score--;
    }

    optionButtons.forEach(button => {

        button.disabled = true;
    });

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {

    currentQuestion++;

    if (
        currentQuestion < questions.length
    ) {

        loadQuestion();

    } else {

        showResult();
    }
});

function startTimer() {

    let timer = setInterval(() => {

        timeLeft--;

        timerElement.innerText = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            showResult();
        }

    }, 1000);
}

function showResult() {

    document.getElementById("quiz")
        .classList.add("hide");

    document.getElementById("result")
        .classList.remove("hide");

    document.getElementById("final-result")
        .innerText =
        userName +
        ", Your Score is: " +
        score;

    let leaderboard =
        JSON.parse(
            localStorage.getItem("leaderboard")
        ) || [];

    leaderboard.push({
        name: userName,
        score: score
    });

    localStorage.setItem(
        "leaderboard",
        JSON.stringify(leaderboard)
    );

    let leaderboardList =
        document.getElementById(
            "leaderboard-list"
        );

    leaderboardList.innerHTML = "";

    leaderboard.forEach(player => {

        let li =
            document.createElement("li");

        li.innerText =
            player.name +
            " : " +
            player.score;

        leaderboardList.appendChild(li);
    });
}

function toggleDarkMode() {

    document.body.classList.toggle("dark");
}