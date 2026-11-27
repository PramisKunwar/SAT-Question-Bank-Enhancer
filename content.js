(function () {
  "use strict";

  // ---------- 1. TIMER ----------
  let timerInterval = null;
  let seconds = 0;
  let running = false;

  function createTimerUI() {
    if (document.getElementById("qb-timer-container")) return;

    const container = document.createElement("div");
    container.id = "qb-timer-container";

    const display = document.createElement("span");
    display.id = "qb-timer-display";
    display.textContent = "0:00";

    const startBtn = document.createElement("button");
    startBtn.textContent = "Start";
    startBtn.id = "qb-start-btn";

    const resetBtn = document.createElement("button");
    resetBtn.textContent = "Reset";
    resetBtn.className = "secondary";
    resetBtn.id = "qb-reset-btn";

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "–";
    toggleBtn.id = "qb-timer-toggle";
    toggleBtn.title = "Minimize timer";

    container.appendChild(display);
    container.appendChild(startBtn);
    container.appendChild(resetBtn);
    container.appendChild(toggleBtn);

    document.body.appendChild(container);

    // --- PAUSE LOGIC ---
    startBtn.addEventListener("click", () => {
      if (running) {
        // PAUSE: Stop timer and reveal the answer
        clearInterval(timerInterval);
        running = false;
        startBtn.textContent = "Resume";
        toggleAnswerCheckbox(true); // Show answer
      } else {
        // START/RESUME
        running = true;
        startBtn.textContent = "Pause";
        timerInterval = setInterval(() => {
          seconds++;
          updateDisplay();
        }, 1000);
      }
    });

    // --- MANUAL RESET LOGIC ---
    resetBtn.addEventListener("click", () => {
      clearInterval(timerInterval);
      running = false;
      seconds = 0;
      updateDisplay();
      startBtn.textContent = "Start";
    });

    toggleBtn.addEventListener("click", () => {
      const isMinimized = display.style.display === "none";
      display.style.display = isMinimized ? "inline" : "none";
      startBtn.style.display = isMinimized ? "inline-block" : "none";
      resetBtn.style.display = isMinimized ? "inline-block" : "none";
      toggleBtn.textContent = isMinimized ? "–" : "+";
    });
  }

  function updateDisplay() {
    const display = document.getElementById("qb-timer-display");
    if (!display) return;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    display.textContent = `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  // ---------- 2. TOGGLE ANSWER CHECKBOX ----------
  function toggleAnswerCheckbox(shouldCheck) {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    for (let cb of checkboxes) {
      const parentText = cb.parentElement ? cb.parentElement.textContent : "";
      const grandParentText = cb.parentElement && cb.parentElement.parentElement ? cb.parentElement.parentElement.textContent : "";
      
      if (parentText.includes("Show correct answer") || grandParentText.includes("Show correct answer")) {
        if (shouldCheck && !cb.checked) {
          cb.click(); // Check it
        } else if (!shouldCheck && cb.checked) {
          cb.click(); // Uncheck it
        }
        break;
      }
    }
  }

  // ---------- 3. HIDE ANSWER ON NEXT & AUTO-START ----------
  function bindNextButton() {
    const buttons = document.querySelectorAll("button");
    for (let btn of buttons) {
      if (btn.textContent.trim() === "Next" && !btn.dataset.qbBound) {
        btn.dataset.qbBound = "true"; 
        
        btn.addEventListener("click", () => {
          setTimeout(() => {
            toggleAnswerCheckbox(false); // Uncheck the box
            clearSelection(); // Remove blue highlight
            resetAndStartTimer(); // NEW: Reset and auto-start
          }, 150);
        });
        break;
      }
    }
  }

  // NEW FUNCTION: Reset timer and automatically start running
  function resetAndStartTimer() {
    clearInterval(timerInterval);
    seconds = 0;
    updateDisplay();
    
    const startBtn = document.getElementById("qb-start-btn");
    if (startBtn) {
      running = true;
      startBtn.textContent = "Pause"; // Change button to Pause
      timerInterval = setInterval(() => {
        seconds++;
        updateDisplay();
      }, 1000);
    }
  }

  // ---------- 4. MAKE ANSWER CHOICES CLICKABLE ----------
  function enableAnswerSelection() {
    const choiceSelectors = [
      'li[role="radio"]',
      'li[class*="answer"]',
      'div[class*="answer-choice"]',
      'label[class*="choice"]',
      'div[role="radio"]',
      'div[class*="question"] li',
    ];

    let choices = [];
    choiceSelectors.forEach((sel) => {
      const found = document.querySelectorAll(sel);
      if (found.length > 0) {
        choices = Array.from(found);
      }
    });

    if (choices.length === 0) {
      setTimeout(enableAnswerSelection, 1500);
      return;
    }

    choices.forEach((choice) => {
      if (choice.dataset.qbEnabled) return;
      choice.dataset.qbEnabled = "true";
      choice.style.cursor = "pointer";

      choice.addEventListener("click", (e) => {
        if (e.target.closest('button[class*="show-answer"]')) return;

        const parent = choice.parentElement;
        if (parent) {
          parent.querySelectorAll(".qb-selected-choice").forEach((el) => {
            el.classList.remove("qb-selected-choice");
          });
        }
        choice.classList.add("qb-selected-choice");
      });
    });
  }

  function clearSelection() {
    document.querySelectorAll(".qb-selected-choice").forEach((el) => {
      el.classList.remove("qb-selected-choice");
    });
  }

  // ---------- 5. INITIALIZE ----------
  function init() {
    createTimerUI();
    enableAnswerSelection();
    bindNextButton();

    const observer = new MutationObserver(() => {
      enableAnswerSelection();
      bindNextButton();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
