(() => {
    const menu = document.getElementById("home-navigation");
    const menuItems = [
        { number: "01", name: "works", file: "works.html" },
        { number: "02", name: "about", file: "about.html" },
        { number: "03", name: "illustration", file: "illustration.html" },
        { number: "04", name: "connection", file: "connection.html" }
    ];

    if (menu) {
        menuItems.forEach((item, index) => {
            if (index > 0) menu.append(document.createTextNode(" "));
            const box = document.createElement("div");
            box.className = "box-0-1";

            const link = document.createElement("a");
            link.href = "./" + item.file;

            const numberAnimation = document.createElement("div");
            numberAnimation.className = "animate__animated animate__fadeInDown animate__slow animate__delay-4s";

            const number = document.createElement("div");
            number.className = "number-0-0";
            number.textContent = item.number;
            numberAnimation.append(number);

            const nameAnimation = document.createElement("div");
            nameAnimation.className = "animate__animated animate__fadeInLeft animate__slow animate__delay-4s";

            const name = document.createElement("div");
            name.className = "word-0-0";
            name.textContent = item.name;
            nameAnimation.append(name);

            link.append(numberAnimation, nameAnimation);
            box.append(link);
            menu.append(box);
        });
    }

    window.addEventListener("load", () => {
        const loading = document.querySelector(".loading-item");
        if (!loading) return;

        window.setTimeout(() => {
            loading.style.transition = "opacity 1s";
            loading.style.opacity = "0";
            window.setTimeout(() => loading.remove(), 1000);
        }, 1000);
    });

    const home = document.querySelector(".home");
    if (home) {
        const boxCenter = {
            x: home.offsetWidth / 2,
            y: home.offsetHeight / 2
        };

        home.addEventListener("mousemove", (event) => {
            let x = event.screenX === undefined ? event.layerX : event.screenX;
            let y = event.screenY === undefined ? event.layerY : event.screenY;
            x -= boxCenter.x;
            y -= boxCenter.y;

            const moveX = 50 + (x / 32);
            const moveY = 50 + (y / 32);
            home.style.backgroundSize = "cover";
            home.style.backgroundPosition = moveX + "% " + moveY + "%";
        });

        home.addEventListener("mouseleave", () => {
            home.style.backgroundSize = "cover";
            home.style.backgroundPosition = "50% 50%";
        });
    }
})();