# Pokémon Explorer – Mini Pokédex
## Project Explanation

## 1. Introduction

Pokémon Explorer – Mini Pokédex is a beginner-intermediate web development project developed using HTML, CSS and JavaScript.

The website uses the PokeAPI to retrieve Pokémon information dynamically. Users can search Pokémon by name or ID and view their images, types, height and weight.

It also provides pagination, loading messages and error handling.

**Main Objectives:**
- Understand API integration.
- Learn JSON data processing.
- Understand Fetch API and Promises.
- Implement async/await.
- Handle errors using try, catch and finally.
- Learn DOM manipulation and dynamic rendering.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Website functionality |
| Fetch API | Retrieving external data |
| JSON | Data exchange format |
| PokeAPI | Pokémon information |
| GitHub | Project hosting |

## 3. Project Structure

```text
pokemon-explorer/
│
├── index.html
├── style.css
├── script.js
├── .gitignore
└── README.md
```

- **index.html:** Creates the website structure, search form and Pokémon display section.
- **style.css:** Controls colors, layout, buttons and responsive design.
- **script.js:** Handles API requests, searching, pagination and dynamic rendering.
- **.gitignore:** Specifies files that Git should ignore.
- **README.md:** Contains project information and instructions.

---

# 4. HTML Code Explanation

HTML creates the basic structure of the website.

### Important Elements

**1. Document Declaration**

```html
<!DOCTYPE html>
<html lang="en">
```

Declares HTML5 and specifies the document language.

**2. Head Section**

Contains the page title, character encoding, viewport settings and CSS connection.

```html
<link rel="stylesheet" href="style.css">
```

Connects the external CSS file.

**3. Header Section**

```html
<header class="header">
    <h1>Pokémon Explorer</h1>
    <p>Explore the world of Pokémon!</p>
</header>
```

Displays the website title and introduction.

**4. Search Form**

Contains an input field and search button. Users can enter a Pokémon name or ID.

**5. Pokémon Container**

```html
<section id="pokemonContainer"
         class="pokemon-container">
</section>
```

Provides an empty section where JavaScript dynamically displays Pokémon cards.

**6. Pagination**

Provides Previous and Next buttons to browse Pokémon in groups of 20.

**7. JavaScript Connection**

```html
<script src="script.js"></script>
```

Connects the JavaScript file to the HTML document.

---

# 5. CSS Code Explanation

CSS controls the visual appearance of the website.

### Important Concepts

- **Universal Selector (`*`):** Removes default margins and padding.
- **Body Styling:** Defines the font, background and text color.
- **Flexbox:** Aligns search elements and buttons.
- **CSS Grid:** Displays Pokémon cards in multiple columns.
- **Hover Effects:** Adds visual effects when users move the mouse over cards and buttons.
- **Media Queries:** Adjust the layout for mobile, tablet and desktop screens.

Example:

```css
.pokemon-container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 22px;
}
```

This creates a grid containing four equally sized columns.

Responsive design is implemented using CSS media queries.

---

# 6. JavaScript Code Explanation

JavaScript controls the main functionality of the project.

## 6.1 API URL

```javascript
const API_URL =
"https://pokeapi.co/api/v2/pokemon";
```

Stores the base URL of PokeAPI, which provides Pokémon information.

## 6.2 Application State

```javascript
const state = {
    status: "idle",
    pokemon: [],
    currentPage: 1,
    hasNext: true,
    mode: "all"
};
```

This object stores the current condition of the website.

- `status`: Tracks loading, success or error.
- `pokemon`: Stores retrieved Pokémon data.
- `currentPage`: Stores the current page.
- `hasNext`: Checks whether another page exists.
- `mode`: Identifies search or browsing mode.

This is an example of state-based UI management.

## 6.3 Selecting HTML Elements

```javascript
const searchInput =
document.querySelector("#searchInput");

const pokemonContainer =
document.querySelector("#pokemonContainer");
```

The `querySelector()` method selects HTML elements using their IDs or CSS selectors.

JavaScript uses these elements to read input and update webpage content.

## 6.4 Render Function

```javascript
function render() {
    pokemonContainer.replaceChildren();
}
```

The render function updates the webpage according to the current application state.

It handles four conditions:

1. Loading – Displays a loading message.
2. Error – Displays an error message.
3. Empty – Displays a no-results message.
4. Success – Displays Pokémon cards.

The `replaceChildren()` method removes previously displayed cards.

## 6.5 Dynamic Card Creation

```javascript
const card = document.createElement("div");

card.className = "pokemon-card";
```

The `createElement()` method creates new HTML elements dynamically.

The project uses it to create:

- Pokémon images.
- Pokémon names.
- Pokémon IDs.
- Pokémon types.
- Height and weight details.

The `append()` and `appendChild()` methods combine these elements and insert them into the webpage.

This process is called dynamic content rendering.

## 6.6 Loading Pokémon

```javascript
async function loadPokemon() {

    const response = await fetch(
        `${API_URL}?limit=20&offset=0`
    );

    const data = await response.json();

}
```

The `loadPokemon()` function retrieves Pokémon information from PokeAPI.

**Working:**

1. Sends a GET request using `fetch()`.
2. Waits for the server response using `await`.
3. Checks the response status.
4. Converts the response into JSON.
5. Fetches individual Pokémon details.
6. Stores the information in application state.
7. Calls the render function to display cards.

## 6.7 Promise.all()

```javascript
const pokemonData = await Promise.all(
    data.results.map(async (item) => {

        const response = await fetch(item.url);

        return await response.json();

    })
);
```

The API initially provides Pokémon names and individual URLs.

`map()` creates an array of requests for individual Pokémon.

`Promise.all()` waits for all requests to complete successfully and returns their results together.

This allows multiple independent API requests to run concurrently.

## 6.8 Search Pokémon

```javascript
const name =
searchInput.value.trim().toLowerCase();
```

This retrieves the search input, removes unnecessary spaces and converts it into lowercase.

The search function then sends a request to the API using the entered Pokémon name or ID.

If the Pokémon does not exist, the API returns HTTP status 404, and an appropriate error message is displayed.

## 6.9 Pagination

```javascript
const offset =
(state.currentPage - 1) * LIMIT;
```

Pagination displays Pokémon in groups of 20.

| Page | Offset |
|---|---:|
| 1 | 0 |
| 2 | 20 |
| 3 | 40 |

The Next and Previous functions increase or decrease the page number and load the corresponding Pokémon.

## 6.10 Error Handling

The project uses three important JavaScript keywords:

- `try`: Contains code that may produce an error.
- `catch`: Handles errors if an operation fails.
- `finally`: Executes after the try/catch process.

These are used to handle API errors, network problems and unsuccessful requests.

## 6.11 Event Listeners

```javascript
searchForm.addEventListener(
    "submit", searchPokemon
);

nextBtn.addEventListener(
    "click", nextPage
);
```

The `addEventListener()` method connects user actions with JavaScript functions.

It makes the search form and pagination buttons interactive.

## 6.12 Website Initialization

```javascript
loadPokemon();
```

This calls the loading function when the website opens, displaying the first 20 Pokémon automatically.

---

# 7. Understanding API and JSON

PokeAPI is a free public REST API that provides Pokémon information.

**API Endpoint:**

https://pokeapi.co/api/v2/pokemon

**Example:**

https://pokeapi.co/api/v2/pokemon/pikachu

The API returns information in JSON format.

Example:

```json
{
    "id": 25,
    "name": "pikachu",
    "height": 4,
    "weight": 60
}
```

Important properties:

| Property | Meaning |
|---|---|
| id | Pokémon identification number |
| name | Pokémon name |
| height | Height in decimetres |
| weight | Weight in hectograms |
| types | Pokémon type information |

The project converts JSON responses into JavaScript objects using:

```javascript
const data = await response.json();
```

---

# 8. Important JavaScript Concepts Used

| Concept | Application |
|---|---|
| Fetch API | Retrieves Pokémon data |
| JSON | Processes API responses |
| Promises | Handles asynchronous operations |
| Async/Await | Simplifies asynchronous code |
| Promise.all() | Handles multiple API requests |
| Try/Catch/Finally | Handles errors |
| DOM Manipulation | Creates and updates HTML elements |
| Array Methods | Uses map() and forEach() |
| Event Listeners | Handles user interactions |
| State-Based UI | Manages website conditions |
| Dynamic Rendering | Displays Pokémon cards |

---

# 9. Complete Project Working

The website follows this process:

1. User opens the website.
2. JavaScript requests Pokémon data from PokeAPI.
3. The API returns JSON information.
4. JavaScript processes the response.
5. Pokémon cards are created dynamically.
6. Users can search for Pokémon or browse through pagination.
7. Errors and loading messages are displayed whenever required.

## 10. Testing

| Test Case | Expected Result |
|---|---|
| Open website | First 20 Pokémon appear |
| Search Pikachu | Pikachu details appear |
| Search ID 25 | Pikachu details appear |
| Invalid name | Error message appears |
| Empty search | Validation message appears |
| Click Next | Next Pokémon page appears |
| Click Previous | Previous page appears |
| Disconnect internet | Network error message appears |

---

# 11. Future Improvements

The project can be enhanced by adding:

- Pokémon type filters.
- Favourite Pokémon feature.
- Detailed Pokémon information popup.
- Dark mode.
- Pokémon comparison.
- Abilities and moves information.
- Improved image fallback handling.

---

# 12. Unit V Syllabus Mapping

The project implements the following concepts from Unit V – Working with Data and APIs.

| Unit V Topic | Implementation |
|---|---|
| JSON | Reading API responses |
| APIs | PokeAPI integration |
| Promises | Fetch and Promise.all() |
| Fetch | Retrieving Pokémon information |
| Async/Await | Asynchronous functions |
| Error Handling | Try, Catch and Finally |
| State-Based UI | Application state object |
| Dynamic Rendering | Creating Pokémon cards |
| Interactive Components | Search and pagination |

**Reference Notes:**

https://github.com/AvirBanerjee/Web-Technology/blob/main/notes/05_unit_.md

---

# 13. Conclusion

Pokémon Explorer – Mini Pokédex is a practical web development project that demonstrates the integration of HTML, CSS, JavaScript and an external REST API.

Through this project, I learned how to retrieve data from an API, process JSON responses, use asynchronous JavaScript, handle errors and dynamically display information on a webpage.

It helped me understand the practical implementation of Unit V concepts and improve my knowledge of frontend web development.

**Project Name:** Pokémon Explorer – Mini Pokédex

**API:** PokeAPI

**Technologies:** HTML5, CSS3 and JavaScript