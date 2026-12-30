let urlParams = new URLSearchParams(window.location.search);
let propertyId = urlParams.get("id")||"1";
let interestKey = "propertyInterest_" + propertyId;
let properties = {
    "1": {
        name: "Green Valley PG",
        city: "Hyderabad",
        price: 6000,
        gender: "Boys",
        image: "images/pg1.jpg",
        description: "Green Valley PG offers comfortable and affordable accommodation for students in Hyderabad.",
        amenities: ["Wi-Fi", "Food", "Laundry", "24/7 Water Supply"],
        rating: 4.5
    },

    "2": {
        name: "Sunshine Residency",
        city: "Hyderabad",
        price: 7500,
        gender: "Girls",
        image: "images/pg2.jpg",
        description: "Sunshine Residency offers a comfortable and welcoming stay for students in Hyderabad.",
        amenities: ["Wi-Fi", "Food", "Laundry"],
        rating: 4.3
    },

    "3": {
        name: "Comfort Homes",
        city: "Secunderabad",
        price: 5500,
        gender: "Boys",
        image: "images/pg3.jpg",
        description: "Comfort Homes provides affordable accommodation for students in Secunderabad.",
        amenities: ["Wi-Fi", "Food", "24/7 Water Supply"],
        rating: 4.2
    }
};
let selectedProperty = properties[propertyId];

if (selectedProperty) {

    document.getElementById("propertyName").textContent =
        selectedProperty.name;

    document.getElementById("propertyLocation").textContent =
        "Location: " + selectedProperty.city;

    document.getElementById("propertyImage").src =
        selectedProperty.image;

    document.getElementById("propertyDescription").textContent =
        selectedProperty.description;

    document.getElementById("propertyRent").textContent =
        "₹" + selectedProperty.price + " per month";

    document.getElementById("propertyGender").textContent =
        selectedProperty.gender;

    document.getElementById("propertyRating").textContent =
        selectedProperty.rating + " / 5";
    let amenitiesList = document.getElementById("propertyAmenities");

amenitiesList.innerHTML = "";

selectedProperty.amenities.forEach(function(amenity) {

    let listItem = document.createElement("li");

    listItem.textContent = amenity;

    amenitiesList.appendChild(listItem);

});
}
else {
    document.querySelector(".property-details").innerHTML =
        "<h2>Property Not Found</h2>" +
        "<p>Sorry, this property does not exist.</p>";
}
console.log("Selected Property ID:", propertyId);
let interestedButton = document.getElementById("interestedButton");
let interestMessage = document.getElementById("interestMessage");

let isInterested = localStorage.getItem(interestKey) === "true";

function updateButton() {

    if (isInterested) {
        interestedButton.textContent = "Remove Interest";
        interestedButton.classList.add("interested-active");
        interestMessage.textContent = "You are interested in this property!";
    } else {
        interestedButton.textContent = "I'm Interested";
        interestedButton.classList.remove("interested-active");
        interestMessage.textContent = "";
    }

}

// Restore saved state when page loads
updateButton();

interestedButton.addEventListener("click", function() {

    isInterested = !isInterested;

    localStorage.setItem(intrestKey, isInterested);

    updateButton();

});

