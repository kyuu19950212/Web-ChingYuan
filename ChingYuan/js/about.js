(() => {
    const history = [
        {
            heading: "刺青師｜約三年",
            organizations: ["自由接案", "學習刺青"],
            details: ["客戶接洽、需求確認及溝通協調。", "客製化圖像設計與創作。", "獨立安排工作流程及預約時程。", "執行專業服務並維護客戶關係。", "管理個人作品及相關社群內容。"]
        },
        {
            heading: "企劃設計｜約五年（三間公司）",
            organizations: ["鑫邑誠地產行銷", "發現公關整合行銷", "卜上實業有限公司"],
            details: ["房地產相關平面廣告與視覺設計。", "建案宣傳素材、文宣及行銷圖像製作。", "使用 Photoshop、Illustrator 執行設計工作。", "配合企劃需求及專案時程完成設計任務。", "與團隊溝通設計內容並進行修改與調整。"]
        },
        { heading: "大葉大學", organizations: ["視覺傳達設計系"] }
    ];

    const historyList = document.getElementById("career-history");
    if (historyList) {
        history.forEach((item, index) => {
            const entry = document.createElement("div");
            entry.className = "timeline-entry";

            const heading = document.createElement("div");
            heading.className = "word-2-2 career-heading";
            heading.textContent = item.heading;
            entry.append(heading);

            (item.organizations || []).forEach((name) => {
                const organization = document.createElement("div");
                organization.className = "word-2-2";
                organization.textContent = name;
                entry.append(organization);
            });

            if (item.details) {
                const details = document.createElement("div");
                details.className = "career-details";
                item.details.forEach((text) => {
                    const line = document.createElement("div");
                    line.textContent = text;
                    details.append(line);
                });
                entry.append(details);
            }
            historyList.append(entry);

            if (index < history.length - 1) {
                const line = document.createElement("div");
                line.className = "line-2-0";
                historyList.append(line);
            }
        });
    }
})();
