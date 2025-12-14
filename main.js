
const quoteInput = document.getElementById("quote-input");
const authorInput = document.getElementById("author-input");
const addButton = document.getElementById("add-quote-btn");
const quotesList = document.getElementById("quotes-list");

document.addEventListener("DOMContentLoaded", displayQuotes);

addButton.addEventListener("click", addQuote);

function addQuote() {
    const quoteText = quoteInput.value.trim();
    const authorText = authorInput.value.trim();

    if (quoteText === "" || authorText === "") {
        alert("Both fields are required");
        return;
    }

    const quote = {
        text: quoteText,
        author: authorText
    };

    const key = "quote_" + Date.now();

    localStorage.setItem(key, JSON.stringify(quote));

    quoteInput.value = "";
    authorInput.value = "";

    displayQuotes();

}

function displayQuotes() {
    quotesList.innerHTML = "";

    for (let i = 0; i < localStorage.length; i++){
        const key = localStorage.key(i);

        if (key.startsWith("quote_")) {
            const quoteObj = JSON.parse(localStorage.getItem(key));

            const quoteDiv = document.createElement("div");
            quoteDiv.className = "quote";

            quoteDiv.innerHTML = `
            <p>"${quoteObj.text}"</p>
            <small>- ${quoteObj.author}</small>
            <button onclick="removeQuote('${key}')">Remove</button>
            `;

            quotesList.oppendChild(quoteDiv);
        }
    } 
}

function removeQuote(key) {
    localStorage.removeItem(key);
    displayQuotes();
}