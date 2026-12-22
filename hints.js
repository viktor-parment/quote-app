/**
 * HINTS.JS - Ledtrådar och hjälpkod för Citatgeneratorn
 * 
 * Använd dessa kodsnuttar om du vill ha hjälp med att hämta JSON-data 
 * med fetch() eller hantera DOM-händelser i din app.js.
 */

// --- LEDTRÅD 1: Hämta JSON-data med fetch() ---
let allQuotes = [];

async function loadQuotes() {
    try {
        const response = await fetch('quotes.json');
        allQuotes = await response.json();
        console.log("Citat laddade:", allQuotes);
        
        // Visa ett första citat direkt när sidan laddats
        displayRandomQuote();
    } catch (error) {
        console.error("Kunde inte ladda quotes.json:", error);
    }
}

// --- LEDTRÅD 2: Slumpa ett citat ur matrisen ---
function displayRandomQuote() {
    if (allQuotes.length === 0) return;
    
    // Slumpa ett index från 0 till allQuotes.length - 1
    const randomIndex = Math.floor(Math.random() * allQuotes.length);
    const selectedQuote = allQuotes[randomIndex];
    
    // Uppdatera DOM-elementen med citatets data
    const quoteTextEl = document.querySelector('#quote-text');
    const quoteAuthorEl = document.querySelector('#quote-author');
    const quoteCategoryEl = document.querySelector('#quote-category');
    
    if (quoteTextEl) quoteTextEl.textContent = `"${selectedQuote.quote}"`;
    if (quoteAuthorEl) quoteAuthorEl.textContent = `- ${selectedQuote.author}`;
    if (quoteCategoryEl) quoteCategoryEl.textContent = selectedQuote.category;
}

// --- LEDTRÅD 3: Koppla händelselyssnare (addEventListener) ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Ladda citaten vid start
    loadQuotes();

    // 2. Slumpa nytt citat vid knappklick
    const newQuoteBtn = document.querySelector('#new-quote-btn');
    if (newQuoteBtn) {
        newQuoteBtn.addEventListener('click', displayRandomQuote);
    }

    // 3. Växla favoritmarkering på kortet
    const favBtn = document.querySelector('#fav-btn');
    const quoteCard = document.querySelector('.quote-card');
    if (favBtn && quoteCard) {
        favBtn.addEventListener('click', () => {
            quoteCard.classList.toggle('is-favorite');
            
            if (quoteCard.classList.contains('is-favorite')) {
                favBtn.textContent = '★ Favoritmarkerad';
            } else {
                favBtn.textContent = '☆ Markera som favorit';
            }
        });
    }

    // 4. Växla mörkt läge på hela sidan
    const themeBtn = document.querySelector('#theme-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
        });
    }
});
