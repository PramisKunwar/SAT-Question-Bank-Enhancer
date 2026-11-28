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

    // NEW: Highlight Button
    const highlightBtn = document.createElement("button");
    highlightBtn.textContent = "Highlight";
    highlightBtn.className = "secondary";
    highlightBtn.title = "Highlight selected text (Ctrl+Shift+H)";
    highlightBtn.addEventListener("click", highlightSelection);

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "–";
    toggleBtn.id = "qb-timer-toggle";
    toggleBtn.title = "Minimize timer";

    container.appendChild(display);
    container.appendChild(startBtn);
    container.appendChild(resetBtn);
    container.appendChild(highlightBtn); // Added to UI
    container.appendChild(toggleBtn);

    document.body.appendChild(container);

    // --- PAUSE LOGIC ---
    startBtn.addEventListener("click", () => {
      if (running) {
        clearInterval(timerInterval);
        running = false;
        startBtn.textContent = "Resume";
        toggleAnswerCheckbox(true); // Show answer
      } else {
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
      highlightBtn.style.display = isMinimized ? "inline-block" : "none";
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

  // ---------- 2. HIGHLIGHTING LOGIC ----------
  function highlightSelection() {
    const selection = window.getSelection();
    if (!selection.rangeCount || selection.isCollapsed) return; // Nothing selected

    try {
      const range = selection.getRangeAt(0);
      const span = document.createElement("span");
      span.className = "qb-highlight";
      range.surroundContents(span);
    } catch (e) {
      // Fallback for when selection spans across multiple HTML elements
      document.execCommand('hiliteColor', false, '#fef08a');
    }
    selection.removeAllRanges(); // Clear selection after highlighting
  }

  function clearHighlights() {
    // 1. Remove our custom spans
    document.querySelectorAll(".qb-highlight").forEach((el) => {
      const parent = el.parentNode;
      while (el.firstChild) parent.insertBefore(el.firstChild, el);
      parent.removeChild(el);
      parent.normalize();
    });

    // 2. Remove fallback highlights (execCommand)
    document.querySelectorAll('span[style*="background-color"], font[color]').forEach(el => {
      if (el.style.backgroundColor) el.style.backgroundColor = '';
      if (el.tagName === 'FONT' && el.color === 'yellow') {
        const parent = el.parentNode;
        while (el.firstChild) parent.insertBefore(el.firstChild, el);
        parent.removeChild(el);
      }
    });
  }

  // Keyboard shortcut: Ctrl+Shift+H (or Cmd+Shift+H on Mac)
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'h') {
      e.preventDefault();
      highlightSelection();
    }
  });

  // ---------- 3. TOGGLE ANSWER CHECKBOX ----------
  function toggleAnswerCheckbox(shouldCheck) {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    for (let cb of checkboxes) {
      const parentText = cb.parentElement ? cb.parentElement.textContent : "";
      const grandParentText = cb.parentElement && cb.parentElement.parentElement ? cb.parentElement.parentElement.textContent : "";
      
      if (parentText.includes("Show correct answer") || grandParentText.includes("Show correct answer")) {
        if (shouldCheck && !cb.checked) {
          cb.click();
        } else if (!shouldCheck && cb.checked) {
          cb.click();
        }
        break;
      }
    }
  }

  // ---------- 4. HIDE ANSWER ON NEXT & AUTO-START ----------
  function bindNextButton() {
    const buttons = document.querySelectorAll("button");
    for (let btn of buttons) {
      if (btn.textContent.trim() === "Next" && !btn.dataset.qbBound) {
        btn.dataset.qbBound = "true"; 
        
        btn.addEventListener("click", () => {
          setTimeout(() => {
            toggleAnswerCheckbox(false); // Uncheck the box
            clearSelection(); // Remove blue highlight
            clearHighlights(); // NEW: Remove text highlights
            resetAndStartTimer(); // Reset and auto-start
          }, 150);
        });
        break;
      }
    }
  }

  function resetAndStartTimer() {
    clearInterval(timerInterval);
    seconds = 0;
    updateDisplay();
    
    const startBtn = document.getElementById("qb-start-btn");
    if (startBtn) {
      running = true;
      startBtn.textContent = "Pause";
      timerInterval = setInterval(() => {
        seconds++;
        updateDisplay();
      }, 1000);
    }
  }

  // ---------- 5. MAKE ANSWER CHOICES CLICKABLE ----------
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

  // ---------- 6. INITIALIZE ----------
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
