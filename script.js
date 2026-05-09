document.addEventListener('DOMContentLoaded', () => {

    const questions = [
        {
            question: "Як називається гра де ти пригаєш за кубика?",
            answers: ["Geometry Dash", "My Day-To-Day", "Clash Royale", "MineCraft"],
            correct: 0
        },
        {
            question: "Яка із цих ігор належить до жанру аркади?",
            answers: ["Casino-777", "Головоломка", "FIFA-26", "Pac-Man"],
            correct: 3
        },
        {
            question: "З якого додатку найбезпечніше скачувати ігри?",
            answers: ["games.without.virus.com", "HappyMod", "Play Market", "Magazin_igor"],
            correct: 2
        },
        {
            question: "Як пройти Майнкрафт?",
            answers: ["Знайти діамант", "Вбити Ендер-Дракона", "Потрапити в Незер", "Добути бедрок"],
            correct: 1
        },
        {
            question: "Яка гра про баскетбол?",
            answers: ["FIFA-26", "Golf", "NBA 2K", "WWE"],
            correct: 2
        },
        {
            question: "В яку із цих ігор можна пограти в двох?",
            answers: ["Red Ball", "Rayman Jungle Run", "Hay Day", "Вогонь і Вода"],
            correct: 3
        },
        {
            question: "Яка сама найскладніша гра?",
            answers: ["Flying Bird", "SuperMeatBoy", "CupHead", "Mario"],
            correct: 3
        },
        {
            question: "У якій грі потрібно ловити монстрів у покемон-кулю?",
            answers: ["Pokemon", "Monster Hunter", "Palworld", "Digimon"],
            correct: 0
        },
        {
            question: "Як називається територія навколо Чорнобильської АЕС?",
            answers: ["Пустка", "Зона", "4 енергоблок", "Полігон"],
            correct: 1
        },
        {
            question: "Якого кольору привид Клайд у грі Pac-Man?",
            answers: ["Червоного", "Рожевого", "Блакитного", "Помаранчевого"],
            correct: 3
        },
    ];

    const startScreen = document.querySelector("#start-screen");
    const quizScreen = document.querySelector("#quiz-screen");
    const resultScreen = document.querySelector("#result-screen");

    const startBtn = document.querySelector("#start-btn");
    const restartBtn = document.querySelector("#restart-btn");

    const resultText = document.querySelector("#result-text");
    const questionText = document.querySelector("#question-text");
    const answersContainer = document.querySelector("#answers-container");
    const timerDisplay = document.querySelector('#timer');

    let questionIndex = 0;
    let score = 0;
    let timer = 15;
    let interval;

    function showQuestion(question) {
        clearInterval(interval);
        startTimer();

        answersContainer.innerHTML = '';
        questionText.innerText = question.question;

        question.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.innerText = answer;
            button.classList.add('answer-btn');

            button.addEventListener('click', () => checkAnswer(index));

            answersContainer.appendChild(button);
        });
    }

    function nextQuestion() {
        questionIndex++;

        if (questionIndex < questions.length) {
            showQuestion(questions[questionIndex]);
        } else {
            showResult();
        }
    }

    function checkAnswer(index) {
        clearInterval(interval);

        const buttons = document.querySelectorAll('.answer-btn');

        buttons.forEach((btn, i) => {
            btn.disabled = true;

            if (i === questions[questionIndex].correct) {
                btn.classList.add('correct');
            } else if (i === index) {
                btn.classList.add('wrong');
            }
        });

        if (index === questions[questionIndex].correct) {
            score++;
        }

        setTimeout(nextQuestion, 1000);
    }

    function showResult() {
        quizScreen.classList.add('hide');
        resultScreen.classList.remove('hide');

        const accuracy = Math.round((score / questions.length) * 100);
        resultText.innerText = `Твій результат: ${score}/${questions.length} (${accuracy}%)`;
    }

    function startGame() {
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        quizScreen.classList.remove('hide');

        questionIndex = 0;
        score = 0;

        showQuestion(questions[questionIndex]);
    }

    function startTimer() {
        timer = 15;
        timerDisplay.innerText = `Час: ${timer}`;

        interval = setInterval(() => {
            timer--;
            timerDisplay.innerText = `Час: ${timer}`;

            if (timer <= 0) {
                clearInterval(interval);
                nextQuestion();
            }
        }, 1000);
    }

    startBtn.addEventListener('click', startGame);
    restartBtn.addEventListener('click', startGame);

});
