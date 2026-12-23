const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const quoteCategory = document.getElementById("quote-category");
const themeBtn = document.getElementById("theme-btn");
const newQuoteBtn = document.getElementById("new-quote-btn");
const favBtn = document.getElementById("fav-btn");
const quoteCard = document.querySelector(".quote-card");
let quotes = [];

async function loadQuotes() {
  const response = await fetch("quotes.json");
  quotes = await response.json();
  showRandomQuote();
}

function showRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  const quote = quotes[index];
  quoteText.textContent = `”${quote.quote}”`;;
  quoteAuthor.textContent = quote.author;
  quoteCategory.textContent = quote.category;
  quoteCard.classList.remove("is-favorite");
  favBtn.textContent = "☆ Favorit";
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}

function toggleFavorite() {
  const isFavorite = quoteCard.classList.toggle("is-favorite");
  if (isFavorite) {
    favBtn.textContent = "★ Favoritmarkerad";
  } else {
    favBtn.textContent = "☆ Favorit";
  }
}

newQuoteBtn.addEventListener("click", showRandomQuote);
themeBtn.addEventListener("click", toggleTheme);
favBtn.addEventListener("click", toggleFavorite);

loadQuotes();
