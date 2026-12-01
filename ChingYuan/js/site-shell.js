(() => {
    const pages = {
        works: {
            root: ".works",
            number: "01",
            name: "works",
            file: "works.html",
            goldClass: "item-gold-1",
            goldImage: "./images/01_work/gold_01.webp",
            goldAnimation: "animate__fadeInLeft",
            links: [
                { file: "index.html", icon: "fa-brands fa-fort-awesome-alt", animation: "animate__fadeInTopRight" },
                { file: "about.html", icon: "fa-solid fa-circle-chevron-down", animation: "animate__fadeInBottomRight" }
            ]
        },
        about: {
            root: ".about",
            number: "02",
            name: "about",
            file: "about.html",
            goldClass: "item-gold-2",
            goldImage: "./images/02_about/gold_02.webp",
            goldAnimation: "animate__fadeInRight",
            links: [
                { file: "works.html", icon: "fa-solid fa-circle-chevron-up", animation: "animate__fadeInTopRight" },
                { file: "index.html", icon: "fa-brands fa-fort-awesome-alt", animation: "animate__fadeInRight" },
                { file: "illustration.html", icon: "fa-solid fa-circle-chevron-down", animation: "animate__fadeInBottomRight" }
            ]
        },
        illustration: {
            root: ".illustration",
            number: "03",
            name: "illustration",
            file: "illustration.html",
            goldClass: "item-gold-3",
            goldImage: "./images/03_illustration/gold_03.webp",
            goldAnimation: "animate__fadeInRight",
            links: [
                { file: "about.html", icon: "fa-solid fa-circle-chevron-up", animation: "animate__fadeInTopRight" },
                { file: "index.html", icon: "fa-brands fa-fort-awesome-alt", animation: "animate__fadeInRight" },
                { file: "connection.html", icon: "fa-solid fa-circle-chevron-down", animation: "animate__fadeInBottomRight" }
            ]
        },
        connection: {
            root: ".connection",
            number: "04",
            name: "connection",
            file: "connection.html",
            goldClass: "item-gold-4",
            goldImage: "./images/04_connection/gold_04.webp",
            goldAnimation: "animate__fadeInRight",
            links: [
                { file: "illustration.html", icon: "fa-solid fa-circle-chevron-up", animation: "animate__fadeInTopRight" },
                { file: "index.html", icon: "fa-brands fa-fort-awesome-alt", animation: "animate__fadeInBottomRight" }
            ]
        }
    };

    const page = Object.values(pages).find((item) => document.querySelector(item.root));
    if (!page) return;

    const root = document.querySelector(page.root);

    const pageHeader = document.createElement("div");
    pageHeader.className = "page-header";

    const heading = document.createElement("div");
    heading.className = "item-0-4";

    const headingLink = document.createElement("a");
    headingLink.href = "./" + page.file;

    const number = document.createElement("div");
    number.className = "animate__animated animate__slideInDown animate__slow number-0-1";
    number.textContent = page.number;

    const name = document.createElement("div");
    name.className = "animate__animated animate__slideInLeft animate__slow word-0-1";
    name.textContent = page.name;

    headingLink.append(number, name);
    heading.append(headingLink);

    const navigation = document.createElement("div");
    navigation.className = "item-0-5";

    page.links.forEach((item) => {
        const slot = document.createElement("div");
        slot.className = "box-0-2";

        const animated = document.createElement("div");
        animated.className = "animate__animated " + item.animation + " animate__slow";

        const link = document.createElement("a");
        link.className = "box-0-3";
        link.href = "./" + item.file;

        const icon = document.createElement("i");
        icon.className = item.icon;

        link.append(icon);
        animated.append(link);
        slot.append(animated);
        navigation.append(slot);
    });

    const gold = document.createElement("div");
    gold.className = page.goldClass;

    const goldAnimation = document.createElement("div");
    goldAnimation.className = "animate__animated " + page.goldAnimation + " animate__slow";

    const goldImage = document.createElement("img");
    goldImage.src = page.goldImage;
    goldImage.alt = "";

    goldAnimation.append(goldImage);
    gold.append(goldAnimation);
    pageHeader.append(heading, gold);
    document.body.prepend(pageHeader);
    root.append(navigation);

    let lightboxTouchStart = null;

    document.addEventListener("touchstart", (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (!target?.closest("#lightbox .lb-outerContainer") || event.touches.length !== 1) {
            lightboxTouchStart = null;
            return;
        }

        const touch = event.touches[0];
        lightboxTouchStart = { x: touch.clientX, y: touch.clientY };
    }, { passive: true });

    document.addEventListener("touchend", (event) => {
        const start = lightboxTouchStart;
        lightboxTouchStart = null;
        if (!start || event.changedTouches.length !== 1) return;

        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - start.x;
        const deltaY = touch.clientY - start.y;

        if (Math.abs(deltaX) < Math.max(42, window.innerWidth * 0.12)
            || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;

        const lightboxLayer = document.querySelector("#lightbox");
        if (!lightboxLayer || getComputedStyle(lightboxLayer).display === "none") return;

        event.preventDefault();
        const direction = deltaX < 0 ? "next" : "prev";
        const control = lightboxLayer.querySelector(".lb-nav .lb-" + direction);
        if (!control || getComputedStyle(control).display === "none") return;

        control.click();
    }, { passive: false });

    document.addEventListener("touchcancel", () => {
        lightboxTouchStart = null;
    }, { passive: true });
})();
