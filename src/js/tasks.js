let tasks = [];

const taskList =
    document.getElementById(
        "taskList"
    );

const taskTitle =
    document.getElementById(
        "taskTitle"
    );

const taskDescription =
    document.getElementById(
        "taskDescription"
    );

const addTaskBtn =
    document.getElementById(
        "addTask"
    );

loadTasks();

addTaskBtn.addEventListener(
    "click",
    createTask
);

function loadTasks() {

    tasks =
        JSON.parse(
            localStorage.getItem(
                "tasks"
            )
        ) || [];

    renderTasks();
}

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function createTask() {

    const title =
        taskTitle.value.trim();

    const description =
        taskDescription.value.trim();

    if (!title) {

        alert(
            "Ingresa un título"
        );

        return;
    }

    const task = {

        id: Date.now(),

        title,

        description,

        status:
            "Pendiente",

        createdAt:
            new Date()
            .toLocaleString()

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskTitle.value = "";

    taskDescription.value = "";
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li =
            document.createElement(
                "li"
            );

        li.className =
            "task-card";

        li.innerHTML = `

            <h3>
                ${task.title}
            </h3>

            <p>
                ${task.description}
            </p>

            <p>
                Estado:
                <strong>
                    ${task.status}
                </strong>
            </p>

            <button
                data-id="${task.id}"
                class="complete-btn"
            >
                Completar
            </button>

            <button
                data-id="${task.id}"
                class="edit-btn"
            >
                Editar
            </button>

            <button
                data-id="${task.id}"
                class="delete-btn"
            >
                Eliminar
            </button>

        `;

        taskList.appendChild(li);

    });

    attachEvents();

    updateStatistics();
}

function attachEvents() {

    document
        .querySelectorAll(
            ".complete-btn"
        )
        .forEach(btn => {

            btn.addEventListener(
                "click",
                () => {

                    completeTask(
                        Number(
                            btn.dataset.id
                        )
                    );

                }
            );

        });

    document
        .querySelectorAll(
            ".edit-btn"
        )
        .forEach(btn => {

            btn.addEventListener(
                "click",
                () => {

                    editTask(
                        Number(
                            btn.dataset.id
                        )
                    );

                }
            );

        });

    document
        .querySelectorAll(
            ".delete-btn"
        )
        .forEach(btn => {

            btn.addEventListener(
                "click",
                () => {

                    deleteTask(
                        Number(
                            btn.dataset.id
                        )
                    );

                }
            );

        });
}

function completeTask(id) {

    const task =
        tasks.find(
            t => t.id === id
        );

    if (!task)
        return;

    task.status =
        "Completada";

    saveCompletedTaskHistory(
        task
    );

    saveTasks();

    renderTasks();
}

function editTask(id) {

    const task =
        tasks.find(
            t => t.id === id
        );

    if (!task)
        return;

    const newTitle =
        prompt(
            "Nuevo título",
            task.title
        );

    if (!newTitle)
        return;

    const newDescription =
        prompt(
            "Nueva descripción",
            task.description
        );

    task.title =
        newTitle;

    task.description =
        newDescription || "";

    saveTasks();

    renderTasks();
}

function deleteTask(id) {

    tasks =
        tasks.filter(
            t => t.id !== id
        );

    saveTasks();

    renderTasks();
}

function saveCompletedTaskHistory(task) {

    let history =
        JSON.parse(
            localStorage.getItem(
                "history"
            )
        ) || [];

    history.push({

        type:
            "task",

        taskId:
            task.id,

        title:
            task.title,

        completedAt:
            new Date()
            .toLocaleString()

    });

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );
}

function updateStatistics() {

    const completed =
        tasks.filter(
            t =>
                t.status ===
                "Completada"
        ).length;

    const counter =
        document.getElementById(
            "completedTasks"
        );

    if (counter) {

        counter.textContent =
            completed;

    }
}