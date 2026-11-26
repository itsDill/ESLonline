(() => {
  "use strict";

  const printButton = document.getElementById("printFlashcards");
  if (printButton) {
    printButton.addEventListener("click", () => window.print());
  }

  if (
    !("speechSynthesis" in window) ||
    typeof window.SpeechSynthesisUtterance !== "function"
  ) {
    return;
  }

  document
    .querySelectorAll(".flashcards-site--audio .flashcard h2")
    .forEach((word) => {
      word.title = "Select to hear this word";
      word.tabIndex = 0;
      word.setAttribute("role", "button");
      word.setAttribute(
        "aria-label",
        `Hear the word ${word.textContent.trim()}`,
      );

      const speakWord = () => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(word.textContent.trim());
        utterance.lang = "en-US";
        utterance.rate = 0.82;
        window.speechSynthesis.speak(utterance);
      };

      word.addEventListener("click", speakWord);
      word.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          speakWord();
        }
      });
    });
})();
