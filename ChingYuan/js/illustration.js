(() => {
    const columns = [
        {
            animation: "animate__slideInUp animate__slow animate__delay-1s",
            images: [
                { file: "刺青/LINE_ALBUM_作品集_261123_10.jpg", title: "刺青 10" },
                { file: "刺青/LINE_ALBUM_作品集_261123_11.jpg", title: "刺青 11" },
                { file: "刺青/LINE_ALBUM_作品集_261123_13.jpg", title: "刺青 13" },
                { file: "刺青/LINE_ALBUM_作品集_261123_14.jpg", title: "刺青 14" },
                { file: "刺青/LINE_ALBUM_作品集_261123_15.jpg", title: "刺青 15" },
                { file: "刺青/LINE_ALBUM_作品集_261123_16.jpg", title: "刺青 16" },
                { file: "刺青/LINE_ALBUM_作品集_261123_17.jpg", title: "刺青 17" },
                { file: "刺青/LINE_ALBUM_作品集_261123_18.jpg", title: "刺青 18" },
                { file: "刺青/LINE_ALBUM_作品集_261123_19.jpg", title: "刺青 19" },
                { file: "刺青/LINE_ALBUM_作品集_261123_20.jpg", title: "刺青 20" }
            ]
        },
        {
            animation: "animate__slideInDown animate__slow animate__delay-2s",
            images: [
                { file: "素描/LINE_ALBUM_作品集_261123_1.jpg", title: "素描 01" },
                { file: "素描/LINE_ALBUM_作品集_261123_2.jpg", title: "素描 02" },
                { file: "素描/2.webp", title: "繪畫 02" },
                { file: "素描/LINE_ALBUM_作品集_261123_3.jpg", title: "素描 03" },
                { file: "素描/3.webp", title: "繪畫 03" },
                { file: "素描/LINE_ALBUM_作品集_261123_4.jpg", title: "素描 04" },
                { file: "素描/4.webp", title: "繪畫 04" },
                { file: "素描/LINE_ALBUM_作品集_261123_5.jpg", title: "素描 05" },
                { file: "素描/LINE_ALBUM_作品集_261123_6.jpg", title: "素描 06" },
                { file: "素描/LINE_ALBUM_作品集_261123_7.jpg", title: "素描 07" }
            ]
        },
        {
            animation: "animate__slideInUp animate__slow animate__delay-3s",
            images: [
                { file: "賀卡/LINE_ALBUM_作品集_261123_8.jpg", title: "賀卡 08" },
                { file: "賀卡/LINE_ALBUM_作品集_261123_9.jpg", title: "賀卡 09" },
                { file: "賀卡/LINE_ALBUM_作品集_261123_12.jpg", title: "賀卡 12" }
            ]
        }
    ];

    const gallery = document.getElementById("photo");
    if (!gallery) return;

    columns.forEach((column, columnIndex) => {
        if (columnIndex > 0) gallery.append(document.createTextNode(" "));

        const lightboxGroup = "illustration-" + columnIndex;
        const columnElement = document.createElement("div");
        columnElement.className = "animate__animated " + column.animation + " item-3-1";

        column.images.forEach((image) => {
            const card = document.createElement("div");
            card.className = "box-3-0";

            const artwork = document.createElement("div");
            artwork.className = "box-3-1";

            const link = document.createElement("a");
            link.href = "./images/03_illustration/" + image.file;
            link.dataset.lightbox = lightboxGroup;
            link.dataset.title = image.title;

            const artworkImage = document.createElement("img");
            artworkImage.src = link.href;
            artworkImage.alt = image.title;
            link.append(artworkImage);
            artwork.append(link);
            card.append(artwork);
            columnElement.append(card);
        });

        gallery.append(columnElement);
    });
})();
