(() => {
  "use strict";

  const printButton = document.getElementById("printSpeakingCards");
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
    .querySelectorAll(".speaking-site--audio .speaking-card")
    .forEach((card, index) => {
      const prompt = card.querySelector(".speaking-card-prompt");
      if (!prompt) return;
      const followup = card.querySelector(".speaking-card-followup");

      const listenButton = document.createElement("button");
      listenButton.className = "speaking-listen";
      listenButton.type = "button";
      listenButton.textContent = "Listen";
      listenButton.setAttribute(
        "aria-label",
        `Listen to card ${index + 1}: ${prompt.textContent.trim()}`,
      );
      listenButton.addEventListener("click", () => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(
          [prompt.textContent.trim(), followup?.textContent.trim()]
            .filter(Boolean)
            .join(" "),
        );
        utterance.lang = "en-US";
        utterance.rate = 0.82;
        window.speechSynthesis.speak(utterance);
      });
      card.insertBefore(listenButton, prompt);
    });
})();
