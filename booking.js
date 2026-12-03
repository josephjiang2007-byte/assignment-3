/********* create variables *********/

// Set the starting daily rate to the full-day price.
let dailyRate = 35;

// Keep track of how many days have been selected.
let dayCounter = 0;

// Get all the day buttons from the booking page.
let days = document.querySelectorAll(".day-selector li");

// Get the rate buttons and other page elements.
let fullButton = document.getElementById("full");
let halfButton = document.getElementById("half");
let clearButton = document.getElementById("clear-button");
let calculatedCost = document.getElementById("calculated-cost");

/********* colour change days of week *********/

// Add a click event to each day of the week.
days.forEach(function (day) {
  day.addEventListener("click", function () {
    // Check whether the selected day is already clicked.
    if (day.classList.contains("clicked")) {
      // Remove the clicked class if the day was already selected.
      day.classList.remove("clicked");
      dayCounter--;
    } else {
      // Add the clicked class if the day was not selected.
      day.classList.add("clicked");
      dayCounter++;
    }

    // Update the weekly cost after selecting or removing a day.
    calculateCost();
  });
});

/********* clear days *********/

// Clear all selected days when the clear button is clicked.
clearButton.addEventListener("click", function () {
  // Remove the clicked class from every day.
  days.forEach(function (day) {
    day.classList.remove("clicked");
  });

  // Reset the number of selected days.
  dayCounter = 0;

  // Reset the displayed cost to zero.
  calculatedCost.innerHTML = 0;
});

/********* change rate *********/

// Change the daily rate to $20 for half days.
halfButton.addEventListener("click", function () {
  dailyRate = 20;

  // Highlight the half-day button.
  halfButton.classList.add("clicked");

  // Remove the highlight from the full-day button.
  fullButton.classList.remove("clicked");

  calculateCost();
});

// Change the daily rate back to $35 for full days.
fullButton.addEventListener("click", function () {
  dailyRate = 35;

  // Highlight the full-day button.
  fullButton.classList.add("clicked");

  // Remove the highlight from the half-day button.
  halfButton.classList.remove("clicked");

  calculateCost();
});

/********* calculate *********/

// Calculate the total weekly cost.
function calculateCost() {
  // Multiply the selected days by the daily rate.
  let totalCost = dayCounter * dailyRate;

  // Display the calculated weekly cost on the page.
  calculatedCost.innerHTML = totalCost;
}
