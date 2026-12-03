// Get the contact page and submit button.
let contactPage = document.getElementById("contact-page");
let submitButton = document.getElementById("submit-button");

// Add a click event to the submit button.
submitButton.addEventListener("click", function (event) {
  // Prevent the form from refreshing the page.
  event.preventDefault();

  // Replace the contact page contents with a thank-you message.
  contactPage.innerHTML = "<p>Thank you for your message</p>";

  // Set the thank-you message font size to 24 pixels.
  contactPage.style.fontSize = "24px";
});
