
const appState = {
    animals: [],
    applications: [],
    activeFilters: {
        search: '',
        species: 'All',
        status: 'All',
        medicalNeeds: 'All'
    },
    currentUser: null
};

// Save animals in application state
function setAnimals(animals) {
    appState.animals = animals;
}

// Save applications in application state
function setApplications(applications) {
    appState.applications = applications;
}

// Update search and filter values
function setFilter(name, value) {
    appState.activeFilters[name] = value;
}

// Save coordinator information
function setCurrentUser(user) {
    appState.currentUser = user;
}
