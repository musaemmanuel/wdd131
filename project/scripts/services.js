const services = [
    { name: `Wedding invitation cards`, category: `Design`, details: `Custom card designs ready for printing.` },
    { name: `Banners and posters`, category: `Design`, details: `Eye-catching banners for events, shops and churches.` },
    { name: `Logo and flyer design`, category: `Design`, details: `Branding materials for new and growing businesses.` },
    { name: `Colour printing`, category: `Printing`, details: `Sharp colour prints on paper and card.` },
    { name: `Photocopy and scanning`, category: `Printing`, details: `Fast copies and clean scans of your documents.` },
    { name: `Typing and document formatting`, category: `Secretarial`, details: `Letters, reports, projects and CVs typed and laid out neatly.` },
    { name: `FGN online verification`, category: `Online services`, details: `Help with federal government portal verification.` },
    { name: `Remita generation`, category: `Online services`, details: `Generate and print Remita payment slips.` },
    { name: `Online registration`, category: `Online services`, details: `Support with online forms and registrations.` }
];

const categories = [`All`, ...new Set(services.map((service) => service.category))];
const filterBox = document.querySelector("#filters");
const list = document.querySelector("#service-list");
const status = document.querySelector("#filter-status");

function showServices(category) {
    const matches = category === `All`
        ? services
        : services.filter((service) => service.category === category);

    list.innerHTML = matches.map((service) => `
        <li>
            <h3>${service.name}</h3>
            <p>${service.details}</p>
            <span class="tag">${service.category}</span>
        </li>`).join(``);

    status.textContent = `Showing ${matches.length} of ${services.length} services (${category}).`;
    localStorage.setItem(`kowehFilter`, category);
}

function buildFilters(active) {
    filterBox.innerHTML = categories.map((category) => `
        <button type="button" aria-pressed="${category === active}">${category}</button>`).join(``);
}

filterBox.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (button) {
        buildFilters(button.textContent);
        showServices(button.textContent);
    }
});

const saved = localStorage.getItem(`kowehFilter`);
const startCategory = categories.includes(saved) ? saved : `All`;
buildFilters(startCategory);
showServices(startCategory);