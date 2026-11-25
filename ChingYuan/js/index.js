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
            box.className = "box-0-1 home-nav-item";
            box.style.setProperty("--portrait-nav-delay", `${4 + index * 0.15}s`);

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
        const clampPosition = (value) => Math.min(100, Math.max(0, value));

        home.addEventListener("mousemove", (event) => {
            const bounds = home.getBoundingClientRect();
            const x = event.clientX - bounds.left - bounds.width / 2;
            const y = event.clientY - bounds.top - bounds.height / 2;

            const moveX = clampPosition(50 + x / 32);
            const moveY = clampPosition(50 + y / 32);
            home.style.backgroundPosition = `${moveX}% ${moveY}%`;
        });

        home.addEventListener("mouseleave", () => {
            home.style.backgroundPosition = "50% 50%";
        });
    }
})();
