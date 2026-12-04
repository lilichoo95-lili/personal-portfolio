// Show and hide the mobile navigation (works on every page).
const menuButton = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        navLinks.classList.toggle("show");
        const opened = navLinks.classList.contains("show");
        menuButton.setAttribute("aria-expanded", opened);
        menuButton.textContent = opened ? "✕" : "☰";
    });
}


const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
        const status = document.getElementById("form-status");

        if (!name || !email || !subject || !message) {
            status.textContent = "Please complete all fields.";
            return;
        }

        const mailSubject = encodeURIComponent(subject);
        const mailBody = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
        status.textContent = "Your email application will open with your message ready.";
        window.location.href = "mailto:adagmawit18@gmail.com?subject=" + mailSubject + "&body=" + mailBody;
    });
}


const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}