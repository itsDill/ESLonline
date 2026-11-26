(() => {
  "use strict";

  const worksheets = Array.isArray(window.ESL_WORKSHEETS)
    ? window.ESL_WORKSHEETS
    : [];
  const requestedId = new URLSearchParams(window.location.search).get(
    "worksheet",
  );
  const worksheet = worksheets.find((item) => item.worksheetId === requestedId);
  const feedback = document.getElementById("worksheetFeedback");
  const sections = document.getElementById("worksheetSections");

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function addActivityHeading(section, number, title, instruction) {
    const headingRow = makeElement("div", "task-heading");
    headingRow.append(makeElement("span", "", String(number).padStart(2, "0")));
    const copy = document.createElement("div");
    const heading = makeElement("h2", "", title);
    heading.id = `worksheet-task-${number}`;
    copy.append(heading, makeElement("p", "", instruction));
    headingRow.append(copy);
    section.setAttribute("aria-labelledby", heading.id);
    section.append(headingRow);
  }

  function createChoiceActivity(task, number) {
    const section = makeElement("section", "task task--verbs");
    addActivityHeading(section, number, task.title, task.instruction);
    const grid = makeElement("div", "verb-grid");

    task.items.forEach((item, index) => {
      const question = makeElement("fieldset", "verb-question");
      question.dataset.answer = item.answer;
      const legend = document.createElement("legend");
      legend.append(makeElement("b", "", `${index + 1}.`));
      legend.append(document.createTextNode(` ${item.prompt}`));
      question.append(legend);

      item.options.forEach((option) => {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = `q${number}-${index + 1}`;
        input.value = option;
        label.append(input, document.createTextNode(` ${option}`));
        question.append(label);
      });
      grid.append(question);
    });

    section.append(grid);
    return section;
  }

  function createBuildActivity(task, number) {
    const section = makeElement("section", "task");
    addActivityHeading(section, number, task.title, task.instruction);
    const list = makeElement("div", "order-list");

    task.items.forEach((item, index) => {
      const label = document.createElement("label");
      const prompt = document.createElement("span");
      prompt.append(makeElement("b", "", `${index + 1}.`));
      prompt.append(document.createTextNode(` ${item.prompt}`));
      const input = makeElement("input", "sentence-answer");
      input.type = "text";
      input.dataset.answers = item.answers.join("|");
      input.setAttribute("aria-label", `Answer ${index + 1}: ${item.prompt}`);
      label.append(prompt, input);
      list.append(label);
    });

    section.append(list);
    return section;
  }

  function createWritingActivity(task, number) {
    const section = makeElement("section", "task");
    addActivityHeading(section, number, task.title, task.instruction);
    const list = makeElement("div", "personal-lines");

    task.prompts.forEach((prompt, index) => {
      const label = document.createElement("label");
      label.append(document.createTextNode(`${prompt} `));
      const input = document.createElement("input");
      input.type = "text";
      input.setAttribute("aria-label", `${task.title}, line ${index + 1}`);
      label.append(input, document.createTextNode("."));
      list.append(label);
    });

    section.append(list);
    return section;
  }

  function renderWorksheet() {
    if (!worksheet) {
      document.getElementById("worksheetTitle").textContent =
        "Worksheet not found";
      document.getElementById("worksheetSubtitle").textContent =
        "Choose a worksheet from the Downloads library.";
      document.getElementById("worksheetSections").hidden = true;
      document.getElementById("grammarTip").hidden = true;
      document.querySelector(".screen-actions").hidden = true;
      return;
    }

    const content = worksheet.content;
    document.title = `${worksheet.title} | ESL Fun Online`;
    document.querySelector('meta[name="description"]').content =
      worksheet.description;
    document.querySelector('link[rel="canonical"]').href =
      `${window.location.origin}${window.location.pathname}?worksheet=${encodeURIComponent(worksheet.worksheetId)}`;
    document.getElementById("worksheetLevel").textContent =
      `CEFR ${worksheet.level.toUpperCase()} · ${worksheet.skills.join(" + ").toUpperCase()}`;
    document.getElementById("worksheetEyebrow").textContent = content.eyebrow;
    document.getElementById("worksheetTitle").textContent = worksheet.title;
    document.getElementById("worksheetSubtitle").textContent = content.subtitle;

    const activities = [];
    if (content.reading) {
      const reading = makeElement("div", "reading-context");
      reading.append(makeElement("p", "", content.reading));
      activities.push(reading);
    }
    activities.push(
      createChoiceActivity(content.choice, 1),
      createBuildActivity(content.build, 2),
      createWritingActivity(content.personal, 3),
      createWritingActivity(content.challenge, 4),
    );
    sections.replaceChildren(...activities);
    document
      .getElementById("grammarTip")
      .replaceChildren(
        makeElement("strong", "", "Quick tip"),
        makeElement("span", "", content.tip),
      );
  }

  function getGradedInputs() {
    return [...document.querySelectorAll(".sentence-answer")];
  }

  function getChoiceQuestions() {
    return [...document.querySelectorAll(".verb-question")];
  }

  function normalize(value) {
    return value
      .trim()
      .toLocaleLowerCase()
      .replace(/^[.!?]+|[.!?]+$/g, "")
      .replace(/\s+/g, " ");
  }

  function checkAnswers() {
    const verbQuestions = getChoiceQuestions();
    const sentenceAnswers = getGradedInputs();
    let correct = 0;
    let answered = 0;

    verbQuestions.forEach((question) => {
      question.classList.remove("is-correct", "is-incorrect");
      const selected = question.querySelector('input[type="radio"]:checked');
      if (!selected) return;
      answered += 1;
      const isCorrect = selected.value === question.dataset.answer;
      question.classList.add(isCorrect ? "is-correct" : "is-incorrect");
      if (isCorrect) correct += 1;
    });

    sentenceAnswers.forEach((input) => {
      input.classList.remove("is-correct", "is-incorrect");
      if (!input.value.trim()) return;
      answered += 1;
      const alternatives = input.dataset.answers.split("|").map(normalize);
      const isCorrect = alternatives.includes(normalize(input.value));
      input.classList.add(isCorrect ? "is-correct" : "is-incorrect");
      if (isCorrect) correct += 1;
    });

    const total = verbQuestions.length + sentenceAnswers.length;
    feedback.textContent =
      answered === 0
        ? "Answer a few questions first, then check your work."
        : `${correct} of ${total} practice answers correct${answered < total ? ` (${total - answered} not answered yet)` : ""}.`;
  }

  function showAnswers() {
    const verbQuestions = getChoiceQuestions();
    const sentenceAnswers = getGradedInputs();
    verbQuestions.forEach((question) => {
      const answer = question.dataset.answer;
      const input = [...question.querySelectorAll("input")].find(
        (option) => option.value === answer,
      );
      if (input) input.checked = true;
    });
    sentenceAnswers.forEach((input) => {
      const answer = input.dataset.answers.split("|")[0];
      input.value = /[.!?]$/.test(answer) ? answer : `${answer}.`;
    });
    checkAnswers();
    feedback.textContent = "Answers shown. Try Reset to practise again.";
  }

  function resetWorksheet() {
    document.querySelectorAll(".worksheet-sheet input").forEach((input) => {
      if (input.type === "radio") input.checked = false;
      else input.value = "";
      input.classList.remove("is-correct", "is-incorrect");
    });
    getChoiceQuestions().forEach((question) =>
      question.classList.remove("is-correct", "is-incorrect"),
    );
    feedback.textContent = "";
  }

  renderWorksheet();
  document
    .getElementById("checkAnswers")
    .addEventListener("click", checkAnswers);
  document.getElementById("showAnswers").addEventListener("click", showAnswers);
  document
    .getElementById("resetWorksheet")
    .addEventListener("click", resetWorksheet);
  document
    .getElementById("printWorksheet")
    .addEventListener("click", () => window.print());
})();
