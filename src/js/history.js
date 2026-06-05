const container =
    document.getElementById(
        "historyContainer"
    );

const history =
    JSON.parse(
        localStorage.getItem(
            "history"
        )
    ) || [];

renderHistory();

function renderHistory() {

    container.innerHTML = "";

    if (
        history.length === 0
    ) {

        container.innerHTML =
            "<p>No hay registros.</p>";

        return;
    }

    history
        .slice()
        .reverse()
        .forEach(item => {

            const div =
                document.createElement(
                    "div"
                );

            div.className =
                "task-card";

            if (
                item.type ===
                "pomodoro"
            ) {

                div.innerHTML = `

                    <h3>
                        🍅 Pomodoro
                    </h3>

                    <p>
                        Duración:
                        ${item.duration}
                        min
                    </p>

                    <p>
                        ${item.completedAt}
                    </p>

                `;

            } else {

                div.innerHTML = `

                    <h3>
                        ✅ Tarea completada
                    </h3>

                    <p>
                        ${item.title}
                    </p>

                    <p>
                        ${item.completedAt}
                    </p>

                `;

            }

            container.appendChild(
                div
            );

        });
}

document
    .getElementById(
        "backBtn"
    )
    .addEventListener(
        "click",
        () => {

            window.location.href =
                "dashboard.html";

        }
    );