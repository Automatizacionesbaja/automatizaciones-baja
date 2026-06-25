// =====================================================
// AUTOMATIZACIONES BAJA
// Script v3.0
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("menu");

    if (menuToggle && menu) {
        menuToggle.addEventListener("click", () => {
            menu.classList.toggle("active");
        });
    }

    const enlaces = document.querySelectorAll('a[href^="#"]');

    enlaces.forEach(enlace => {
        enlace.addEventListener("click", function (e) {
            e.preventDefault();

            const destino = document.querySelector(this.getAttribute("href"));

            if (destino) {
                destino.scrollIntoView({
                    behavior: "smooth"
                });
            }

            if (menu) {
                menu.classList.remove("active");
            }
        });
    });

    // Galería automática CONTROL DE TALLER

    const mainScreenshot = document.getElementById("mainScreenshot");
    const galleryItems = document.querySelectorAll(".gallery-item");

    let currentIndex = 0;

    function cambiarImagen(index) {
        if (!mainScreenshot || galleryItems.length === 0) return;

        const item = galleryItems[index];
        const img = item.getAttribute("data-img");

        if (!img) return;

        mainScreenshot.style.opacity = "0";

        setTimeout(() => {
            mainScreenshot.src = img;
            mainScreenshot.style.opacity = "1";
        }, 250);

        galleryItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");

        currentIndex = index;
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener("click", () => {
            cambiarImagen(index);
        });
    });

    setInterval(() => {
        currentIndex++;

        if (currentIndex >= galleryItems.length) {
            currentIndex = 0;
        }

        cambiarImagen(currentIndex);

    }, 4000);

});