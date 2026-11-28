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
    year: "2001",
    genre: "Fantasy"
  },
  {
    quote: "Do or do not. There is no try.",
    source: "Yoda",
    citation: "Star Wars: Episode V – The Empire Strikes Back",
    year: "1980",
    genre: "Sci-Fi"
  },
  {
    quote: "Part of the journey is the end.",
    source: "Tony Stark / Iron Man",
    citation: "Avengers: Endgame",
    year: "2019",
    genre: "Superhero"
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
  if (selectedQuote.genre) {
    html += `<span class="genre">${selectedQuote.genre}</span>`;
  }
  html += "</p>"

  getBackgroundWithContrastWCAG();
  document.getElementById('quote-box').innerHTML = html; 
}

const body = document.querySelector('body');

const getBackgroundWithContrastWCAG = () => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  // 1. Linearize sRGB channels
  const linearize = (channel) => {
    const sRGB = channel / 255;
    return sRGB <= 0.03928
      ? sRGB / 12.92
      : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  };

  // 2. Calculate WCAG Relative Luminance
  const luminance =
    0.2126 * linearize(r) +
    0.7152 * linearize(g) +
    0.0722 * linearize(b);

  // 3. Pick black or white (0.179 is the exact mathematical crossover point)
  const textColor = luminance > 0.179 ? '#000000' : '#ffffff';

  const toHex = (c) => c.toString(16).padStart(2, '0');
  const bgColor = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

  body.style.backgroundColor = bgColor;
  body.style.color = textColor;
};

const auto = document.getElementById("auto-quote");

let timerId = null;

/* if auto enabled interval is set to print a new quote every 10 seconds */
function autoQuote() {
  if (auto.checked) {
    if (timerId !== null) return;

    timerId = setInterval(() => {
      printQuote();
    }, 10000);
  } else {
    clearInterval(timerId);
    timerId = null;
  }
}

auto.addEventListener("change", autoQuote);


/***
 * click event listener for the print quote button
 * DO NOT CHANGE THE CODE BELOW!!
***/

document.getElementById('load-quote').addEventListener("click", printQuote, false);