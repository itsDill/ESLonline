(() => {
  "use strict";

  const worksheetLevels = new Set([
    "pre-a1",
    "a1",
    "a2",
    "b1",
    "b2",
    "c1",
    "c2",
  ]);
  const downloads = (
    Array.isArray(window.ESL_WORKSHEETS) ? window.ESL_WORKSHEETS : []
  ).filter(
    (worksheet) =>
      worksheet &&
      typeof worksheet.id === "string" &&
      typeof worksheet.title === "string" &&
      typeof worksheet.description === "string" &&
      worksheetLevels.has(worksheet.level) &&
      Array.isArray(worksheet.skills) &&
      worksheet.skills.length > 0 &&
      typeof worksheet.file === "string" &&
      /^(worksheets|flashcards|speaking-cards)\//.test(worksheet.file) &&
      !worksheet.file.split(/[?#]/, 1)[0].split("/").includes("..") &&
      /\.(pdf|html)$/i.test(worksheet.file.split(/[?#]/, 1)[0]),
  );
  const form = document.getElementById("worksheetFilters");
  const searchForm = document.getElementById("worksheetSearchForm");
  const searchInput = document.getElementById("worksheetSearch");
  const levelFilter = document.getElementById("levelFilter");
  const skillFilter = document.getElementById("skillFilter");
  const resourceTypeFilter = document.getElementById("resourceTypeFilter");
  const grid = document.getElementById("worksheetGrid");
  const resultCount = document.getElementById("worksheetResultCount");
  const emptyState = document.getElementById("emptyState");
  const emptyTitle = document.getElementById("emptyStateTitle");
  const emptyMessage = document.getElementById("emptyStateMessage");
  const clearButton = document.getElementById("clearFilters");
  const levelNames = {
    "pre-a1": "Pre-A1",
    a1: "A1",
    a2: "A2",
    b1: "B1",
    b2: "B2",
    c1: "C1",
    c2: "C2",
  };
  const skillNames = {
    grammar: "Grammar",
    vocabulary: "Vocabulary",
    reading: "Reading",
    writing: "Writing",
    listening: "Listening",
    speaking: "Speaking",
    phonics: "Phonics",
    "exam-preparation": "Exam preparation",
  };

  function searchableText(worksheet) {
    return [
      worksheet.title,
      worksheet.description,
      worksheet.level,
      worksheet.format,
      ...(worksheet.skills || []),
      ...(worksheet.topics || []),
      ...(worksheet.ageGroups || []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase();
  }

  function createTag(text, className) {
    const tag = document.createElement("span");
    tag.className = className;
    tag.textContent = text;
    return tag;
  }

  function createWorksheetCard(worksheet) {
    const card = document.createElement("article");
    const isFlashcardSet = worksheet.format === "flashcards";
    const isSpeakingCardSet = worksheet.format === "speaking-cards";
    const isCardSet = isFlashcardSet || isSpeakingCardSet;
    card.className = `worksheet-card${isFlashcardSet ? " worksheet-card--flashcards" : ""}${isSpeakingCardSet ? " worksheet-card--speaking-cards" : ""}`;

    const filePath = worksheet.file.split(/[?#]/, 1)[0];
    const isHtmlWorksheet = /\.html$/i.test(filePath);
    const preview = document.createElement("div");
    preview.className = "worksheet-card-preview";
    preview.setAttribute("aria-hidden", "true");
    const page = document.createElement("div");
    page.className = "worksheet-card-page";
    const pageHeader = document.createElement("div");
    pageHeader.className = "worksheet-card-page-header";
    pageHeader.append(
      createTag("E", "worksheet-card-page-mark"),
      createTag(
        `${(levelNames[worksheet.level] || worksheet.level).toUpperCase()} · ${isFlashcardSet ? "FLASHCARDS" : isSpeakingCardSet ? "SPEAKING" : (worksheet.skills[0] || "English").toUpperCase()}`,
        "worksheet-card-page-level",
      ),
    );
    const pageTitle = document.createElement("strong");
    pageTitle.className = "worksheet-card-page-title";
    pageTitle.textContent = worksheet.title;
    page.append(pageHeader, pageTitle);
    if (isCardSet) {
      const sampleCards = document.createElement("div");
      sampleCards.className = `worksheet-card-flashcard-samples${isSpeakingCardSet ? " worksheet-card-speaking-samples" : ""}`;
      (worksheet.preview || []).slice(0, 3).forEach((word, index) => {
        const sample = document.createElement("span");
        sample.className = `worksheet-card-flashcard-sample${isSpeakingCardSet ? " worksheet-card-speaking-sample" : ""}`;
        sample.append(
          createTag(String(index + 1).padStart(2, "0"), "sample-number"),
          document.createTextNode(word),
        );
        sampleCards.append(sample);
      });
      const cardCount = document.createElement("div");
      cardCount.className = `worksheet-card-flashcard-count${isSpeakingCardSet ? " worksheet-card-speaking-count" : ""}`;
      cardCount.append(
        createTag("", "fa-solid fa-scissors"),
        document.createTextNode(
          `${worksheet.cardCount || 0} printable cards · ${isSpeakingCardSet ? "ask, answer, and follow up" : "cut out and review"}`,
        ),
      );
      page.append(sampleCards, cardCount);
    } else {
      const pageSections = document.createElement("div");
      pageSections.className = "worksheet-card-page-sections";
      (worksheet.preview || ["Practice", "Build a sentence", "Write about it"])
        .slice(0, 3)
        .forEach((label, index) => {
          const row = document.createElement("div");
          row.className = "worksheet-card-page-section";
          row.append(
            createTag(
              String(index + 1).padStart(2, "0"),
              "worksheet-card-page-number",
            ),
            createTag(label, "worksheet-card-page-task"),
          );
          pageSections.append(row);
        });
      const writing = document.createElement("div");
      writing.className = "worksheet-card-page-writing";
      page.append(pageSections, writing);
    }
    preview.append(page);

    const content = document.createElement("div");
    content.className = "worksheet-card-content";

    const tags = document.createElement("div");
    tags.className = "worksheet-tags";
    tags.append(
      createTag(
        levelNames[worksheet.level] || worksheet.level,
        "worksheet-tag worksheet-level",
      ),
    );
    if (isFlashcardSet) {
      tags.append(createTag("Flashcards", "worksheet-tag worksheet-format"));
    } else if (isSpeakingCardSet) {
      tags.append(
        createTag(
          "Speaking cards",
          "worksheet-tag worksheet-format worksheet-format--speaking",
        ),
      );
    }
    (worksheet.skills || []).forEach((skill) => {
      tags.append(
        createTag(skillNames[skill] || skill, "worksheet-tag worksheet-skill"),
      );
    });

    const title = document.createElement("h3");
    title.textContent = worksheet.title;
    const description = document.createElement("p");
    description.textContent = worksheet.description;

    const details = document.createElement("p");
    details.className = "worksheet-details";
    const detailsText = [];
    if (Number.isFinite(worksheet.pages) && worksheet.pages > 0) {
      detailsText.push(
        `${worksheet.pages} ${worksheet.pages === 1 ? "page" : "pages"}`,
      );
    }
    if (Number.isFinite(worksheet.cardCount) && worksheet.cardCount > 0) {
      detailsText.push(`${worksheet.cardCount} cards`);
    }
    if (Array.isArray(worksheet.ageGroups) && worksheet.ageGroups.length) {
      detailsText.push(worksheet.ageGroups.join(", "));
    }
    details.textContent = detailsText.join(" · ");

    const download = document.createElement("a");
    download.className = "worksheet-download";
    download.href = worksheet.file;
    if (isHtmlWorksheet) {
      download.target = "_blank";
      download.rel = "noopener";
      download.innerHTML = `<i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i><span>${isFlashcardSet ? "Open flashcards" : isSpeakingCardSet ? "Open speaking cards" : "Open worksheet"}</span>`;
    } else {
      download.setAttribute("download", "");
      download.innerHTML =
        '<i class="fas fa-download" aria-hidden="true"></i><span>Download PDF</span>';
    }

    content.append(tags, title, description);
    if (detailsText.length) content.append(details);
    card.append(preview, content, download);
    return card;
  }

  function render() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const level = levelFilter.value;
    const skill = skillFilter.value;
    const resourceType = resourceTypeFilter.value;
    const filtered = downloads.filter((worksheet) => {
      const levelMatches = level === "all" || worksheet.level === level;
      const skillMatches =
        skill === "all" || (worksheet.skills || []).includes(skill);
      const typeMatches =
        resourceType === "all" ||
        (resourceType === "worksheets"
          ? !worksheet.format
          : worksheet.format === resourceType);
      const queryMatches = !query || searchableText(worksheet).includes(query);
      return levelMatches && skillMatches && typeMatches && queryMatches;
    });

    grid.replaceChildren(...filtered.map(createWorksheetCard));
    const previewGrid = document.getElementById("worksheetPreviewGrid");
    if (previewGrid) {
      previewGrid.replaceChildren(...filtered.map(createWorksheetCard));
    }
    resultCount.textContent = `Showing ${filtered.length} of ${downloads.length} downloads`;
    emptyState.hidden = filtered.length !== 0;

    if (downloads.length === 0) {
      emptyTitle.textContent = "Downloads are on the way";
      emptyMessage.textContent =
        "We’re preparing printable English resources. Check back soon as the library grows.";
    } else if (filtered.length === 0) {
      emptyTitle.textContent = "No downloads match those filters";
      emptyMessage.textContent =
        "Try another level, skill, or search term, or clear the filters to see the full library.";
    }
  }

  function clearFilters() {
    searchInput.value = "";
    levelFilter.value = "all";
    skillFilter.value = "all";
    resourceTypeFilter.value = "all";
    render();
  }

  const requestedType = new URLSearchParams(window.location.search).get("type");
  if (["worksheets", "flashcards", "speaking-cards"].includes(requestedType)) {
    resourceTypeFilter.value = requestedType;
  }

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    render();
  });
  searchInput.addEventListener("input", render);
  form.addEventListener("change", render);
  clearButton.addEventListener("click", clearFilters);
  render();
})();
