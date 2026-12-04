const form = document.querySelector("#enquiry-form");
const message = document.querySelector("#form-message");

function getEnquiries() {
    return JSON.parse(localStorage.getItem(`kowehEnquiries`)) || [];
}

function saveEnquiry(enquiry) {
    const enquiries = getEnquiries();
    enquiries.push(enquiry);
    localStorage.setItem(`kowehEnquiries`, JSON.stringify(enquiries));
    return enquiries.length;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const enquiry = {
        name: form.elements.fullname.value.trim(),
        phone: form.elements.phone.value.trim(),
        service: form.elements.service.value,
        details: form.elements.details.value.trim(),
        date: new Date().toLocaleDateString()
    };

    if (enquiry.details.length < 10) {
        message.className = `error`;
        message.textContent = `Please describe what you need in at least 10 characters.`;
        return;
    }

    const total = saveEnquiry(enquiry);
    message.className = ``;
    message.textContent = `Thank you, ${enquiry.name}. Your ${enquiry.service} enquiry is saved (enquiry ${total} on this device). We will call you on ${enquiry.phone}.`;
    form.reset();
});