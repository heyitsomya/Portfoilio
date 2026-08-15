/* =====================================================
   SOMYA GOYAL - PORTFOLIO JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE MENU
===================================================== */

const menuButton = document.getElementById("menuBtn");
const navigation = document.getElementById("navMenu");


if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        const menuIsOpen =
            navigation.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            menuIsOpen ? "true" : "false"
        );

    });


    const navigationLinks =
        navigation.querySelectorAll("a");


    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}



/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");


if (
    "IntersectionObserver" in window &&
    revealElements.length > 0
) {

    const revealObserver =
        new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}



/* =====================================================
   SMOOTH SCROLL
===================================================== */

const internalLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


internalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId =
            link.getAttribute("href");


        if (
            !targetId ||
            targetId === "#"
        ) {
            return;
        }


        const targetElement =
            document.querySelector(targetId);


        if (!targetElement) {
            return;
        }


        event.preventDefault();


        targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });


        /*
         * Update the URL without causing
         * another jump.
         */

        if (
            window.history &&
            window.history.replaceState
        ) {

            window.history.replaceState(
                null,
                "",
                targetId
            );

        }

    });

});



/* =====================================================
   CLOSE MOBILE MENU WHEN ESCAPE IS PRESSED
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            navigation &&
            menuButton
        ) {

            navigation.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }
);



/* =====================================================
   CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
===================================================== */

document.addEventListener(
    "click",
    function (event) {

        if (
            !navigation ||
            !menuButton
        ) {
            return;
        }


        const clickedInsideNavigation =
            navigation.contains(event.target);


        const clickedMenuButton =
            menuButton.contains(event.target);


        if (
            !clickedInsideNavigation &&
            !clickedMenuButton
        ) {

            navigation.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }
);