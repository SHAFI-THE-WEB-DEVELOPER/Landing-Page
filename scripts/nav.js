const hamburger = document.querySelector(".btn-hamburger");
const sidebar = document.querySelector(".mobile-sidebar");
const overlay = document.querySelector(".sidebar-overlay");

const sidebarLinks = document.querySelectorAll(".sidebar-nav a");


/* =========================
   TOGGLE SIDEBAR
========================= */

hamburger.addEventListener("click", () => {

    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");

    // Change hamburger icon
    if (sidebar.classList.contains("active")) {

        hamburger.innerHTML = `
            <i class="fa-solid fa-xmark"></i>
        `;

        document.body.style.overflow = "hidden";

    } else {

        hamburger.innerHTML = `
            <i class="fa-solid fa-bars"></i>
        `;

        document.body.style.overflow = "";
    }

});


/* =========================
   CLOSE SIDEBAR
========================= */

function closeSidebar() {

    sidebar.classList.remove("active");
    overlay.classList.remove("active");

    hamburger.innerHTML = `
        <i class="fa-solid fa-bars"></i>
    `;

    document.body.style.overflow = "";
}


/* =========================
   CLICK OVERLAY
========================= */

overlay.addEventListener("click", closeSidebar);


/* =========================
   CLICK NAVIGATION LINK
========================= */

sidebarLinks.forEach(link => {

    link.addEventListener("click", closeSidebar);

});