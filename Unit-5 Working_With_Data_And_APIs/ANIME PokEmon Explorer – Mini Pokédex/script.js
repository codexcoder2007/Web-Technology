
// ========================================
// POKEMON EXPLORER - MINI POKEDEX
// ========================================


// API URL
const API_URL = "https://pokeapi.co/api/v2/pokemon";


// Number of Pokemon displayed per page
const LIMIT = 20;


// Application State
const state = {
    status: "idle",
    pokemon: [],
    currentPage: 1,
    hasNext: true,
    mode: "all"
};


// Selecting HTML Elements
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");

const showAllBtn = document.querySelector("#showAllBtn");

const message = document.querySelector("#message");
const pokemonContainer = document.querySelector("#pokemonContainer");

const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const pageNumber = document.querySelector("#pageNumber");


// ========================================
// 1. RENDER FUNCTION
// ========================================

function render() {

    // Clear previous cards
    pokemonContainer.replaceChildren();

    // Loading State
    if (state.status === "loading") {
        message.textContent = "Loading Pokémon...";
        return;
    }

    // Error State
    if (state.status === "error") {
        message.textContent = state.errorMessage;
        return;
    }

    // Empty State
    if (state.pokemon.length === 0) {
        message.textContent = "No Pokémon found.";
        return;
    }

    // Success State
    message.textContent = `Showing ${state.pokemon.length} Pokémon`;

    // Create cards dynamically
    state.pokemon.forEach((pokemon) => {

        const card = document.createElement("div");
        card.className = "pokemon-card";

        // Pokémon Image
        const image = document.createElement("img");

        image.src =
            pokemon.sprites.other["official-artwork"].front_default ||
            pokemon.sprites.front_default ||
            "";

        image.alt = pokemon.name;

        image.loading = "lazy";

        // Pokémon Name
        const name = document.createElement("h3");

        name.textContent = pokemon.name;

        // Pokémon ID
        const id = document.createElement("p");

        id.className = "pokemon-id";

        id.textContent =
            "#" + String(pokemon.id).padStart(3, "0");

        // Pokémon Types
        const types = document.createElement("div");

        pokemon.types.forEach((item) => {

            const type = document.createElement("span");

            type.className = "pokemon-type";

            type.textContent = item.type.name;

            types.appendChild(type);

        });

        // Pokémon Details
        const details = document.createElement("div");

        details.className = "pokemon-details";

        const height = document.createElement("p");

        height.textContent =
            "Height: " + (pokemon.height / 10) + " m";

        const weight = document.createElement("p");

        weight.textContent =
            "Weight: " + (pokemon.weight / 10) + " kg";

        details.append(height, weight);

        // Add all elements to card
        card.append(
            image,
            name,
            id,
            types,
            details
        );

        // Add card to container
        pokemonContainer.appendChild(card);

    });

    // Update Pagination
    updatePagination();

}


// ========================================
// 2. UPDATE PAGINATION
// ========================================

function updatePagination() {

    pageNumber.textContent = "Page " + state.currentPage;

    prevBtn.disabled =
        state.mode === "search" || state.currentPage === 1;

    nextBtn.disabled =
        state.mode === "search" || !state.hasNext;

}


// ========================================
// 3. LOAD ALL POKEMON (PAGINATED)
// ========================================

async function loadPokemon() {

    state.status = "loading";

    state.errorMessage = "";

    render();

    searchBtn.disabled = true;
    prevBtn.disabled = true;
    nextBtn.disabled = true;

    try {

        // Calculate API offset
        const offset = (state.currentPage - 1) * LIMIT;

        // Fetch Pokemon names and URLs
        const response = await fetch(
            `${API_URL}?limit=${LIMIT}&offset=${offset}`
        );

        // Check HTTP response
        if (!response.ok) {
            throw new Error("Unable to load Pokémon list.");
        }

        // Convert response into JSON
        const data = await response.json();

        // Fetch details of all Pokemon on this page
        const pokemonData = await Promise.all(

            data.results.map(async (item) => {

                const pokemonResponse = await fetch(item.url);

                if (!pokemonResponse.ok) {
                    throw new Error("Unable to load Pokémon details.");
                }

                return await pokemonResponse.json();

            })

        );

        // Update Application State
        state.pokemon = pokemonData;

        state.hasNext = data.next !== null;

        state.status = "success";

        state.mode = "all";

    }

    catch (error) {

        console.error("API Error:", error);

        state.status = "error";

        state.errorMessage =
            "Unable to load Pokémon. Please check your internet connection.";

    }

    finally {

        searchBtn.disabled = false;

        render();

    }

}


// ========================================
// 4. SEARCH POKEMON BY NAME OR ID
// ========================================

async function searchPokemon(event) {

    event.preventDefault();

    // Get search input
    const name = searchInput.value.trim().toLowerCase();

    // Check empty input
    if (name === "") {

        state.status = "error";

        state.errorMessage = "Please enter a Pokémon name or ID.";

        state.pokemon = [];

        state.mode = "search";

        render();

        updatePagination();

        return;

    }

    // Update state
    state.status = "loading";

    state.pokemon = [];

    state.mode = "search";

    render();

    searchBtn.disabled = true;

    try {

        // Fetch searched Pokemon
        const response = await fetch(
            `${API_URL}/${encodeURIComponent(name)}`
        );

        // Handle invalid Pokemon
        if (response.status === 404) {

            throw new Error("Pokemon not found. Please try another name.");

        }

        // Handle other HTTP errors
        if (!response.ok) {

            throw new Error("Something went wrong with the API.");

        }

        // Convert response into JSON
        const pokemonData = await response.json();

        // Update state
        state.pokemon = [pokemonData];

        state.status = "success";

    }

    catch (error) {

        console.error("Search Error:", error);

        state.status = "error";

        state.errorMessage = error.message.includes("not found")
            ? error.message
            : "Unable to search Pokémon. Please try again.";

    }

    finally {

        searchBtn.disabled = false;

        render();

    }

    updatePagination();

}


// ========================================
// 5. NEXT PAGE
// ========================================

function nextPage() {

    if (state.hasNext && state.mode === "all") {

        state.currentPage++;

        loadPokemon();

    }

}


// ========================================
// 6. PREVIOUS PAGE
// ========================================

function previousPage() {

    if (state.currentPage > 1 && state.mode === "all") {

        state.currentPage--;

        loadPokemon();

    }

}


// ========================================
// 7. EXPLORE ALL POKEMON BUTTON
// ========================================

function showAllPokemon() {

    searchInput.value = "";

    state.currentPage = 1;

    state.mode = "all";

    loadPokemon();

}


// ========================================
// 8. EVENT LISTENERS
// ========================================

searchForm.addEventListener("submit", searchPokemon);

showAllBtn.addEventListener("click", showAllPokemon);

nextBtn.addEventListener("click", nextPage);

prevBtn.addEventListener("click", previousPage);


// ========================================
// 9. INITIALIZE WEBSITE
// ========================================

// Load first page when website opens
loadPokemon();
