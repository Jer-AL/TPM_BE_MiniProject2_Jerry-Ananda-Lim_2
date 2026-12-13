export function validateEntry({ contributor, name, description, categoryId }) {
    if (!contributor || !name || !description || !Number.isInteger(categoryId) || categoryId < 1) {
        return "Please complete all fields and choose a category.";
    }
    return "";
}

export function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
        return "Date not available";
    }

    return new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    }).format(date);
}
