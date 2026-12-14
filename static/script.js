const searchInput = document.getElementById("searchInput");
const faqCards = [...document.querySelectorAll(".faq-card")];
const categoryButtons = [...document.querySelectorAll(".category-button")];
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
let selectedCategory = "all";

function filterFAQs() {
    const searchText = searchInput.value.trim().toLowerCase();
    let visible = 0;

    faqCards.forEach(card => {
        const content = (card.innerText + " " + card.dataset.search).toLowerCase();
        const matchesSearch = content.includes(searchText);
        const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
        const show = matchesSearch && matchesCategory;

        card.hidden = !show;
        if (show) visible++;
    });

    resultCount.textContent = `${visible} ${visible === 1 ? "topic" : "topics"}`;
    emptyState.hidden = visible !== 0;
}

searchInput.addEventListener("input", filterFAQs);

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;
        categoryButtons.forEach(item => item.classList.toggle("selected", item === button));
        filterFAQs();
    });
});

document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
        const card = button.closest(".faq-card");
        const isOpen = card.classList.toggle("open");
        button.setAttribute("aria-expanded", isOpen);
        button.querySelector(".chevron").textContent = isOpen ? "−" : "＋";
    });
});

document.querySelectorAll(".quick-search").forEach(button => {
    button.addEventListener("click", () => {
        searchInput.value = button.dataset.search;
        selectedCategory = "all";
        categoryButtons.forEach(item => item.classList.toggle("selected", item.dataset.category === "all"));
        filterFAQs();
        document.getElementById("faqGrid").scrollIntoView({ behavior: "smooth", block: "center" });
    });
});

const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
    if (localStorage.getItem("campushelp-theme") === "dark") document.body.classList.add("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const dark = document.body.classList.contains("dark");
        localStorage.setItem("campushelp-theme", dark ? "dark" : "light");
        themeToggle.textContent = dark ? "☀" : "☾";
    });
}

const questionForm = document.getElementById("questionForm");
questionForm.addEventListener("submit", async event => {
    event.preventDefault();
    const questionInput = document.getElementById("questionInput");
    const askButton = document.getElementById("askButton");
    const replyBox = document.getElementById("replyBox");

    askButton.disabled = true;
    askButton.textContent = "Thinking...";
    replyBox.hidden = false;
    replyBox.textContent = "Looking for an answer...";

    try {
        const response = await fetch("/ask", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question: questionInput.value })
        });
        const data = await response.json();
        replyBox.textContent = data.answer || "Sorry, no answer was found.";
    } catch (error) {
        replyBox.textContent = "Could not connect to the server. Check that Flask is running and try again.";
    } finally {
        askButton.disabled = false;
        askButton.innerHTML = 'Ask <span>→</span>';
    }
});

filterFAQs();
