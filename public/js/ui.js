
// Escape text before inserting it into HTML
function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[character]);
}

// Display animal cards
function renderAnimalCards(animals) {
    const grid = document.getElementById('animal-grid');
    const count = document.getElementById('results-count');
    const emptyState = document.getElementById('empty-state');

    if (!grid) return;

    count.textContent = `${animals.length} animal(s) found`;

    emptyState.hidden = animals.length !== 0;

    grid.innerHTML = animals.map(animal => {
        const image = animal.image
            ? `<img src="images/${encodeURIComponent(animal.image)}"
                    alt="${escapeHTML(animal.name)}"
                    class="animal-card-image">`
            : '';

        return `
            <article class="animal-card">
                ${image}
                <div class="animal-card-body">
                    <h3>${escapeHTML(animal.name)}</h3>
                    <p>${escapeHTML(animal.breed || animal.species)}</p>
                    <p>${escapeHTML(animal.age)}</p>
                    <span class="badge">
                        ${escapeHTML(animal.status)}
                    </span>
                    <p>${escapeHTML(animal.description)}</p>
                    <a href="animal.html?id=${encodeURIComponent(animal.id)}"
                       class="btn btn-primary">
                        View Details
                    </a>
                </div>
            </article>
        `;
    }).join('');
}
