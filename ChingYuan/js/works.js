(() => {
    const projects = [
        { year: 2022, key: "a", title: "鴻廷青逸", caption: "桃園觀音\n鴻廷青逸", layout: "box-1-4", extraImages: 23 },
        { year: 2022, key: "b", title: "君邑威諾那", caption: "桃園平鎮\n君邑威諾那", layout: "box-1-1", extraImages: 16 },
        { year: 2022, key: "c", title: "星光", caption: "新竹竹北\n星光", layout: "box-1-4", extraImages: 10 },
        { year: 2022, key: "d", title: "睿澤盛硯", caption: "桃園觀音\n睿澤盛硯", layout: "box-1-4", extraImages: 18 },
        { year: 2022, key: "e", title: "驣竣提案", caption: "台北士林\n驣竣提案", layout: "box-1-3", extraImages: 6 },
        { year: 2022, key: "f", title: "元赫提案", caption: "桃園中路\n元赫提案", layout: "box-1-1", extraImages: 5 },
        { year: 2022, key: "g", title: "元啟提案", caption: "桃園青埔\n元啟提案", layout: "box-1-3", extraImages: 5 },
        { year: 2022, key: "h", title: "鴻廷提案", caption: "桃園觀音\n鴻廷提案", layout: "box-1-3", extraImages: 8 },
        { year: 2022, key: "i", title: "節慶賀圖", caption: "節慶賀圖", layout: "box-1-3", extraImages: 24 },
        { year: 2021, key: "a", title: "栢大京采", caption: "桃園\n栢大京采", layout: "box-1-3", extraImages: 16 },
        { year: 2021, key: "b", title: "德友公園one", caption: "桃園\n德友公園one", layout: "box-1-4", extraImages: 20 },
        { year: 2021, key: "c", title: "君邑慕朶微風", caption: "桃園\n君邑慕朶微風", layout: "box-1-4", extraImages: 9 },
        { year: 2021, key: "d", title: "美都薪豐", caption: "新竹新豐\n美都薪豐", layout: "box-1-2", extraImages: 16 },
        { year: 2021, key: "e", title: "日間青II", caption: "桃園龍潭\n日間青II", layout: "box-1-2", extraImages: 2 },
        { year: 2020, key: "a", title: "小牛仔休閒園區", caption: "小牛仔\n休閒園區", layout: "box-1-1", extraImages: 3 },
        { year: 2020, key: "b", title: "多聯科技聖誕晚會", caption: "多聯科技\n聖誕晚會", layout: "box-1-1", extraImages: 8 },
        { year: 2020, key: "c", title: "新屋瓜果節", caption: "新屋\n瓜果節", layout: "box-1-4", extraImages: 5 },
        { year: 2020, key: "d", title: "米家庒", caption: "大溪\n米家庒", layout: "box-1-2", extraImages: 22 },
        { year: 2020, key: "e", title: "節慶賀圖", caption: "節慶賀圖", layout: "box-1-3", extraImages: 8 }
    ];
    const years = [...new Set(projects.map((project) => project.year))].sort((a, b) => b - a);

    const projectList = document.getElementById("project-list");
    if (!projectList) return;

    let hasInlineItem = false;
    const appendInlineItem = (target, item) => {
        if (hasInlineItem) target.append(document.createTextNode(" "));
        target.append(item);
        hasInlineItem = true;
    };

    years.forEach((year) => {
        const sectionContent = document.createDocumentFragment();

        const yearHeading = document.createElement("div");
        yearHeading.className = "number-1-0";
        yearHeading.textContent = year;
        appendInlineItem(sectionContent, yearHeading);

        projects
            .filter((project) => project.year === year)
            .forEach((project) => {
                const projectId = "box" + project.year + project.key;
                const folderPath = "./images/01_work/" + project.year + "/" + project.key + project.title + "/";
                const card = document.createElement("div");
                card.className = project.layout + " project-card";
                card.id = projectId;

                const caption = document.createElement("div");
                caption.className = "word-1-0";
                project.caption.split("\n").forEach((line, index) => {
                    if (index > 0) caption.append(document.createElement("br"));
                    caption.append(document.createTextNode(line));
                });

                const coverLink = document.createElement("a");
                coverLink.href = folderPath + "0.webp";
                coverLink.dataset.lightbox = projectId;
                coverLink.dataset.title = project.title;

                const coverImage = document.createElement("img");
                coverImage.src = coverLink.href;
                coverImage.alt = project.title;
                coverLink.append(coverImage);
                card.append(caption, coverLink);

                for (let number = 1; number <= project.extraImages; number += 1) {
                    const galleryLink = document.createElement("a");
                    galleryLink.href = folderPath + number + ".webp";
                    galleryLink.dataset.lightbox = projectId;
                    galleryLink.dataset.title = project.title;
                    galleryLink.hidden = true;
                    card.append(galleryLink);
                }

                appendInlineItem(sectionContent, card);
            });

        projectList.append(sectionContent);
    });

    // 保留原版面使用的空白項目。
    for (let index = 0; index < 3; index += 1) {
        const spacer = document.createElement("div");
        spacer.className = "number-1-0";
        appendInlineItem(projectList, spacer);
    }

    const photo = document.getElementById("photo");
    if (photo) {
        if (window.matchMedia("(orientation: portrait)").matches) {
            window.requestAnimationFrame(() => {
                photo.scrollLeft = 0;
            });
        }

        photo.addEventListener("wheel", (event) => {
            event.preventDefault();
            photo.scrollLeft += event.deltaY;
        }, { passive: false });
    }
})();
