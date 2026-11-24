(() => {
    const columns = [
        {
            animation: "animate__slideInUp animate__slow animate__delay-1s",
            items: [
                { year: 2023, name: "JK", images: [{ file: "2023/JK.webp", title: "JK" }] },
                { year: 2023, name: "弓箭", images: [{ file: "2023/弓箭.webp", title: "弓箭" }] },
                { year: 2023, name: "泡泡", images: [{ file: "2023/泡泡.webp", title: "泡泡" }] },
                { year: 2023, name: "盞", images: [{ file: "2023/盞.webp", title: "盞" }] },
                { year: 2023, name: "眼", images: [{ file: "2023/眼.webp", title: "眼" }] },
                { year: 2023, name: "紅線", images: [{ file: "2023/紅線.webp", title: "紅線" }] },
                { year: 2022, name: "2022虎", images: [{ file: "2022/1.webp", title: "2022虎I" }, { file: "2022/2.webp", title: "2022虎II" }] },
                { year: 2022, name: "約瑟芬", images: [{ file: "2022/3.webp", title: "約瑟芬I" }, { file: "2022/4.webp", title: "約瑟芬II" }] },
                { year: 2021, name: "庫洛", images: [{ file: "2021/1.webp", title: "庫洛" }] },
                { year: 2021, name: "狗年春聯", images: [{ file: "2021/2.webp", title: "狗年春聯" }] }
            ]
        },
        {
            animation: "animate__slideInDown animate__slow animate__delay-2s",
            items: [
                { year: 2020, name: "月光仙子", images: [{ file: "2020/1.webp", title: "月光仙子" }] },
                { year: 2019, name: "畢業製作", images: [{ file: "2019/1.webp", title: "畢業製作I" }, { file: "2019/2.webp", title: "畢業製作II" }, { file: "2019/3.webp", title: "畢業製作III" }] },
                { year: 2019, name: "插畫I", images: [{ file: "2019/4.webp", title: "插畫I" }] },
                { year: 2019, name: "插畫II", images: [{ file: "2019/5.webp", title: "插畫II" }] },
                { year: 2019, name: "插畫III", images: [{ file: "2019/6.webp", title: "插畫III" }] },
                { year: 2019, name: "LOGO設計I", images: [{ file: "2019/7.webp", title: "LOGO設計I" }] },
                { year: 2019, name: "LOGO設計II", images: [{ file: "2019/8.webp", title: "LOGO設計II" }] }
            ]
        },
        {
            animation: "animate__slideInUp animate__slow animate__delay-3s",
            items: [
                { year: 2018, name: "卡夫卡變形記", images: [{ file: "2018/1.webp", title: "卡夫卡變形記I" }, { file: "2018/2.webp", title: "卡夫卡變形記II" }, { file: "2018/3.webp", title: "卡夫卡變形記III" }] },
                { year: 2018, name: "不存在的城市", images: [{ file: "2018/4.webp", title: "不存在的城市" }] },
                { year: 2018, name: "狼", images: [{ file: "2018/5.webp", title: "狼" }] },
                { year: 2018, name: "活動看板", images: [{ file: "2018/6.webp", title: "活動看板I" }, { file: "2018/7.webp", title: "活動看板II" }] },
                { year: 2017, name: "蜘蛛之絲", images: [{ file: "2017/1.webp", title: "蜘蛛之絲" }] },
                { year: 2017, name: "群", images: [{ file: "2017/2.webp", title: "群" }] },
                { year: 2017, name: "魚", images: [{ file: "2017/3.webp", title: "魚" }] },
                { year: 2017, name: "解構結構", images: [{ file: "2017/4.webp", title: "解構結構" }] }
            ]
        }
    ];

    const gallery = document.getElementById("photo");
    if (!gallery) return;

    columns.forEach((column, columnIndex) => {
        if (columnIndex > 0) gallery.append(document.createTextNode(" "));
        const columnElement = document.createElement("div");
        columnElement.className = "animate__animated " + column.animation + " item-3-1";

        column.items.forEach((item) => {
            const card = document.createElement("div");
            card.className = "box-3-0";

            const artwork = document.createElement("div");
            artwork.className = "box-3-1";

            const name = document.createElement("div");
            name.className = "word-3-0";
            name.textContent = item.name;
            artwork.append(name);

            item.images.forEach((image, index) => {
                const link = document.createElement("a");
                link.href = "./images/03_illustration/" + image.file;
                link.dataset.lightbox = "photo";
                link.dataset.title = image.title;

                if (index > 0) {
                    link.style.display = "none";
                } else {
                    const artworkImage = document.createElement("img");
                    artworkImage.src = link.href;
                    artworkImage.alt = item.name;
                    link.append(artworkImage);
                }

                artwork.append(link);
            });

            const year = document.createElement("div");
            year.className = "number-3-0";
            year.textContent = item.year;

            card.append(artwork, year);
            columnElement.append(card);
        });

        gallery.append(columnElement);
    });


})();