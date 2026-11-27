/******************************************
Treehouse FSJS Techdegree:
project 1 - A Random Quote Generator
******************************************/

// For assistance: 
  // Check the "Project Resources" section of the project instructions
  // Reach out in your Slack community - https://treehouse-fsjs-102.slack.com/app_redirect?channel=chit-chat

/*** 
 * `quotes` array 
***/

var quotes = [
  {
    quote: "All we have to decide is what to do with the time that is given us.",
    source: "Gandalf",
    citation: "The Lord of the Rings: The Fellowship of the Ring",
    year: "2001"
  },
  {
    quote: "Do or do not. There is no try.",
    source: "Yoda",
    citation: "Star Wars: Episode V – The Empire Strikes Back",
    year: "1980"
  },
  {
    quote: "Part of the journey is the end.",
    source: "Tony Stark / Iron Man",
    citation: "Avengers: Endgame",
    year: "2019"
  },
  {
    quote: "It ain't about how hard you hit. It's about how hard you can get hit and keep moving forward.",
    source: "Rocky Balboa",
    citation: "Rocky Balboa",
    year: "2006"
  },
  {
    quote: "Life moves pretty fast. If you don't stop and look around once in a while, you could miss it.",
    source: "Ferris Bueller",
    citation: "Ferris Bueller's Day Off",
    year: "1986"
  }
];


/***
 * `getRandomQuote` function
***/
var previousQuote = null;

function getRandomQuote() {
  if (quotes.length <= 1) return quotes[0];

  /* prevent quote recursion using do..while */
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === previousQuote);

  /* set previously generated quote */
  previousQuote = randomIndex;
  return quotes[randomIndex];
}


/***
 * `printQuote` function
***/
function printQuote() {
  var selectedQuote = getRandomQuote();
  var html = `<p class="quote">${selectedQuote.quote}</p>`;
  html += `<p class="source">${selectedQuote.source}`;

  if (selectedQuote.citation) {
    html += `<span class="citation">${selectedQuote.citation}</span>`;
  }
  if (selectedQuote.year) {
    html += `<span class="year">${selectedQuote.year}</span>`;
  }
  html += "</p>"
  document.getElementById('quote-box').innerHTML = html; 
}


/***
 * click event listener for the print quote button
 * DO NOT CHANGE THE CODE BELOW!!
***/

document.getElementById('load-quote').addEventListener("click", printQuote, false);