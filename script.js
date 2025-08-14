document.addEventListener("DOMContentLoaded", function () {
    let currentPage = window.location.pathname.split("/").pop();
    let menuLinks = document.querySelectorAll("nav a");

    // Highlight current page in navbar
    menuLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    // Book search functionality (only on books.html)
    let searchInput = document.getElementById("search");
    let books = document.querySelectorAll("#bookList li");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            let filter = searchInput.value.toLowerCase();
            books.forEach(book => {
                if (book.textContent.toLowerCase().includes(filter)) {
                    book.style.display = "";
                } else {
                    book.style.display = "none";
                }
            });
        });
    }

    // Contact form submit alert (only on contact.html)
    let contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Thank you! Your message has been sent.");
            contactForm.reset();
        });
    }
});

const quotes = [
  '"Reading gives us someplace to go when we have to stay where we are." — Mason Cooley',
  '"The world belongs to those who read." — Rick Holland',
  '"A book is a dream you hold in your hands." — Neil Gaiman',
  '"Between the pages of a book is a lovely place to be." — Unknown',
  '"In the end, we’ll all become stories." — Margaret Atwood',
  '"Books are mirrors: you only see in them what you already have inside you." — Carlos Ruiz Zafón'
];

let index = 0;
setInterval(() => {
  index = (index + 1) % quotes.length;
  const quoteBox = document.getElementById("quoteBox");
  quoteBox.style.opacity = 0; // fade out
  setTimeout(() => {
    quoteBox.textContent = quotes[index];
    quoteBox.style.opacity = 1; // fade in
  }, 500);
}, 4000);
