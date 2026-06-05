let minutes = 2;
let seconds = 0;

let timerInterval = null;

const timerDisplay =
    document.getElementById(
        "timer"
    );

const startBtn =
    document.getElementById(
        "startBtn"
    );

const pauseBtn =
    document.getElementById(
        "pauseBtn"
    );

const resetBtn =
    document.getElementById(
        "resetBtn"
    );

updateDisplay();

startBtn.addEventListener(
    "click",
    startTimer
);

pauseBtn.addEventListener(
    "click",
    pauseTimer
);

resetBtn.addEventListener(
    "click",
    resetTimer
);

function startTimer() {

    if (timerInterval)
        return;

    timerInterval =
        setInterval(() => {

            if (
                minutes === 0 &&
                seconds === 0
            ) {

                completePomodoro();

                return;
            }

            if (seconds === 0) {

                minutes--;
                seconds = 59;

            } else {

                seconds--;

            }

            updateDisplay();

        }, 1000);
}

function pauseTimer() {

    clearInterval(
        timerInterval
    );

    timerInterval = null;
}

function resetTimer() {

    clearInterval(
        timerInterval
    );

    timerInterval = null;

    minutes = 25;
    seconds = 0;

    updateDisplay();
}

function updateDisplay() {

    timerDisplay.textContent =

        `${String(minutes)
            .padStart(2, "0")}
        :
        ${String(seconds)
            .padStart(2, "0")}`;
}

function completePomodoro() {

    clearInterval(
        timerInterval
    );

    timerInterval = null;

    savePomodoroHistory();

    updatePomodoroStats();

    alert(
        "Pomodoro completado 🎉"
    );

    minutes = 25;
    seconds = 0;

    updateDisplay();
}

function savePomodoroHistory() {

    let history =
        JSON.parse(
            localStorage.getItem(
                "history"
            )
        ) || [];

    history.push({

        type: "pomodoro",

        duration: 25,

        completedAt:
            new Date()
            .toLocaleString()

    });

    localStorage.setItem(

        "history",

        JSON.stringify(
            history
        )

    );
}

function updatePomodoroStats() {

    const history =
        JSON.parse(
            localStorage.getItem(
                "history"
            )
        ) || [];

    const totalPomodoros =
        history.filter(
            item =>
                item.type ===
                "pomodoro"
        ).length;

    const counter =
        document.getElementById(
            "pomodoroCount"
        );

    if (counter) {

        counter.textContent =
            totalPomodoros;

    }
}

updatePomodoroStats();