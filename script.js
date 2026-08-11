const questions = [
{
question: "Which Git command downloads a repository?",
options: ["Pull", "Clone", "Push", "Fetch"],
answer: "Clone"
},


{
    question: "Which language is used for styling web pages?",
    options: ["HTML", "jQuery", "CSS", "XML"],
    answer: "CSS"
},

{
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Google", "Netscape", "Oracle"],
    answer: "Netscape"
},

{
    question: "Which is NOT a JavaScript framework?",
    options: ["React", "Angular", "Vue", "Python Script"],
    answer: "Python Script"
},

{
    question: "What converts high-level code into machine code?",
    options: [
        "Compiler",
        "Interpreter",
        "Assembler",
        "Linker"
    ],
    answer: "Compiler"
}


];

let currentQuestion = 0;
let score = 0;
let userName = "";
let timeLeft = 30;
let timer;

function start() {


userName = document
    .getElementById("name")
    .value
    .trim();

if (userName === "") {
    alert("Please enter your name");
    return;
}

document
    .getElementById("login")
    .classList.add("hide");

document
    .getElementById("quiz")
    .classList.remove("hide");

currentQuestion = 0;
score = 0;
timeLeft = 30;

document.getElementById("total").innerText =
    questions.length;

questions.sort(function() {
    return Math.random() - 0.5;
});

loadQuestion();

startTimer();


}

function loadQuestion() {


let q = questions[currentQuestion];

document.getElementById("num").innerText =
    currentQuestion + 1;

document.getElementById("question").innerText =
    q.question;

document.getElementById("progress").style.width =
    ((currentQuestion + 1) / questions.length) * 100 + "%";

let optionsBox =
    document.getElementById("options");

optionsBox.innerHTML = "";

q.options.forEach(function(option) {

    let button =
        document.createElement("button");

    button.innerText = option;

    button.onclick = function() {
        checkAnswer(button, option);
    };

    optionsBox.appendChild(button);
});

document.getElementById("next").style.display =
    "none";


}

function checkAnswer(button, answer) {


let buttons =
    document.querySelectorAll("#options button");

buttons.forEach(function(btn) {
    btn.disabled = true;
});

if (answer === questions[currentQuestion].answer) {

    score++;

    button.classList.add("correct");

} else {

    button.classList.add("wrong");

    buttons.forEach(function(btn) {

        if (
            btn.innerText ===
            questions[currentQuestion].answer
        ) {
            btn.classList.add("correct");
        }

    });
}

document.getElementById("next").style.display =
    "block";


}

function next() {


currentQuestion++;

if (currentQuestion < questions.length) {

    loadQuestion();

} else {

    showResult();
}


}

function startTimer() {


clearInterval(timer);

document.getElementById("time").innerText =
    timeLeft;

timer = setInterval(function() {

    timeLeft--;

    document.getElementById("time").innerText =
        timeLeft;

    if (timeLeft <= 0) {

        clearInterval(timer);

        showResult();
    }

}, 1000);


}

function showResult() {


clearInterval(timer);

document
    .getElementById("quiz")
    .classList.add("hide");

document
    .getElementById("result")
    .classList.remove("hide");

let percentage =
    Math.round(
        (score / questions.length) * 100
    );

document.getElementById("score").innerText =
    userName +
    " scored " +
    score +
    "/" +
    questions.length;

document.getElementById("percent").innerText =
    "Accuracy: " +
    percentage +
    "%";

saveScore();


}

function saveScore() {


let leaderboard =
    JSON.parse(
        localStorage.getItem("quizLeaderboard")
    ) || [];

leaderboard.push({
    name: userName,
    score: score
});

leaderboard.sort(function(a, b) {
    return b.score - a.score;
});

leaderboard =
    leaderboard.slice(0, 5);

localStorage.setItem(
    "quizLeaderboard",
    JSON.stringify(leaderboard)
);

showLeaderboard(leaderboard);


}

function showLeaderboard(leaderboard) {


let list =
    document.getElementById("leaders");

list.innerHTML = "";

leaderboard.forEach(function(player, index) {

    let li =
        document.createElement("li");

    li.innerText =
        (index + 1) +
        ". " +
        player.name +
        " - " +
        player.score;

    list.appendChild(li);
});


}

function dark() {


document.body.classList.toggle("dark");


}
