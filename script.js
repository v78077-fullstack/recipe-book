function searchRecipe() {

    var input = document.getElementById("searchInput").value;

    var url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + input;

    fetch(url)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {

        var recipeContainer = document.getElementById("recipeContainer");

        if (data.meals == null) {

            recipeContainer.innerHTML = "<h2>Recipe Not Found</h2>";

            return;
        }

        var meal = data.meals[0];

        recipeContainer.innerHTML =

        "<h2>" + meal.strMeal + "</h2>" +

        "<img src='" + meal.strMealThumb + "' width='300'>" +

        "<h3>Ingredients</h3>" +

        "<p>" + meal.strIngredient1 + "</p>" +

        "<p>" + meal.strIngredient2 + "</p>" +

        "<p>" + meal.strIngredient3 + "</p>" +

        "<h3>Instructions</h3>" +

        "<p>" + meal.strInstructions + "</p>";

    });
}