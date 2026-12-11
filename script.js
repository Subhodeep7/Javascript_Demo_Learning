/* ======================================================
   JAVASCRIPT DOM PRACTICE FILE
   ======================================================

   PURPOSE:
   - Understand how JavaScript controls UI
   - Learn DOM manipulation step-by-step

   TOPICS USED (IN SAME FILE):
   1. querySelector
   2. innerHTML vs textContent
   3. addEventListener
   4. classList add/remove
   5. inline styles
   6. createElement
   7. appendChild
   8. removeChild
   ====================================================== */


/* ==============================
   1. SELECTING DOM ELEMENTS
   ============================== */

var h1 = document.querySelector('.test');
var btn = document.querySelector('.Button');
var p   = document.querySelector('.para');


/* ==============================
   2. MODIFYING CONTENT
   ============================== */

// innerHTML → can insert HTML tags
h1.innerHTML = "<i>Hi JavaScript Learners</i>";

// textContent → only plain text
p.textContent = "Ready to download...";
p.classList.add('new');


/* ==============================
   3. BUTTON CLICK EVENT
   ============================== */

btn.addEventListener("click", () => {

    // Change button text (UI feedback)
    btn.textContent = "Downloading...";

    // Change heading style dynamically
    h1.style.color = "red";

    // Update paragraph message
    p.textContent = "Download started!";
    p.classList.remove('new');

    // Call function to create log
    createLog();
});


/* ==============================
   4. CREATING ELEMENTS (LOG SYSTEM)
   ============================== */

function createLog() {

    // Create a new element
    var h2 = document.createElement('h2');

    // Add text to the element
    h2.textContent = "✔ Download Log Created";

    // Add CSS class (NO DOT)
    h2.classList.add('new');

    // Add element to the page
    document.body.appendChild(h2);

    // Remove element after 3 seconds
    removeLog(h2);
}


/* ==============================
   5. REMOVING ELEMENTS
   ============================== */

function removeLog(element) {

    setTimeout(() => {
        document.body.removeChild(element);
    }, 3000);
}


/* ==============================
   6. POPUPS (OPTIONAL PRACTICE)
   ============================== */

// alert("Warning!!!");
// prompt("Enter something:");
