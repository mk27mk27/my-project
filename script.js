function {
    console.log("Testing failure");
}
const root = document.documentElement;

const toggleBtn =
document.getElementById("themeToggle");

const savedTheme =
localStorage.getItem("theme");

if(savedTheme){
    root.setAttribute(
        "data-theme",
        savedTheme
    );
}

toggleBtn.addEventListener("click", () => {

    const currentTheme =
    root.getAttribute("data-theme");

    const newTheme =
    currentTheme === "dark"
    ? "light"
    : "dark";

    root.setAttribute(
        "data-theme",
        newTheme
    );

    localStorage.setItem(
        "theme",
        newTheme
    );
});

function showMessage(){

    document.getElementById(
        "message"
    ).innerHTML =
    "Thank you for visiting my portfolio!";
}

const visits =
Number(
    localStorage.getItem(
        "portfolioVisits"
    ) || 0
) + 1;

localStorage.setItem(
    "portfolioVisits",
    visits
);

document.getElementById(
    "visitCount"
).textContent = visits;

document.getElementById(
    "year"
).textContent =
new Date().getFullYear();
