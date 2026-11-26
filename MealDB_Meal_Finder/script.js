const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const mealResults = document.getElementById("mealResults");
const message = document.getElementById("message");
const resultsTitle = document.getElementById("resultsTitle");
const resultCount = document.getElementById("resultCount");

// Fetch meals from TheMealDB and display no more than five.
async function searchMeals(searchTerm) {
  mealResults.innerHTML = "";
  message.className = "message";
  message.textContent = "Searching for meals...";
  searchButton.disabled = true;
  searchButton.textContent = "Searching...";

  try {
    const response = await fetch(API_URL + encodeURIComponent(searchTerm));

    if (!response.ok) {
      throw new Error("The meal service is not available right now.");
    }

    const data = await response.json();
    const meals = data.meals ? data.meals.slice(0, 5) : [];

    resultsTitle.textContent = searchTerm
      ? `Results for "${searchTerm}"`
      : "Popular meals";
    resultCount.textContent = `${meals.length} of 5 shown`;

    if (meals.length === 0) {
      message.textContent = "No meals found. Try another search, such as chicken, pasta, or beef.";
      return;
    }

    message.textContent = `Found ${meals.length} meal${meals.length === 1 ? "" : "s"}.`;
    meals.forEach((meal) => {
      const card = document.createElement("article");
      card.className = "meal-card";

      const image = document.createElement("img");
      image.src = meal.strMealThumb;
      image.alt = meal.strMeal;
      image.loading = "lazy";

      const info = document.createElement("div");
      info.className = "meal-info";

      const title = document.createElement("h3");
      title.textContent = meal.strMeal;

      const meta = document.createElement("p");
      meta.className = "meal-meta";
      meta.textContent = [meal.strCategory, meal.strArea].filter(Boolean).join(" • ") || "Meal recipe";

      const link = document.createElement("a");
      link.className = "meal-link";
      link.href = meal.strSource || meal.strYoutube || `https://www.themealdb.com/meal/${meal.idMeal}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View recipe ↗";

      info.append(title, meta, link);
      card.append(image, info);
      mealResults.appendChild(card);
    });
  } catch (error) {
    message.className = "message error";
    message.textContent = "Sorry, meals could not be loaded. Please check your internet connection and try again.";
    resultCount.textContent = "0 of 5 shown";
    console.error(error);
  } finally {
    searchButton.disabled = false;
    searchButton.textContent = "Search meals";
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();

  if (searchTerm) {
    searchMeals(searchTerm);
  }
});

// Load a starter set when the page opens.
searchMeals("chicken");
