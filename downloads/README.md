# Downloads library

The downloads pillar page is at `downloads/index.html`. Its worksheet and flashcard cards are generated from `js/worksheets-data.js`, so adding a catalog entry does not require editing the page markup.

## Add a worksheet

1. Add a record to `window.ESL_WORKSHEETS` in `js/worksheets-data.js`. Each entry supplies catalog metadata, a unique `worksheetId`, a small `preview` list, and the worksheet `content` used by the shared renderer.
2. Keep the visual layout shared in `downloads/worksheets/worksheet.html` and `downloads/worksheets/worksheet.css`. Use the same content structure (`choice`, `build`, `personal`, and `challenge`) so new pages match the existing collection automatically.
3. Use a unique `id` and `worksheetId`; choose a CEFR key (`pre-a1`, `a1`, `a2`, `b1`, `b2`, `c1`, or `c2`) and supported skills (`grammar`, `vocabulary`, `reading`, `writing`, `listening`, `speaking`, `phonics`, `exam-preparation`). The catalog path format is `worksheets/worksheet.html?worksheet=<worksheetId>`.
4. Add an optional short reading passage in `content.reading`. Keep each page concise enough to print on one A4 page. Use Three.js only for a worksheet that genuinely needs interactive 3D; the shared template uses HTML, CSS, SVG, and JavaScript.
5. Test search and filters, answer checking, answer reveal/reset, mobile layout, and A4 print preview.

Each worksheet record uses `title`, `description`, `level`, `skills`, `topics`, `ageGroups`, `pages`, `preview`, `file`, `worksheetId`, and a nested `content` object. Use short, useful tags because the same metadata powers search and filters.

## Add printable flashcards

1. Create a standalone HTML file in `downloads/flashcards/` and use the shared `flashcards.css` and `flashcards.js` files. Include a print button, a route back to Downloads, and print styles that keep all cards on the intended page size.
2. Add a catalog record to `window.ESL_WORKSHEETS` with a unique `id`, `format: "flashcards"`, `cardCount`, three short `preview` words, supported level and skill metadata, and a `file` path such as `flashcards/everyday-actions.html`.
3. Use simple learner-friendly meanings and example sentences. Check the screen layout, the print preview, and the new card's resource-type and vocabulary filters.

## Add speaking cards

1. Create a standalone printable HTML page in `downloads/speaking-cards/` and use `speaking-cards.css` and `speaking-cards.js`. Include a print button, a route back to Downloads, clear level labeling, and accessible prompts with useful follow-up questions.
2. Keep the print layout sized for A4 and verify that the cards remain legible and avoid awkward page breaks. The current packs use 12 cards each and are aimed at A1 everyday conversation, A2 past experiences, and B1 opinions/discussion.
3. Add a catalog record with a unique `id`, `format: "speaking-cards"`, `cardCount`, three short prompt samples in `preview`, supported level and speaking skill metadata, topics, age groups, and a `file` path such as `speaking-cards/everyday-conversation.html`.
4. Check the speaking-cards resource-type filter, search, mobile layout, and A4 print preview after updating a resource.
