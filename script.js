console.log("Welcome to Student Stay!");

document.querySelector("h2").textContent = "Find Your Student Home!";

// Select HTML elements
let cityInput = document.getElementById("city");
let budgetInput = document.getElementById("budget");
let genderInput = document.getElementById("gender");

let searchForm = document.getElementById("searchForm");
let propertyCards = document.querySelectorAll(".property-card");
let noResults = document.getElementById("noResults");
console.log("City input:", cityInput);
console.log("Budget input:", budgetInput);
console.log("Gender input:", genderInput);
searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let city = cityInput.value.trim().toLowerCase();
    let gender = genderInput.value.toLowerCase();

    let budget = budgetInput.value === ""
        ? Infinity
        : Number(budgetInput.value);

    // Count matching properties
    let matchingProperties = 0;

    propertyCards.forEach(function(property) {

        let propertyCity = property.dataset.city.toLowerCase();
        let propertyPrice = Number(property.dataset.price);
        let propertyGender = property.dataset.gender.toLowerCase();

        if (
            propertyCity.includes(city) &&
            propertyPrice <= budget &&
            (gender === "" || propertyGender === gender)
        ) {
            property.style.display = "";
            matchingProperties++;
        } else {
            property.style.display = "none";
        }

    });

    // Display message if no properties match
if (matchingProperties === 0) {
    noResults.style.display = "block";
} else {
    noResults.style.display = "none";
}
});
searchForm.addEventListener("reset", function() {

    propertyCards.forEach(function(property) {
        property.style.display = "";
    });

    noResults.style.display = "none";

});

