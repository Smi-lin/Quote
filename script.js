const quoteContainer = document.getElementById('quote-Container');
const quoteText = document.getElementById('quote');
const authorName = document.getElementById('author');
const twitterBtn = document.getElementById('twitter');
const newQuoteBtn = document.getElementById('new-quote');
const loader = document.getElementById('loader');

// Import local quotes from quotes.js
let apiQuotes = localQuotes;

// Show loader
function showLoading() {
  loader.hidden = false;
  quoteContainer.hidden = true;
}

// Hide loader
function hideLoading() {
  loader.hidden = true;
  quoteContainer.hidden = false;
}

// Pick & display a random quote
function newQuote() {
  showLoading();
  const quote = apiQuotes[Math.floor(Math.random() * apiQuotes.length)];

  quoteText.textContent = quote.q;
  authorName.textContent = quote.a || "Unknown";

  if (quote.q.length > 120) {
    quoteText.classList.add('long-quote');
  } else {
    quoteText.classList.remove('long-quote');
  }

  hideLoading();
}

// Tweet current quote
function tweetQuote() {
  const twitterUrl = `https://twitter.com/intent/tweet?text=${quoteText.textContent} — ${authorName.textContent}`;
  window.open(twitterUrl, "_blank");
}

// Event listeners
twitterBtn.addEventListener("click", tweetQuote);
newQuoteBtn.addEventListener("click", newQuote);

// On load
newQuote();
