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

showFooterInfo();
showVisitMessage();