# Meal Finder - TheMealDB API

## Files
- `index.html` - webpage structure
- `style.css` - page design and responsive layout
- `script.js` - API request, search, and first-five-results logic

## How to run
1. Extract the ZIP file.
2. Open the `mealdb_meal_finder` folder.
3. Open `index.html` in a browser.
4. Search for a meal, for example: chicken, pasta, beef, or salmon.

The page uses TheMealDB search endpoint:
https://www.themealdb.com/api/json/v1/1/search.php?s=SEARCH_TERM

It displays up to the first 5 results and uses each meal's `strMealThumb` image.
An internet connection is required because the API and images are loaded online.
