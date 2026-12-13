import { createEntry, getCategories, getModels } from "./data/api.js";
import { validateEntry, formatDate } from "./utils/helpers.js";
import { renderCategories, renderEntries } from "./ui/render.js";

const form = document.querySelector("#registration-form");
const contributorInput = document.querySelector("#contributor-name");
const modelInput = document.querySelector("#model-name");
const categoryInput = document.querySelector("#model-category");
const descriptionInput = document.querySelector("#model-description");
const descriptionCount = document.querySelector("#description-count");
const searchInput = document.querySelector("#model-search");
const modelList = document.querySelector("#model-list");
const emptyState = document.querySelector("#empty-state");
const emptyTitle = emptyState.querySelector("h3");
const emptyDescription = emptyState.querySelector("p");
const totalCount = document.querySelector("#registered-count");
const catalogCount = document.querySelector("#catalog-count");
const formMessage = document.querySelector("#form-message");
const apiWarning = document.querySelector("#api-warning");
const apiStatus = document.querySelector("#api-status");
const submitButton = form.querySelector('button[type="submit"]');

let entries = [];

const setFormMessage = (message, isError = false) => {
    formMessage.textContent = message;
    formMessage.classList.toggle("is-error", isError);
};

const setApiStatus = (message, isOnline) => {
    apiStatus.textContent = message;
    apiStatus.classList.toggle("is-offline", !isOnline);
};

const refresh = async () => {
    try {
        entries = await getModels();
        apiWarning.hidden = true;
        setApiStatus("API ONLINE", true);
        renderCatalog();
    } catch (error) {
        apiWarning.textContent = error.message;
        apiWarning.hidden = false;
        setApiStatus("API OFFLINE", false);
    }
};

const renderCatalog = () => {
    const term = searchInput.value.trim().toLocaleLowerCase();
    const visible = entries
        .filter((entry) =>
            [entry.name, entry.contributor, entry.description, entry.category.name].some((value) =>
                value.toLocaleLowerCase().includes(term),
            ),
        )
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    totalCount.textContent = entries.length.toLocaleString();
    catalogCount.textContent = `${visible.length} of ${entries.length} ${
        entries.length === 1 ? "entry" : "entries"
    }`;
    renderEntries(visible, modelList, formatDate);
    emptyState.hidden = visible.length !== 0;

    const noMatches = term.length > 0 && entries.length > 0;
    emptyTitle.textContent = noMatches ? "No matching models" : "No models registered yet";
    emptyDescription.textContent = noMatches
        ? "Try another model, contributor, category, or search term."
        : "Be the first to add a model to this catalog.";
};

const loadCategories = async () => {
    try {
        const categories = await getCategories();
        renderCategories(categories, categoryInput);
        submitButton.disabled = categories.length === 0;
        setApiStatus("API ONLINE", true);
    } catch (error) {
        categoryInput.replaceChildren(new Option("Categories unavailable", ""));
        submitButton.disabled = true;
        apiWarning.textContent = `Could not load categories: ${error.message}`;
        apiWarning.hidden = false;
        setApiStatus("API OFFLINE", false);
    }
};

descriptionInput.addEventListener("input", () => {
    descriptionCount.textContent = `${descriptionInput.value.length} / 500`;
});

searchInput.addEventListener("input", renderCatalog);

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setFormMessage("");

    const data = {
        contributor: contributorInput.value.trim(),
        name: modelInput.value.trim(),
        description: descriptionInput.value.trim(),
        categoryId: Number(categoryInput.value),
    };
    const validationMessage = validateEntry(data);
    if (validationMessage) {
        setFormMessage(validationMessage, true);
        return;
    }

    submitButton.disabled = true;
    setFormMessage("Saving...");

    try {
        await createEntry(data);
        form.reset();
        searchInput.value = "";
        descriptionCount.textContent = "0 / 500";
        setFormMessage("Your model has been added to the shared catalog.");
        await refresh();
    } catch (error) {
        setFormMessage(error.message, true);
    } finally {
        submitButton.disabled = false;
    }
});

const initialize = async () => {
    await Promise.all([loadCategories(), refresh()]);
};

renderCatalog();
initialize();
