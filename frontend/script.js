
console.log("Shakthi Portfolio Loaded!");

// Fetch projects from backend
async function loadProjects() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/projects"
        );

        const projects = await response.json();

        const projectContainer =
            document.querySelector(".project-container");

        projectContainer.innerHTML = "";

        projects.forEach(project => {
            const card = document.createElement("div");

            card.className = "project-card";

            card.innerHTML = `
                <h3>${project.name}</h3>
                <p>${project.description}</p>
            `;

            projectContainer.appendChild(card);
        });

        console.log("Projects loaded successfully!");

    } catch (error) {
        console.error("Unable to load projects:", error);
    }
}

// Load projects when page opens
loadProjects();

// Contact form submission
const contactForm = document.querySelector("#contactForm");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message").value;

    const status = document.querySelector("#formStatus");

    try {
        const response = await fetch(
            "http://localhost:5000/api/contact",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    message
                })
            }
        );

        const result = await response.json();

        status.textContent = result.message;

        if (result.success) {
            contactForm.reset();
        }

    } catch (error) {
        status.textContent = "Unable to send message. Try again.";
    }
});

// Animated typing effect
const typingElement = document.getElementById("typing");

const roles = [
    "Web Developer",
    "CSE Student",
    "UI/UX Designer",
    "Tech Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        typingElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 110);
}

typeEffect();
