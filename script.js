// Scroll suave dos links do menu

const links = document.querySelectorAll('nav a[href^="#"]');

links.forEach(link => {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const id = this.getAttribute("href");

        const destino = document.querySelector(id);

        destino.scrollIntoView({

            behavior: "smooth"

        });

    });

});