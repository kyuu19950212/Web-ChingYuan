(() => {
    const fields = [
        { label: "name", name: "name", type: "text", placeholder: "名稱", id: "name", className: "text-4-0" },
        { label: "phone", name: "phone", type: "text", placeholder: "電話", id: "phone", className: "text-4-0" },
        { label: "email", name: "email", type: "email", placeholder: "信箱", id: "email", className: "text-4-0" },
        { label: "message", name: "message", type: "textarea", placeholder: "訊息", id: "message", className: "text-4-1" }
    ];

    const form = document.getElementById("form");
    const fieldContainer = form && form.querySelector(".box-4-2");
    const submitButton = document.getElementById("button");

    if (fieldContainer) {
        fields.forEach((field) => {
            const box = document.createElement("div");
            box.className = "box-4-1";

            const label = document.createElement("label");
            label.htmlFor = field.id;
            label.className = "word-4-1";
            label.textContent = field.label;
            box.append(label, document.createElement("br"));

            const control = document.createElement(field.type === "textarea" ? "textarea" : "input");
            if (field.type !== "textarea") control.type = field.type;
            control.name = field.name;
            control.id = field.id;
            control.placeholder = field.placeholder;
            control.className = field.className;
            control.required = true;
            box.append(control);
            form.insertBefore(box, fieldContainer);
        });
    }

    if (!form || !submitButton || !window.emailjs) return;

    emailjs.init("jM5DyT-pN9FFu3bpW");

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        submitButton.value = "sending...";

        try {
            await emailjs.sendForm("Ching Yuan", "Ching Yuan", form);
            submitButton.value = "send email";
            alert("Successfully Sent");
            form.reset();
        } catch (error) {
            submitButton.value = "send email";
            alert(JSON.stringify(error));
        }
    });
})();