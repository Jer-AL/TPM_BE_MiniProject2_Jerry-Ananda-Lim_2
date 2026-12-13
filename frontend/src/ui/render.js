function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

function createEntryCard(entry, index, formatDate) {
    const article = makeElement("article", "model-card", "");
    const indexLabel = makeElement("span", "model-index", String(index + 1).padStart(2, "0"));
    indexLabel.setAttribute("aria-hidden", "true");

    const body = makeElement("div", "model-card-body", "");
    const title = makeElement("h3", "model-name", entry.name);
    const category = makeElement("span", "model-category", entry.category.name);
    const description = makeElement("p", "model-description", entry.description);
    const meta = makeElement("div", "model-meta", "");
    const contributor = makeElement("span", "model-contributor", `Submitted by ${entry.contributor}`);
    const date = makeElement("time", "model-date", formatDate(entry.createdAt));
    date.dateTime = entry.createdAt;

    meta.append(contributor, date);
    body.append(title, category, description, meta);
    article.append(indexLabel, body);
    return article;
}

export function renderEntries(entries, listElement, formatDate) {
    listElement.replaceChildren();
    for (let index = 0; index < entries.length; index += 1) {
        listElement.append(createEntryCard(entries[index], index, formatDate));
    }
}

export function renderCategories(categories, selectElement) {
    selectElement.replaceChildren(new Option("Select a category", ""));
    for (const category of categories) {
        selectElement.add(new Option(category.name, String(category.id)));
    }
}
