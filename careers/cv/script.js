const video1 = document.getElementById('projectVideo1');
const video2 = document.getElementById('projectVideo2');
const video3 = document.getElementById('projectVideo3');
    const menuIcon = document.querySelector(".menu-icon");
    const sidebar = document.querySelector(".sidebar");
    const closeIcon = document.querySelector(".close-icon");
    const sidebarLinks = document.querySelectorAll(".sidebar-links a");

    menuIcon.addEventListener("click", () => {
        sidebar.classList.toggle("open-sidebar");
    });

    closeIcon.addEventListener("click", () => {
        sidebar.classList.remove("open-sidebar");
    });

    sidebarLinks.forEach(link => {
        link.addEventListener("click", () => {
            sidebar.classList.remove("open-sidebar");
        });
    });
    const revealSections = document.querySelectorAll(".reveal-section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
}, {
    threshold: 0.18
});

revealSections.forEach((section) => observer.observe(section));