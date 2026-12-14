
document.addEventListener("DOMContentLoaded", () => {

    // CAPABILITIES TABS
    const tabs = document.querySelectorAll("#capabilities .cap-tab");
    const panels = document.querySelectorAll("#capabilities .cap-panel");

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {

            const targetId = tab.getAttribute("data-tab");

            tabs.forEach((t) => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });

            panels.forEach((panel) => {
                const isMatch = panel.id === targetId;
                panel.classList.toggle("active", isMatch);
                panel.hidden = !isMatch;
            });

            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");
        });
    });


    // CONTACT SECTION
    const copyButtons = document.querySelectorAll("#connect .con-copy-btn");
    const form = document.getElementById("connectForm");
    const feedback = document.getElementById("formFeedback");

    const topicSelect = document.getElementById("topicSelect");
    const otherTopic = document.getElementById("otherTopic");


    // SHOW OTHER TOPIC INPUT
    if (topicSelect && otherTopic) {
        topicSelect.addEventListener("change", () => {

            if (topicSelect.value === "other") {
                otherTopic.style.display = "block";
            } else {
                otherTopic.style.display = "none";
                otherTopic.value = "";
            }

        });
    }


    // COPY BUTTONS
    copyButtons.forEach((btn) => {
        btn.addEventListener("click", async () => {

            const value = btn.getAttribute("data-copy");
            const originalLabel = btn.textContent;

            try {
                await navigator.clipboard.writeText(value);
                btn.textContent = "Copied";
            } catch {
                btn.textContent = "Ready";
            }

            setTimeout(() => {
                btn.textContent = originalLabel;
            }, 1800);
        });
    });


    // CONTACT FORM SUBMISSION
    if (form && feedback) {
        form.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = document.getElementById("senderName").value.trim();
            const email = document.getElementById("senderEmail").value.trim();
            const message = document.getElementById("messageText").value.trim();

            let topic = topicSelect.value;

            if (topic === "other") {
                topic = otherTopic.value.trim();
            }

            if (!name || !email || !message || !topic) {
                alert("Please fill in all required fields.");
                return;
            }

            const recipient = "lihinipamodi0915@gmail.com";

            const subject = encodeURIComponent(topic);

            const body = encodeURIComponent(
                `Hello Lihini,

Name: ${name}
Email: ${email}
Topic: ${topic}

Message:
${message}`
            );

            window.location.href =
                `mailto:${recipient}?subject=${subject}&body=${body}`;

            alert("Your email application will open. Please click Send to deliver your message.");

            // RESET FORM
            form.reset();
            otherTopic.style.display = "none";

            feedback.textContent = "Your form has been reset.";

        });
    }

});
