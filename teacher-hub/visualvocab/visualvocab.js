(() => {
  "use strict";

  const DATA_URL = "visualvocab-data.json";
  const DICTIONARY_API = "https://api.dictionaryapi.dev/api/v2/entries/en/";
  const MAX_UNIQUE_WORDS = 36;
  const MAX_WORD_LENGTH = 40;
  const BLOCKED_TERMS = new Set([
    "arse",
    "asshole",
    "bastard",
    "bitch",
    "bullshit",
    "cock",
    "cunt",
    "dammit",
    "damn",
    "dick",
    "fag",
    "faggot",
    "fuck",
    "fucking",
    "motherfucker",
    "nigger",
    "nigga",
    "piss",
    "prick",
    "pussy",
    "shit",
    "slut",
    "twat",
    "whore",
  ]);
  const SAFE_TEXT_PATTERN = /^[\p{L}\p{M}\p{N}\s.,!?;:'’()\-–—]+$/u;
  const UNHELPFUL_DEFINITION =
    /^(senses? (relating|pertaining)|alternative (form|spelling)|obsolete|archaic|plural of|simple past|past participle|present participle|third-person)/i;
  const TONES = [
    ["#e9edff", "#6274df", "#4657bd"],
    ["#e2f6f1", "#26a58d", "#117864"],
    ["#fff0df", "#ed9f3c", "#b8731d"],
    ["#fce8ef", "#df7090", "#b24a69"],
    ["#e5f1ff", "#5c9de2", "#3672b3"],
    ["#f0eaff", "#9872de", "#7049b5"],
  ];
  const FALLBACK_WORDS = {
    the: {
      definition: "A word used for a particular person or thing.",
      partOfSpeech: "article",
      visualType: "grammar",
      emoji: "👉",
      visualLabel: "a specific one",
    },
    a: {
      definition: "One person or thing, not a particular one.",
      partOfSpeech: "article",
      visualType: "grammar",
      emoji: "🔎",
      visualLabel: "one of many",
    },
    an: {
      definition:
        "A word used before one thing that begins with a vowel sound.",
      partOfSpeech: "article",
      visualType: "grammar",
      emoji: "🔤",
      visualLabel: "one thing",
    },
    and: {
      definition: "A word that joins words or ideas together.",
      partOfSpeech: "conjunction",
      visualType: "grammar",
      emoji: "🔗",
      visualLabel: "joins ideas",
    },
    of: {
      definition: "A word that connects something to a group, place, or idea.",
      partOfSpeech: "preposition",
      visualType: "grammar",
      emoji: "🧩",
      visualLabel: "a connection",
    },
    in: {
      definition: "Inside or within a place or thing.",
      partOfSpeech: "preposition",
      visualType: "grammar",
      emoji: "📥",
      visualLabel: "inside",
    },
    on: {
      definition: "Touching or supported by a surface.",
      partOfSpeech: "preposition",
      visualType: "grammar",
      emoji: "⬆️",
      visualLabel: "on a surface",
    },
    beside: {
      definition: "At the side of; next to.",
      partOfSpeech: "preposition",
      visualType: "grammar",
      emoji: "↔️",
      visualLabel: "next to",
    },
    with: {
      definition: "Together with someone or something.",
      partOfSpeech: "preposition",
      visualType: "grammar",
      emoji: "🤝",
      visualLabel: "together",
    },
    girl: {
      definition: "A female child.",
      partOfSpeech: "noun",
      visualType: "person",
      emoji: "👧",
      imageQuery: "girl child",
    },
    frog: {
      definition:
        "A small animal with smooth skin and long back legs for jumping.",
      partOfSpeech: "noun",
      visualType: "animal",
      emoji: "🐸",
      imageQuery: "frog animal",
    },
    garden: {
      definition:
        "A place where people grow flowers, vegetables, or other plants.",
      partOfSpeech: "noun",
      visualType: "place",
      emoji: "🪴",
      imageQuery: "garden plants",
    },
    pond: {
      definition: "A small area of still water.",
      partOfSpeech: "noun",
      visualType: "nature",
      emoji: "🪷",
      imageQuery: "pond nature",
    },
    jump: {
      definition: "To push yourself off the ground and into the air.",
      partOfSpeech: "verb",
      visualType: "action",
      emoji: "🦘",
      imageQuery: "person jumping",
    },
    bright: {
      definition: "Giving or reflecting a lot of light; easy to see.",
      partOfSpeech: "adjective",
      visualType: "quality",
      emoji: "🌟",
      imageQuery: "bright light star",
    },
    under: {
      definition: "In or to a place below something else.",
      partOfSpeech: "preposition",
      visualType: "grammar",
      emoji: "⬇️",
      visualLabel: "below something",
    },
    curious: {
      definition: "Wanting to know or learn more about something.",
      partOfSpeech: "adjective",
      visualType: "feeling",
      emoji: "🧐",
      imageQuery: "curious person",
    },
    tiny: {
      definition: "Very small.",
      partOfSpeech: "adjective",
      visualType: "quality",
      emoji: "🐜",
      imageQuery: "tiny small object",
    },
    green: {
      definition: "The color of grass and many leaves.",
      partOfSpeech: "adjective",
      visualType: "color",
      emoji: "🟢",
      imageQuery: "green leaves",
    },
    discover: {
      definition: "To find or learn something for the first time.",
      partOfSpeech: "verb",
      visualType: "action",
      emoji: "🔎",
      imageQuery: "person discovering",
    },
    discovered: {
      definition: "Found or learned something for the first time.",
      partOfSpeech: "verb",
      visualType: "action",
      emoji: "🔎",
      imageQuery: "person discovering",
    },
  };

  const els = {
    sentenceTab: document.getElementById("sentence-tab"),
    wordlistTab: document.getElementById("wordlist-tab"),
    sentencePanel: document.getElementById("sentence-panel"),
    wordlistPanel: document.getElementById("wordlist-panel"),
    sentenceInput: document.getElementById("sentence-input"),
    wordlistInput: document.getElementById("wordlist-input"),
    sentenceCount: document.getElementById("character-count"),
    wordlistCount: document.getElementById("wordlist-count"),
    clearButton: document.getElementById("clear-button"),
    createButton: document.getElementById("create-button"),
    formMessage: document.getElementById("form-message"),
    results: document.getElementById("results-section"),
    resultsSummary: document.getElementById("results-summary"),
    cardGrid: document.getElementById("card-grid"),
    printButton: document.getElementById("print-button"),
    shareButton: document.getElementById("share-button"),
    toast: document.getElementById("toast"),
  };

  let activeMode = "sentence";
  let glossary = FALLBACK_WORDS;
  let toastTimer;
  const memoryCache = new Map();
  const cachePrefix = "visual-vocab-v3:";

  function readCache(key) {
    if (memoryCache.has(key)) return memoryCache.get(key);
    try {
      const value = localStorage.getItem(cachePrefix + key);
      if (!value) return null;
      const parsed = JSON.parse(value);
      memoryCache.set(key, parsed);
      return parsed;
    } catch {
      return null;
    }
  }

  function writeCache(key, value) {
    memoryCache.set(key, value);
    try {
      localStorage.setItem(cachePrefix + key, JSON.stringify(value));
    } catch {
      // The app still works when browser storage is disabled or full.
    }
  }

  async function fetchJson(url, timeoutMs = 8000) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        const error = new Error(`Request failed (${response.status})`);
        error.status = response.status;
        throw error;
      }
      return await response.json();
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function loadGlossary() {
    try {
      const response = await fetch(DATA_URL, { cache: "no-cache" });
      if (!response.ok) throw new Error("Starter glossary could not be loaded");
      const data = await response.json();
      if (data && data.words && typeof data.words === "object") {
        glossary = { ...FALLBACK_WORDS, ...data.words };
      }
    } catch {
      // The compact built-in glossary supports local previews opened as files.
    }
  }

  function setMode(mode) {
    activeMode = mode;
    const sentenceMode = mode === "sentence";
    els.sentenceTab.classList.toggle("is-active", sentenceMode);
    els.wordlistTab.classList.toggle("is-active", !sentenceMode);
    els.sentenceTab.setAttribute("aria-selected", String(sentenceMode));
    els.wordlistTab.setAttribute("aria-selected", String(!sentenceMode));
    els.sentencePanel.hidden = !sentenceMode;
    els.wordlistPanel.hidden = sentenceMode;
    els.formMessage.textContent = "";
  }

  function countWords(text) {
    return (
      text.match(
        /[\p{L}]+(?:['’][\p{L}]+)*(?:-[\p{L}]+(?:['’][\p{L}]+)*)*/gu,
      ) || []
    ).length;
  }

  function tokenize(text) {
    return (
      text.match(
        /[\p{L}]+(?:['’][\p{L}]+)*(?:-[\p{L}]+(?:['’][\p{L}]+)*)*/gu,
      ) || []
    );
  }

  function getInputIssue(text) {
    if (!SAFE_TEXT_PATTERN.test(text))
      return "Please use plain text only—links, code, and symbols aren’t supported.";

    const moderationText = text
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[0]/g, "o")
      .replace(/[1]/g, "i")
      .replace(/[3]/g, "e")
      .replace(/[4]/g, "a")
      .replace(/[5]/g, "s")
      .replace(/[7]/g, "t");

    const hasBlockedTerm = Array.from(BLOCKED_TERMS).some((term) => {
      const separatedLetters = term
        .split("")
        .map((letter) => letter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("[^a-z0-9]*");
      return new RegExp(
        `(?:^|[^a-z0-9])${separatedLetters}(?:$|[^a-z0-9])`,
      ).test(moderationText);
    });

    if (hasBlockedTerm)
      return "Please use classroom-appropriate language. Offensive language isn’t supported.";

    if (tokenize(text).some((word) => word.length > MAX_WORD_LENGTH))
      return `Please keep each word to ${MAX_WORD_LENGTH} letters or fewer.`;

    return "";
  }

  function getCurrentText() {
    return activeMode === "sentence"
      ? els.sentenceInput.value.trim()
      : els.wordlistInput.value.trim();
  }

  function getWords(text) {
    const tokens = tokenize(text);
    const unique = new Map();
    tokens.forEach((token) => {
      const key = token.toLocaleLowerCase("en");
      if (!unique.has(key)) unique.set(key, { key, word: token, count: 0 });
      unique.get(key).count += 1;
    });
    return Array.from(unique.values());
  }

  function colorFor(key) {
    let hash = 0;
    for (const char of key) hash = (hash * 31 + char.codePointAt(0)) | 0;
    return TONES[Math.abs(hash) % TONES.length];
  }

  function fallbackVisual(entry, pos) {
    if (entry && entry.emoji) return entry.emoji;
    const type = (pos || "").toLowerCase();
    if (
      /pronoun|article|determiner|preposition|conjunction|particle/.test(type)
    )
      return "🔗";
    if (/verb/.test(type)) return "⚡";
    if (/adjective/.test(type)) return "🎨";
    if (/adverb/.test(type)) return "💨";
    if (/noun/.test(type)) return "🔎";
    return "✨";
  }

  function isGrammarWord(entry, pos) {
    const type =
      `${entry?.visualType || ""} ${pos || entry?.partOfSpeech || ""}`.toLowerCase();
    return /grammar|pronoun|article|determiner|preposition|conjunction|particle/.test(
      type,
    );
  }

  function baseCandidates(word) {
    const lower = word.toLocaleLowerCase("en");
    const candidates = [lower];
    if (lower.endsWith("ies") && lower.length > 4)
      candidates.push(`${lower.slice(0, -3)}y`);
    if (lower.endsWith("ing") && lower.length > 5) {
      const stem = lower.slice(0, -3);
      candidates.push(stem, `${stem}e`);
      if (stem.length > 2 && stem.at(-1) === stem.at(-2))
        candidates.push(stem.slice(0, -1));
    }
    if (lower.endsWith("ied") && lower.length > 4)
      candidates.push(`${lower.slice(0, -3)}y`);
    if (lower.endsWith("ed") && lower.length > 4) {
      const stem = lower.slice(0, -2);
      candidates.push(stem, `${stem}e`);
      if (stem.length > 2 && stem.at(-1) === stem.at(-2))
        candidates.push(stem.slice(0, -1));
    }
    if (lower.endsWith("es") && lower.length > 4)
      candidates.push(lower.slice(0, -2), lower.slice(0, -1));
    if (lower.endsWith("s") && lower.length > 3)
      candidates.push(lower.slice(0, -1));
    return [...new Set(candidates)];
  }

  function firstLocalEntry(word) {
    for (const candidate of baseCandidates(word)) {
      if (glossary[candidate])
        return { entry: glossary[candidate], lemma: candidate };
    }
    return null;
  }

  async function lookupDictionary(word) {
    const local = firstLocalEntry(word);
    if (local)
      return { ...local.entry, lemma: local.lemma, source: "Starter glossary" };

    const cached = readCache(`dict:${word.toLowerCase()}`);
    if (cached) return cached;

    let found = null;
    for (const candidate of baseCandidates(word)) {
      try {
        const entries = await fetchJson(
          `${DICTIONARY_API}${encodeURIComponent(candidate)}`,
        );
        if (!Array.isArray(entries) || !entries.length) continue;
        const meanings = entries.flatMap((entry) => entry.meanings || []);
        const firstMeaning = meanings.find((item) =>
          item.definitions?.some((def) => def.definition),
        );
        const choices = (firstMeaning?.definitions || [])
          .filter((def) => def.definition)
          .map((def) => ({
            meaning: firstMeaning,
            definition: def.definition,
          }));
        const choice =
          choices.find((c) => !UNHELPFUL_DEFINITION.test(c.definition)) ||
          choices[0];
        const meaning = choice?.meaning;
        const definition = choice?.definition;
        if (definition) {
          const firstSentence = definition
            .replace(/\s+/g, " ")
            .trim()
            .split(/(?<=[.!?])\s+/)[0];
          const shortDefinition =
            firstSentence.length > 150
              ? `${firstSentence.slice(0, 147).replace(/\s+\S*$/, "")}…`
              : firstSentence;
          found = {
            definition: shortDefinition,
            partOfSpeech: meaning.partOfSpeech || "word",
            visualType: "word",
            lemma: candidate,
            source: "Dictionary API",
            sourceUrls: entries.flatMap((entry) => entry.sourceUrls || []),
          };
          break;
        }
      } catch (error) {
        if (error?.status === 404) continue;
        // A network failure or timeout won't improve by trying more spellings.
        break;
      }
    }

    if (!found) {
      found = {
        definition:
          "A word from your text. We couldn’t find a short definition for it yet.",
        partOfSpeech: "word",
        visualType: "word",
        lemma: word.toLowerCase(),
        source: "Not found",
      };
    }
    if (found) writeCache(`dict:${word.toLowerCase()}`, found);
    return found;
  }

  function makeCard(item, index, sentence) {
    const tone = colorFor(item.key);
    const card = document.createElement("article");
    card.className = "vocab-card";
    card.style.animationDelay = `${Math.min(index, 12) * 35}ms`;
    card.style.setProperty("--tone-light", tone[0]);
    card.style.setProperty("--tone", tone[1]);
    card.style.setProperty("--tone-dark", tone[2]);
    card.dataset.word = item.key;

    const visual = document.createElement("div");
    visual.className = "visual";
    const visualLabel = document.createElement("span");
    visualLabel.className = "visual-label";
    visualLabel.textContent = "Finding a picture…";
    const emoji = document.createElement("span");
    emoji.className = "visual-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = fallbackVisual(
      glossary[item.key],
      glossary[item.key]?.partOfSpeech,
    );
    const imageSearch = document.createElement("a");
    imageSearch.className = "visual-search-link";
    imageSearch.hidden = true;
    imageSearch.target = "_blank";
    imageSearch.rel = "noopener noreferrer";
    imageSearch.textContent = "Browse image options";
    visual.append(visualLabel, emoji, imageSearch);

    const body = document.createElement("div");
    body.className = "card-body";
    const topline = document.createElement("div");
    topline.className = "card-topline";
    const title = document.createElement("h3");
    title.className = "word-title";
    title.textContent = item.word;
    const pos = document.createElement("span");
    pos.className = "part-of-speech";
    pos.textContent = "word";
    topline.append(title, pos);

    const definition = document.createElement("p");
    definition.className = "definition card-loading";
    definition.textContent = "Finding a simple meaning…";
    const example = document.createElement("p");
    example.className = "example";
    if (sentence) {
      appendHighlightedText(example, sentence, item.word);
    } else {
      example.textContent = `Word to practice: ${item.word}.`;
    }

    const footer = document.createElement("div");
    footer.className = "card-footer";
    const count = document.createElement("span");
    count.textContent =
      item.count > 1 ? `Appears ${item.count} times` : "One word card";
    const source = document.createElement("a");
    source.className = "meaning-source";
    source.hidden = true;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.textContent = "Meaning source";
    const speak = document.createElement("button");
    speak.type = "button";
    speak.textContent = "🔊 Hear word";
    speak.setAttribute("aria-label", `Hear ${item.word} pronounced`);
    speak.addEventListener("click", () => speakWord(item.word));
    footer.append(count, source, speak);
    body.append(topline, definition, example, footer);
    card.append(visual, body);
    return {
      card,
      visual,
      visualLabel,
      emoji,
      imageSearch,
      pos,
      definition,
      source,
      item,
    };
  }

  function appendHighlightedText(element, sentence, word) {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matcher = new RegExp(
      `(?<![\\p{L}\\p{N}'’-])(${escaped})(?![\\p{L}\\p{N}'’-])`,
      "giu",
    );
    let cursor = 0;
    let match;
    while ((match = matcher.exec(sentence)) !== null) {
      element.append(
        document.createTextNode(sentence.slice(cursor, match.index)),
      );
      const mark = document.createElement("mark");
      mark.textContent = match[0];
      element.append(mark);
      cursor = match.index + match[0].length;
    }
    element.append(document.createTextNode(sentence.slice(cursor)));
  }

  async function enrichCard(cardParts) {
    const { item } = cardParts;
    const local = firstLocalEntry(item.word);
    const entry = await lookupDictionary(item.word);
    item.entry = local?.entry || entry;
    const pos = entry.partOfSpeech || item.entry.partOfSpeech || "word";
    cardParts.pos.textContent = pos;
    cardParts.definition.textContent =
      entry.definition || "No short definition found yet.";
    cardParts.definition.classList.remove("card-loading");
    cardParts.definition.title = `Meaning source: ${entry.source || "Starter glossary"}`;
    const sourceUrl = entry.sourceUrls?.find((url) => /^https:\/\//i.test(url));
    if (sourceUrl) {
      cardParts.source.href = sourceUrl;
      cardParts.source.textContent = "Wiktionary source";
      cardParts.source.hidden = false;
    }

    const art = window.VisualVocabArt?.create(
      local?.lemma || entry.lemma || item.key,
    );
    if (art) {
      cardParts.visualLabel.textContent = art.label;
      cardParts.emoji.classList.add("has-art");
      cardParts.emoji.replaceChildren(art.svg);
      return;
    }

    if (isGrammarWord(item.entry, pos)) {
      cardParts.visualLabel.textContent =
        item.entry.visualLabel || "Grammar in context";
      cardParts.emoji.textContent = fallbackVisual(item.entry, pos);
      return;
    }

    if (item.entry.emoji) {
      cardParts.visualLabel.textContent =
        item.entry.visualLabel || "Visual word cue";
      cardParts.emoji.textContent = fallbackVisual(item.entry, pos);
      return;
    }

    cardParts.emoji.textContent = fallbackVisual(item.entry, pos);
    cardParts.visualLabel.textContent =
      item.entry.visualLabel || "Visual word cue";
    const searchTerm = item.entry.imageQuery || item.word;
    const searchUrl = new URL("https://commons.wikimedia.org/w/index.php");
    searchUrl.search = new URLSearchParams({
      search: searchTerm,
      title: "Special:MediaSearch",
      type: "image",
    }).toString();
    cardParts.imageSearch.href = searchUrl.toString();
    cardParts.imageSearch.setAttribute(
      "aria-label",
      `Browse images for ${item.word} on Wikimedia Commons; check each image's license and attribution`,
    );
    cardParts.imageSearch.hidden = false;
  }

  async function runQueue(tasks, concurrency) {
    let next = 0;
    const workers = Array.from(
      { length: Math.min(concurrency, tasks.length) },
      async () => {
        while (next < tasks.length) {
          const index = next++;
          try {
            await tasks[index]();
          } catch {
            /* Each card retains its visual/definition fallback. */
          }
        }
      },
    );
    await Promise.all(workers);
  }

  async function createCards() {
    const text = getCurrentText();
    els.formMessage.textContent = "";
    if (!text) {
      els.formMessage.textContent =
        "Add a sentence or a few English words to get started.";
      return;
    }
    const inputIssue = getInputIssue(text);
    if (inputIssue) {
      els.cardGrid.replaceChildren();
      els.results.hidden = true;
      els.formMessage.textContent = inputIssue;
      return;
    }
    const words = getWords(text);
    if (!words.length) {
      els.formMessage.textContent =
        "Add a sentence or a few English words to get started.";
      return;
    }
    if (words.length > MAX_UNIQUE_WORDS) {
      els.formMessage.textContent = `That text has ${words.length} different words. Please shorten it to ${MAX_UNIQUE_WORDS} or fewer so the cards can load quickly.`;
      return;
    }

    els.cardGrid.replaceChildren();
    els.results.hidden = false;
    els.resultsSummary.textContent = `${words.length} different ${words.length === 1 ? "word" : "words"}${activeMode === "sentence" ? ` from ${countWords(text)} total words` : " in your list"}.`;
    const cards = words.map((item, index) => {
      const parts = makeCard(
        item,
        index,
        activeMode === "sentence" ? text : "",
      );
      els.cardGrid.append(parts.card);
      return () => enrichCard(parts);
    });
    els.createButton.disabled = true;
    els.createButton.innerHTML =
      '<span aria-hidden="true">◌</span> Making cards…';
    els.results.scrollIntoView({ behavior: "smooth", block: "start" });
    await runQueue(cards, 3);
    els.createButton.disabled = false;
    els.createButton.innerHTML =
      '<span aria-hidden="true">✦</span> Create my cards <span aria-hidden="true">→</span>';
  }

  function speakWord(word) {
    if (!("speechSynthesis" in window)) {
      showToast("Text-to-speech is not available in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(
      () => els.toast.classList.remove("is-visible"),
      2800,
    );
  }

  async function shareCards() {
    const text =
      activeMode === "sentence"
        ? els.sentenceInput.value.trim()
        : els.wordlistInput.value.trim();
    if (!text) {
      showToast("Add text and create cards before sharing.");
      return;
    }
    const inputIssue = getInputIssue(text);
    if (inputIssue) {
      showToast(inputIssue);
      return;
    }
    const url = new URL(window.location.href);
    url.search = new URLSearchParams({ mode: activeMode, text }).toString();
    try {
      await navigator.clipboard.writeText(url.toString());
      showToast("Share link copied. The link includes your text.");
    } catch {
      window.prompt("Copy this Visual Vocab link:", url.toString());
    }
  }

  function updateCharacterCounts() {
    els.sentenceCount.textContent = `${els.sentenceInput.value.length} / 600`;
    els.wordlistCount.textContent = `${els.wordlistInput.value.length} / 600`;
  }

  function loadSharedInput() {
    const params = new URLSearchParams(window.location.search);
    const text = params.get("text");
    const mode = params.get("mode");
    if (text) {
      if (mode === "wordlist") {
        els.wordlistInput.value = text.slice(0, 600);
        setMode("wordlist");
      } else {
        els.sentenceInput.value = text.slice(0, 600);
        setMode("sentence");
      }
    }
    updateCharacterCounts();
  }

  async function init() {
    els.sentenceTab.addEventListener("click", () => setMode("sentence"));
    els.wordlistTab.addEventListener("click", () => setMode("wordlist"));
    els.sentenceInput.addEventListener("input", updateCharacterCounts);
    els.wordlistInput.addEventListener("input", updateCharacterCounts);
    els.createButton.addEventListener("click", createCards);
    els.clearButton.addEventListener("click", () => {
      if (activeMode === "sentence") els.sentenceInput.value = "";
      else els.wordlistInput.value = "";
      updateCharacterCounts();
      els.formMessage.textContent = "";
      (activeMode === "sentence"
        ? els.sentenceInput
        : els.wordlistInput
      ).focus();
    });
    els.printButton.addEventListener("click", () => window.print());
    els.shareButton.addEventListener("click", shareCards);
    [els.sentenceInput, els.wordlistInput].forEach((input) =>
      input.addEventListener("keydown", (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === "Enter")
          createCards();
      }),
    );
    loadSharedInput();
    await loadGlossary();
    createCards();
  }

  init();
})();
