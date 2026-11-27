Here is the shortened, simplified version of the README. It keeps all the key information, instructions, and disclaimers, but removes the fluff to make it quick and easy to read.

***

# SAT Question Bank Enhancer 

A custom Chrome extension that upgrades the College Board SAT Question Bank. Because the official site lacks a timer and clickable answer choices, this extension transforms it into an active, test-like environment. 

**Link:** [mypractice.collegeboard.org/questionbank/results](https://mypractice.collegeboard.org/questionbank/results)

---

##  Features
*   **Floating Timer:** A sleek timer in the top-right corner that can be minimized to save screen space.
*   **Clickable Answers:** Click options A, B, C, or D to highlight them with a blue outline.
*   **Auto-Reveal (Pause):** Clicking **Pause** stops the timer and automatically checks the "Show correct answer" box.
*   **Auto-Reset (Next):** Clicking **Next** hides the explanation, clears your highlight, resets the timer to `0:00`, and **automatically starts** the timer for the next question.

---

##  Installation (2 Minutes)
1. Create a folder named `sat-qb-enhancer` and add the three project files into it (`manifest.json`, `style.css`, `content.js`).
2. Open Chrome and go to `chrome://extensions/`.
3. Toggle **Developer mode** ON (top-right).
4. Click **Load unpacked** (top-left) and select your folder. 
*(Optional: Click the puzzle piece icon in Chrome to pin the extension).*

---

##  How to Use
1. Click **Start** to begin a question.
2. Click your chosen answer to highlight it.
3. Click **Pause** to instantly reveal the correct answer and explanation.
4. Click **Next** to hide the answer and automatically start the timer for the next question.

---

##  Project Structure
*   **`manifest.json`**: Chrome configuration and permissions.
*   **`style.css`**: Styling for the timer and answer highlights.
*   **`content.js`**: The logic that runs the timer and automates the page clicks.

##  How it Works
The extension injects a timer into the page and listens for your clicks on the Pause/Next buttons. Because the Question Bank loads dynamically, the extension uses a `MutationObserver` to constantly scan the page, ensuring it always finds the "Show Answer" checkbox and "Next" button without needing a page refresh.

---

##  Troubleshooting
*   **Not working?** Refresh the Question Bank page after installing.
*   **Stopped auto-revealing?** If College Board updates their website's code, the specific HTML selectors in `content.js` may need to be updated.
*   **Does it submit my answers?** No. It only visually highlights your choices and clicks the built-in "Show Answer" button. No data is sent to College Board.

---

## ⚠️ Disclaimer
This is an independent, third-party tool for personal study. It is not affiliated with the College Board. Always ensure you follow testing rules regarding browser extensions during official exams.
