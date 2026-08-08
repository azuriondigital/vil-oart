/* =========================================================
   VILÃO ART
   SCRIPT.JS
   PARTE 1
========================================================= */


/* =========================================================
   01. ELEMENTOS
========================================================= */

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const header = document.querySelector(".header");


/* =========================================================
   02. MENU MOBILE
========================================================= */

if (menuToggle && mobileNav) {

    menuToggle.addEventListener("click", () => {

        mobileNav.classList.toggle("active");

        const isOpen =
            mobileNav.classList.contains("active");


        /* Troca o ícone */

        const icon =
            menuToggle.querySelector("i");

        if (icon) {

            icon.className = isOpen
                ? "ri-close-line"
                : "ri-menu-3-line";

        }


        /* Acessibilidade */

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    });

}


/* =========================================================
   03. FECHAR MENU AO CLICAR EM UM LINK
========================================================= */

const mobileLinks =
    document.querySelectorAll(
        ".mobile-nav a"
    );


mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (!mobileNav) return;

        mobileNav.classList.remove("active");


        /* Volta o ícone */

        if (menuToggle) {

            const icon =
                menuToggle.querySelector("i");

            if (icon) {

                icon.className =
                    "ri-menu-3-line";

            }

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

});


/* =========================================================
   04. HEADER AO ROLAR
========================================================= */

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


/* Executa ao carregar */

updateHeader();


/* Executa durante o scroll */

window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
);


/* =========================================================
   05. FECHAR MENU AO CLICAR FORA
========================================================= */

document.addEventListener("click", event => {

    if (!mobileNav || !menuToggle) return;


    const clickedInsideMenu =
        mobileNav.contains(event.target);

    const clickedButton =
        menuToggle.contains(event.target);


    if (
        !clickedInsideMenu &&
        !clickedButton
    ) {

        mobileNav.classList.remove("active");


        const icon =
            menuToggle.querySelector("i");

        if (icon) {

            icon.className =
                "ri-menu-3-line";

        }

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


/* =========================================================
   06. ESC FECHA O MENU
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (event.key !== "Escape") return;

        if (!mobileNav || !menuToggle) return;


        mobileNav.classList.remove("active");


        const icon =
            menuToggle.querySelector("i");

        if (icon) {

            icon.className =
                "ri-menu-3-line";

        }


        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }
);


/* =========================================================
   07. SCROLL SUAVE PARA LINKS INTERNOS
========================================================= */

const internalLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


internalLinks.forEach(link => {

    link.addEventListener("click", event => {

        const targetId =
            link.getAttribute("href");


        if (
            !targetId ||
            targetId === "#"
        ) {

            return;

        }


        const target =
            document.querySelector(targetId);


        if (!target) return;


        event.preventDefault();


        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* =========================================================
   08. ANO AUTOMÁTICO DO FOOTER
========================================================= */

const currentYear =
    new Date().getFullYear();


const yearElements =
    document.querySelectorAll(
        ".footer-bottom span"
    );


yearElements.forEach(element => {

    if (
        element.textContent.includes("2026")
    ) {

        element.textContent =
            element.textContent.replace(
                "2026",
                currentYear
            );

    }

});


/* =========================================================
   09. DETECTAR LINK ATIVO
========================================================= */

const sections =
    document.querySelectorAll(
        "main section[id]"
    );

const navLinks =
    document.querySelectorAll(
        ".nav a"
    );


function updateActiveLink() {

    let currentSection = "";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 180;

        const sectionHeight =
            section.offsetHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        const href =
            link.getAttribute("href");


        link.classList.toggle(
            "active",
            href === `#${currentSection}`
        );

    });

}


window.addEventListener(
    "scroll",
    updateActiveLink,
    { passive: true }
);


updateActiveLink();


/* =========================================================
   10. LOG
========================================================= */

console.log(
    "🎨 Vilão Art carregado com sucesso."
);