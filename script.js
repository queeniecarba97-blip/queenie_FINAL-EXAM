const searchToggle = document.getElementById("search-toggle");
const searchPanel = document.getElementById("search-panel");
const searchInput = document.getElementById("book-search");
const bookCards = Array.from(document.querySelectorAll(".book-card"));
const emptyState = document.getElementById("empty-state");
const bagCount = document.getElementById("bag-count");
const bagDialog = document.getElementById("bag-dialog");
const bagToggle = document.getElementById("bag-toggle");
const bagClose = document.getElementById("bag-close");
const bagItems = document.getElementById("bag-items");
const bagEmpty = document.getElementById("bag-empty");
const bagCheckout = document.getElementById("bag-checkout");
const bag = new Map();

searchToggle.addEventListener("click", () => {
    const isOpen = searchToggle.getAttribute("aria-expanded") === "true";
    searchToggle.setAttribute("aria-expanded", String(!isOpen));
    searchPanel.hidden = isOpen;

    if (!isOpen) {
        searchInput.focus();
    } else {
        searchInput.value = "";
        filterBooks("");
    }

    console.log("Hello, world!");
});

searchInput.addEventListener("input", (event) => {
    filterBooks(event.target.value);
});

function filterBooks(query) {
    const normalizedQuery = query.trim().toLowerCase();
    let visibleBooks = 0;

    bookCards.forEach((card) => {
        const matches = card.dataset.search.includes(normalizedQuery);
        card.hidden = !matches;
        visibleBooks += Number(matches);
    });

    emptyState.hidden = visibleBooks > 0;
}

document.querySelectorAll(".add-to-bag").forEach((button) => {
    button.addEventListener("click", () => {
        const title = button.dataset.title;
        bag.set(title, (bag.get(title) || 0) + 1);
        updateBag();
    });
});

bagToggle.addEventListener("click", () => {
    bagDialog.showModal();
});

bagClose.addEventListener("click", () => {
    bagDialog.close();
});

bagDialog.addEventListener("click", (event) => {
    if (event.target === bagDialog) {
        bagDialog.close();
    }
});

function updateBag() {
    const itemCount = Array.from(bag.values()).reduce((total, quantity) => total + quantity, 0);
    bagCount.textContent = String(itemCount);
    bagCount.hidden = itemCount === 0;
    bagToggle.setAttribute("aria-label", `Open shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
    bagItems.replaceChildren();

    bag.forEach((quantity, title) => {
        const item = document.createElement("li");
        const name = document.createElement("span");
        const count = document.createElement("span");
        name.textContent = title;
        count.textContent = `× ${quantity}`;
        item.append(name, count);
        bagItems.append(item);
    });

    bagEmpty.hidden = itemCount > 0;
    bagCheckout.hidden = itemCount === 0;
}
