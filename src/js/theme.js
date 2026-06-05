function applyTheme() {

    const savedTheme =
        localStorage.getItem(
            "theme"
        ) || "light";

    document.body.classList.remove(
        "light",
        "dark"
    );

    document.body.classList.add(
        savedTheme
    );
}

function toggleTheme() {

    const currentTheme =
        localStorage.getItem(
            "theme"
        ) || "light";

    const newTheme =
        currentTheme === "light"
            ? "dark"
            : "light";

    localStorage.setItem(
        "theme",
        newTheme
    );

    applyTheme();
}

applyTheme();

const themeBtn =
    document.getElementById(
        "themeBtn"
    );

if (themeBtn) {

    themeBtn.addEventListener(
        "click",
        toggleTheme
    );

}