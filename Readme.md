# SAT Question Bank Enhancer 

A lightweight, custom Chrome extension designed to improve the user experience of the official College Board SAT Question Bank. 

The official Question Bank lacks a built-in timer and does not allow you to click on answer choices—it is designed purely as a static review tool. This extension transforms it into an active, test-like environment by adding a timer and a streamlined "solve-and-reveal" workflow.

LINK: https://mypractice.collegeboard.org/questionbank/results

---

##  Features

*   **Floating Timer:** A sleek, adjustable timer in the top-right corner to track how long you spend on each question.
*   **Clickable Answer Choices:** You can now click on options A, B, C, or D to highlight your selection with a blue outline before checking the answer.
*   **Smart "Pause" (Auto-Reveal):** When you pause the timer, the extension automatically checks the "Show correct answer and explanation" box for you. 
*   **Smart "Next" (Auto-Reset):** When you click "Next" to go to a new question, the extension automatically unchecks the answer box, clears your previous selection, and resets the timer to `0:00`.
*   **Minimize Mode:** You can minimize the timer to a tiny floating pill if you want to clear up screen space while reading long passages.

---

##  Installation

Since this is a custom extension, you will need to load it manually into your browser. It takes about 2 minutes.

1. **Download the files:** Create a new folder on your computer named `sat-qb-enhancer`. Inside this folder, create the three files provided in this project: `manifest.json`, `style.css`, and `content.js`.
2. **Open Chrome Extensions:** Open Google Chrome and type `chrome://extensions/` into the address bar.
3. **Enable Developer Mode:** Toggle the switch in the top-right corner labeled **"Developer mode"** to ON.
4. **Load the Extension:** Click the **"Load unpacked"** button in the top-left corner and select the `sat-qb-enhancer` folder you created.
5. **Pin the Extension (Optional):** Click the puzzle piece icon in your Chrome toolbar and pin the extension so you know it is active.

---

## How to Use

Once installed, navigate to the College Board Question Bank (`mypractice.collegeboard.org/questionbank/`). You will see the floating dark timer in the top-right corner of the screen.

1. **Start the Timer:** Click **Start** when you begin reading a question.
2. **Select an Answer:** Click on your chosen answer choice (it will get a blue outline).
3. **Check Your Work:** Click **Pause** on the timer. The timer stops, and the correct answer/explanation will automatically appear.
4. **Move On:** Click the **Next** button. The timer resets to `0:00`, the answer explanation hides, and you are ready for the next question.

*Note: You can use the **+ / –** button on the timer to minimize it while reading, and the **Reset** button if you want to restart the timer manually.*

---

## Project Structure

This extension consists of three simple files:

*   **`manifest.json`**: The configuration file required by Chrome. It tells the browser what the extension is, what permissions it needs, and which URLs it should run on.
*   **`style.css`**: Contains the styling for the floating timer UI and the blue outline used for selected answer choices.
*   **`content.js`**: The "brain" of the extension. It listens for clicks, runs the timer logic, and interacts with the College Board page's HTML elements (finding the checkboxes and highlighting the answers).

---

##  How it Works (Under the Hood)

*   **DOM Manipulation:** The extension waits for the page to load, then injects the timer HTML directly into the page.
*   **Event Binding:** It listens for clicks on the **Pause** and **Next** buttons. 
*   **Checkbox Toggling:** Because the College Board page loads dynamically (without refreshing), the extension uses a `MutationObserver`. This allows it to constantly scan the page for the "Show correct answer" checkbox and the "Next" button, ensuring the automation works even as you flip through dozens of questions.

---

## Troubleshooting & Limitations

*   **The answer isn't revealing/hiding automatically?**
    *   The College Board occasionally updates their website's code, which can break the specific selectors the extension uses to find the "Show correct answer" checkbox. If this happens, the `content.js` file will need to be updated to look for the new HTML elements.
    *   Make sure you have refreshed the Question Bank page *after* installing or updating the extension.
*   **Does this submit my answers to the College Board?**
    *   No. The official Question Bank is not a graded quiz—it is a study archive. This extension only visually highlights your choices and clicks the built-in "Show Answer" button for you. It does not alter any data on College Board's servers.
*   **The timer is in the way.**
    *   Click the small `–` button on the timer to shrink it into a tiny, unobtrusive pill.

---

## Disclaimer

This extension is an independent, third-party tool created for personal study and educational purposes. It is not affiliated with, endorsed by, or connected to the College Board or the SAT. Always ensure you are following your school's or testing center's rules regarding browser extensions during official exams.
