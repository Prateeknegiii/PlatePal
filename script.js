// ============================================================
// PlatePal - script.js
// Part 1: category filter   Part 2: cart count   Part 3: form check
// ============================================================


// ---------- PART 1: CATEGORY FILTER ----------
// Grab every filter button and every dish card from the page
const filterButtons = document.querySelectorAll(".filter-btn");
const dishCards = document.querySelectorAll(".dish-card");

// Do the same thing for each button: wait for a click
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {

    // Which category was clicked? (reads data-filter="pizza" from the HTML)
    const selected = button.dataset.filter;

    // Move the "active" highlight to the clicked button
    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    // Show a card if "all" is selected or its category matches. Hide it otherwise.
    dishCards.forEach(function (card) {
      if (selected === "all" || card.dataset.category === selected) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });

  });
});


// ---------- PART 2: CART COUNT ----------
let cartCount = 0;   // starts at zero
const cartCountText = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    cartCount = cartCount + 1;                // add 1 to the count
    cartCountText.textContent = cartCount;    // show the new number in the navbar
  });
});


// ---------- PART 3: FORM VALIDATION ----------
const form = document.getElementById("order-form");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  // .trim() removes spaces, so a box with only spaces counts as empty
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Fill in your name, email and message before sending.";
    formMessage.className = "error";
  } else {
    formMessage.textContent = "Message sent. Thanks, " + name + "!";
    formMessage.className = "success";
    form.reset();           // clear the boxes
  }
});
