(() => {
    const history = [
        { year: "2022", organization: "鑫邑誠地產行銷", role: "企劃設計" },
        { year: "2021", organization: "發現公關整合行銷", role: "企劃設計" },
        { year: "2020", organization: "卜上實業", role: "美編" },
        { year: "2019", organization: "大葉大學", role: "視覺傳達設計系" },
        { year: "2015", organization: "桃園育達高中", role: "廣告技術科" }
    ];

    const historyList = document.getElementById("career-history");
    if (historyList) {
        history.forEach((item, index) => {
            const year = document.createElement("div");
            year.className = "number-2-0";
            year.textContent = item.year;

            const organization = document.createElement("div");
            organization.className = "word-2-2";
            organization.textContent = item.organization;

            const role = document.createElement("div");
            role.className = "word-2-2";
            role.textContent = item.role;

            historyList.append(year, organization, role);

            if (index < history.length - 1) {
                const line = document.createElement("div");
                line.className = "line-2-0";
                historyList.append(line);
            }
        });
    }

    const photo = document.querySelector(".box-2-0");
    const cover = photo && photo.querySelector("a[data-lightbox]");
    if (cover) {
        const extraImage = document.createElement("a");
        extraImage.href = cover.getAttribute("href").replace(/0\.webp$/, "1.webp");
        extraImage.dataset.lightbox = cover.dataset.lightbox;
        extraImage.dataset.title = cover.dataset.title || "";
        extraImage.hidden = true;
        photo.append(extraImage);
    }
})();