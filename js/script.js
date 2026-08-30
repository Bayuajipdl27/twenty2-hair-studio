/* =========================================
   MOBILE MENU
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".navbar nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});


/* =========================================
   CLOSE MENU AFTER CLICK
========================================= */

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});


/* =========================================
   PRICE FILTER
========================================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const priceCards =
    document.querySelectorAll(".price-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // hapus active dari semua tombol
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // aktifkan tombol yang dipilih
        button.classList.add("active");

        const category =
            button.getAttribute("data-category");


        priceCards.forEach(card => {

            const cardCategory =
                card.getAttribute("data-category");


            if (
                category === "all" ||
                category === cardCategory
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});