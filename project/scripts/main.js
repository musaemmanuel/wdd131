function showFooterInfo() {
    const today = new Date();
    document.querySelector("#currentyear").textContent = today.getFullYear();
    document.querySelector("#lastModified").textContent = document.lastModified;
}

function showVisitMessage() {
    const note = document.querySelector("#visit-note");

    if (!note) {
        return;
    }

    const visits = Number(localStorage.getItem("kowehVisits")) + 1;
    localStorage.setItem("kowehVisits", visits);

    if (visits === 1) {
        note.textContent = `Welcome to Koweh ICT Centre. We are glad you stopped by.`;
    } else {
        note.textContent = `Welcome back. This is your visit number ${visits} to our website.`;
    }
}

function setupMenu() {
    const menuButton = document.querySelector("#menu-button");
    const mainNav = document.querySelector("#main-nav");

    if (!menuButton || !mainNav) {
        return;
    }

    menuButton.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        menuButton.innerHTML = isOpen ? "&times;" : "&#9776;";
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth >= 700 && mainNav.classList.contains("open")) {
            mainNav.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open menu");
            menuButton.innerHTML = "&#9776;";
        }
    });
}

showFooterInfo();
showVisitMessage();
setupMenu();