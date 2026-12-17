
document.addEventListener('DOMContentLoaded', loadAnimal);

async function loadAnimal() {
    // Get the animal ID from the URL
    const params = new URLSearchParams(window.location.search);
    const animalId = params.get('id');

    if (!animalId) {
        console.error('No animal ID was provided.');
        return;
    }

    try {
        // Request the selected animal from the backend
        const result = await getAnimal(animalId);
        const animal = result.animal;

        // Display the selected animal's information
        const name = document.getElementById('animal-name');
        const subtitle = document.getElementById('animal-subtitle');
        const description = document.getElementById('animal-description');
        const species = document.getElementById('animal-species');
        const age = document.getElementById('animal-age');
        const medical = document.getElementById('animal-medical');
        const status = document.getElementById('animal-status-badge');

        if (name) name.textContent = animal.name;
        if (subtitle) subtitle.textContent =
            `${animal.breed || animal.species} · ${animal.age}`;
        if (description) description.textContent = animal.description;
        if (species) species.textContent = animal.species;
        if (age) age.textContent = animal.age;
        if (medical) medical.textContent = animal.medicalNeeds || 'None';
        if (status) status.textContent = animal.status;

        // Display the correct animal photo
        const image = document.getElementById('animal-image');

if (image && animal.image) {
    image.src = 'images/' + animal.image
        .split('/')
        .map(part => encodeURIComponent(part))
        .join('/');

    image.alt = animal.name;

    image.onerror = function() {
        console.error('Image not found:', image.src);
    };
}

        // Hide application form if animal is adopted
        if (animal.status === 'Adopted') {
            const form = document.getElementById('application-form');
            const notice = document.getElementById('adopted-notice');

            if (form) form.hidden = true;
            if (notice) notice.hidden = false;
        }

    } catch (error) {
        console.error('Unable to load animal:', error);
    }
}
