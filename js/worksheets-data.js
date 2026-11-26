/*
 * Downloads catalog and worksheet page content.
 * Keep each id unique. Worksheet records use the shared worksheet template;
 * flashcard records point to standalone printable pages under downloads/flashcards/.
 */
window.ESL_WORKSHEETS = [
  {
    id: "a1-present-simple-everyday-routines",
    worksheetId: "a1-present-simple-everyday-routines",
    title: "Present Simple: Everyday Routines",
    description:
      "Choose present-simple verbs, build routine sentences, and write about your day.",
    level: "a1",
    skills: ["grammar", "writing"],
    topics: ["present simple", "daily routines", "third-person -s"],
    ageGroups: ["young learners", "teens", "adults"],
    pages: 1,
    preview: [
      "Choose the correct verb",
      "Put words in order",
      "Write about routines",
    ],
    file: "worksheets/worksheet.html?worksheet=a1-present-simple-everyday-routines",
    content: {
      eyebrow: "PRESENT SIMPLE",
      subtitle: "Choose, build, and write sentences about everyday life.",
      tip: "I / you / we / they + verb · he / she + verb + -s or -es",
      choice: {
        title: "Choose the correct verb",
        instruction: "Circle or tap the verb that completes each sentence.",
        items: [
          {
            prompt: "I ___ up at seven o’clock.",
            options: ["get", "gets"],
            answer: "get",
          },
          {
            prompt: "My brother ___ breakfast at home.",
            options: ["eat", "eats"],
            answer: "eats",
          },
          {
            prompt: "We ___ to school together.",
            options: ["walk", "walks"],
            answer: "walk",
          },
          {
            prompt: "She ___ her homework after school.",
            options: ["do", "does"],
            answer: "does",
          },
          {
            prompt: "They ___ a film on Friday.",
            options: ["watch", "watches"],
            answer: "watch",
          },
          {
            prompt: "Maya ___ English every day.",
            options: ["study", "studies"],
            answer: "studies",
          },
        ],
      },
      build: {
        title: "Put the words in order",
        instruction: "Write one sentence using all the words.",
        items: [
          {
            prompt: "every day / I / the bus / take",
            answers: ["I take the bus every day", "Every day I take the bus"],
          },
          {
            prompt: "at eight / starts / school",
            answers: ["School starts at eight"],
          },
          {
            prompt: "at night / reads / Dad / a book",
            answers: ["Dad reads a book at night", "At night Dad reads a book"],
          },
        ],
      },
      personal: {
        title: "Write about you",
        instruction: "Finish the sentences with your own ideas.",
        prompts: ["I get up at", "After school, I", "Before bed, I"],
      },
      challenge: {
        title: "Write about someone else",
        instruction: "Use he or she. Remember the verb ending.",
        prompts: [
          "My friend’s name is",
          "He / She gets up at",
          "After school, he / she",
        ],
      },
    },
  },
  {
    id: "a1-weekday-sentence-builder",
    worksheetId: "a1-weekday-sentence-builder",
    title: "My School Day: Sentence Builder",
    description:
      "Practise present-simple word order with a familiar school-day theme.",
    level: "a1",
    skills: ["grammar", "writing"],
    topics: ["school day", "present simple", "sentence order"],
    ageGroups: ["young learners", "teens"],
    pages: 1,
    preview: [
      "Choose the correct verb",
      "Build school sentences",
      "Write about school",
    ],
    file: "worksheets/worksheet.html?worksheet=a1-weekday-sentence-builder",
    content: {
      eyebrow: "PRESENT SIMPLE · WORD ORDER",
      subtitle: "Build clear sentences about a busy school day.",
      tip: "A sentence usually starts with a subject: I, we, he, she, or a name.",
      choice: {
        title: "Choose the correct verb",
        instruction: "Look at the subject. Choose the verb that agrees.",
        items: [
          {
            prompt: "Our first lesson ___ at nine.",
            options: ["start", "starts"],
            answer: "starts",
          },
          {
            prompt: "We ___ English in the morning.",
            options: ["study", "studies"],
            answer: "study",
          },
          {
            prompt: "My teacher ___ on the board.",
            options: ["write", "writes"],
            answer: "writes",
          },
          {
            prompt: "I ___ lunch with my friends.",
            options: ["eat", "eats"],
            answer: "eat",
          },
          {
            prompt: "Ben ___ home at three.",
            options: ["go", "goes"],
            answer: "goes",
          },
          {
            prompt: "The students ___ their books.",
            options: ["open", "opens"],
            answer: "open",
          },
        ],
      },
      build: {
        title: "Build the sentences",
        instruction: "Put the words in a natural order.",
        items: [
          {
            prompt: "at nine / our lessons / start",
            answers: ["Our lessons start at nine"],
          },
          {
            prompt: "with my friends / I / eat lunch",
            answers: ["I eat lunch with my friends"],
          },
          {
            prompt: "after school / plays / Sam / football",
            answers: ["Sam plays football after school"],
          },
        ],
      },
      personal: {
        title: "Write about your school day",
        instruction: "Complete each sentence with your own information.",
        prompts: ["My school starts at", "At lunch, I", "After school, I"],
      },
      challenge: {
        title: "Add one more detail",
        instruction: "Write about a classmate. Use he or she.",
        prompts: ["My classmate is", "He / She likes", "He / She goes home at"],
      },
    },
  },
  {
    id: "a1-day-with-mia-reading",
    worksheetId: "a1-day-with-mia-reading",
    title: "A Day with Mia: Reading & Routines",
    description:
      "Read a short routine, check understanding, and put Mia’s activities in order.",
    level: "a1",
    skills: ["reading", "grammar", "writing"],
    topics: ["reading comprehension", "daily routines", "present simple"],
    ageGroups: ["young learners", "teens"],
    pages: 1,
    preview: ["Read about Mia", "Check the details", "Sequence her day"],
    file: "worksheets/worksheet.html?worksheet=a1-day-with-mia-reading",
    content: {
      eyebrow: "READ · ORDER · WRITE",
      subtitle: "Read about Mia’s day, then show what happens first and next.",
      reading:
        "Mia gets up at seven. She eats breakfast with her family. She goes to school at eight. After school, she plays basketball with her friends. In the evening, Mia does her homework. She reads a book before she goes to bed at nine.",
      tip: "Mia gets up. She goes to school. Add -s or -es with he, she, and it.",
      choice: {
        title: "Check the story",
        instruction: "Choose the answer that matches Mia’s routine.",
        items: [
          {
            prompt: "What time does Mia get up?",
            options: ["At seven", "At eight"],
            answer: "At seven",
          },
          {
            prompt: "Who eats breakfast with Mia?",
            options: ["Her family", "Her teacher"],
            answer: "Her family",
          },
          {
            prompt: "When does Mia go to school?",
            options: ["At eight", "At nine"],
            answer: "At eight",
          },
          {
            prompt: "What does Mia play after school?",
            options: ["Basketball", "Tennis"],
            answer: "Basketball",
          },
          {
            prompt: "When does Mia read?",
            options: ["Before bed", "At breakfast"],
            answer: "Before bed",
          },
          {
            prompt: "Is the story about a weekday routine?",
            options: ["Yes", "No"],
            answer: "Yes",
          },
        ],
      },
      build: {
        title: "Put Mia’s day in order",
        instruction: "Write 1–3 to show the order of these three events.",
        items: [
          { prompt: "She goes to school.", answers: ["2", "2."] },
          { prompt: "She gets up.", answers: ["1", "1."] },
          { prompt: "She reads before bed.", answers: ["3", "3."] },
        ],
      },
      personal: {
        title: "What about you?",
        instruction: "Write about parts of your day.",
        prompts: ["I get up at", "After school, I", "Before bed, I"],
      },
      challenge: {
        title: "Compare your routine",
        instruction: "Write about one person you know.",
        prompts: [
          "My friend gets up at",
          "After school, he / she",
          "Before bed, he / she",
        ],
      },
    },
  },
  {
    id: "a1-routine-detective",
    worksheetId: "a1-routine-detective",
    title: "Routine Detective: Find the Mistakes",
    description:
      "Find and correct present-simple mistakes in a short routine mystery.",
    level: "a1",
    skills: ["grammar", "writing"],
    topics: ["error correction", "present simple", "third-person -s"],
    ageGroups: ["young learners", "teens"],
    pages: 1,
    preview: [
      "Read Leo’s case",
      "Find five verb clues",
      "Write the corrections",
    ],
    file: "worksheets/worksheet.html?worksheet=a1-routine-detective",
    content: {
      eyebrow: "GRAMMAR MISSION",
      subtitle: "Read Leo’s routine, spot the clues, and repair the sentences.",
      reading:
        "CASE FILE: Leo get up at seven. He eat breakfast with his sister. They walks to school together. At lunch, Leo drink milk. After school, he do his homework. At night, he watches TV.",
      tip: "He / she + verb + -s · I / you / we / they + base verb",
      choice: {
        title: "Choose the correct clue",
        instruction: "Select the correct verb to repair each sentence.",
        items: [
          {
            prompt: "Leo ___ up at seven.",
            options: ["get", "gets"],
            answer: "gets",
          },
          {
            prompt: "He ___ breakfast.",
            options: ["eat", "eats"],
            answer: "eats",
          },
          {
            prompt: "They ___ to school.",
            options: ["walk", "walks"],
            answer: "walk",
          },
          {
            prompt: "Leo ___ milk.",
            options: ["drink", "drinks"],
            answer: "drinks",
          },
          {
            prompt: "He ___ his homework.",
            options: ["do", "does"],
            answer: "does",
          },
          {
            prompt: "At night, he ___ TV.",
            options: ["watch", "watches"],
            answer: "watches",
          },
        ],
      },
      build: {
        title: "Rewrite the corrected sentences",
        instruction: "Use the correct verb form in each sentence.",
        items: [
          { prompt: "Leo get up at seven.", answers: ["Leo gets up at seven"] },
          { prompt: "They walks to school.", answers: ["They walk to school"] },
          { prompt: "He do his homework.", answers: ["He does his homework"] },
        ],
      },
      personal: {
        title: "Write about your routine",
        instruction: "Write three true sentences about your day.",
        prompts: ["In the morning, I", "At lunchtime, I", "In the evening, I"],
      },
      challenge: {
        title: "Make a new case file",
        instruction: "Write about a friend. Use he or she.",
        prompts: ["My friend is", "He / She eats", "After school, he / she"],
      },
    },
  },
  {
    id: "a1-classroom-there-is-are",
    worksheetId: "a1-classroom-there-is-are",
    title: "My Classroom: There Is / There Are",
    description:
      "Practise there is and there are with familiar classroom objects.",
    level: "a1",
    skills: ["grammar", "vocabulary"],
    topics: ["there is", "there are", "classroom objects"],
    ageGroups: ["young learners", "teens"],
    pages: 1,
    preview: [
      "Choose is or are",
      "Describe the classroom",
      "Write about your class",
    ],
    file: "worksheets/worksheet.html?worksheet=a1-classroom-there-is-are",
    content: {
      eyebrow: "THERE IS · THERE ARE",
      subtitle: "Look around the classroom and describe what you can see.",
      tip: "There is + one thing · There are + two or more things",
      choice: {
        title: "Choose is or are",
        instruction: "Check if the noun is singular or plural.",
        items: [
          {
            prompt: "There ___ a clock on the wall.",
            options: ["is", "are"],
            answer: "is",
          },
          {
            prompt: "There ___ twenty desks.",
            options: ["is", "are"],
            answer: "are",
          },
          {
            prompt: "There ___ an eraser in my bag.",
            options: ["is", "are"],
            answer: "is",
          },
          {
            prompt: "There ___ three windows.",
            options: ["is", "are"],
            answer: "are",
          },
          {
            prompt: "There ___ a map near the door.",
            options: ["is", "are"],
            answer: "is",
          },
          {
            prompt: "There ___ books on the shelf.",
            options: ["is", "are"],
            answer: "are",
          },
        ],
      },
      build: {
        title: "Build classroom sentences",
        instruction: "Put the words in order. Remember there is / there are.",
        items: [
          {
            prompt: "a board / there / is / the wall / on",
            answers: ["There is a board on the wall"],
          },
          {
            prompt: "four chairs / are / there",
            answers: ["There are four chairs"],
          },
          {
            prompt: "a pencil / there / is / the desk / under",
            answers: ["There is a pencil under the desk"],
          },
        ],
      },
      personal: {
        title: "Describe your classroom",
        instruction: "Finish each sentence with something you can see.",
        prompts: ["There is a", "There are", "There is a"],
      },
      challenge: {
        title: "Describe another room",
        instruction: "Choose a room at home and write about it.",
        prompts: ["In my room, there is", "There are", "There is also"],
      },
    },
  },
  {
    id: "a1-family-have-got",
    worksheetId: "a1-family-have-got",
    title: "My Family: Have Got",
    description:
      "Use have got and has got to talk about family members and pets.",
    level: "a1",
    skills: ["grammar", "vocabulary", "writing"],
    topics: ["have got", "has got", "family"],
    ageGroups: ["young learners", "teens"],
    pages: 1,
    preview: [
      "Choose have or has",
      "Build family sentences",
      "Write about family",
    ],
    file: "worksheets/worksheet.html?worksheet=a1-family-have-got",
    content: {
      eyebrow: "HAVE GOT · HAS GOT",
      subtitle: "Practise talking about your family, friends, and pets.",
      tip: "I / you / we / they have got · he / she has got",
      choice: {
        title: "Choose have got or has got",
        instruction: "Look at the subject before you choose.",
        items: [
          {
            prompt: "I ___ a little sister.",
            options: ["have got", "has got"],
            answer: "have got",
          },
          {
            prompt: "My brother ___ a blue bike.",
            options: ["have got", "has got"],
            answer: "has got",
          },
          {
            prompt: "We ___ a friendly dog.",
            options: ["have got", "has got"],
            answer: "have got",
          },
          {
            prompt: "Sara ___ two cousins.",
            options: ["have got", "has got"],
            answer: "has got",
          },
          {
            prompt: "They ___ a big family.",
            options: ["have got", "has got"],
            answer: "have got",
          },
          {
            prompt: "My parents ___ a garden.",
            options: ["have got", "has got"],
            answer: "have got",
          },
        ],
      },
      build: {
        title: "Put the words in order",
        instruction: "Make a sentence with have got or has got.",
        items: [
          {
            prompt: "a new baby / has got / my aunt",
            answers: ["My aunt has got a new baby"],
          },
          {
            prompt: "have got / we / two cats",
            answers: ["We have got two cats"],
          },
          {
            prompt: "a big garden / have got / they",
            answers: ["They have got a big garden"],
          },
        ],
      },
      personal: {
        title: "Write about your family",
        instruction: "Use have got to write true sentences.",
        prompts: ["I have got", "My family has got", "We have got"],
      },
      challenge: {
        title: "Write about a friend",
        instruction: "Use has got to describe one person.",
        prompts: [
          "My friend’s name is",
          "He / She has got",
          "He / She has also got",
        ],
      },
    },
  },
  {
    id: "a1-my-room-prepositions",
    worksheetId: "a1-my-room-prepositions",
    title: "My Room: Prepositions of Place",
    description:
      "Describe where things are with in, on, under, next to, and between.",
    level: "a1",
    skills: ["grammar", "vocabulary", "writing"],
    topics: ["prepositions of place", "bedroom", "furniture"],
    ageGroups: ["young learners", "teens"],
    pages: 1,
    preview: [
      "Choose the preposition",
      "Describe where things are",
      "Write about your room",
    ],
    file: "worksheets/worksheet.html?worksheet=a1-my-room-prepositions",
    content: {
      eyebrow: "PREPOSITIONS OF PLACE",
      subtitle: "Say where furniture and everyday objects are in a room.",
      tip: "The book is on the desk. The bag is under the chair.",
      choice: {
        title: "Choose the correct preposition",
        instruction: "Picture the objects and complete each sentence.",
        items: [
          {
            prompt: "The book is ___ the desk.",
            options: ["on", "under"],
            answer: "on",
          },
          {
            prompt: "The shoes are ___ the bed.",
            options: ["under", "between"],
            answer: "under",
          },
          {
            prompt: "The lamp is ___ to the bed.",
            options: ["next", "in"],
            answer: "next",
          },
          {
            prompt: "The ball is ___ the box.",
            options: ["in", "on"],
            answer: "in",
          },
          {
            prompt: "The chair is ___ the desk and the bed.",
            options: ["between", "under"],
            answer: "between",
          },
          {
            prompt: "The picture is ___ the wall.",
            options: ["on", "between"],
            answer: "on",
          },
        ],
      },
      build: {
        title: "Build room sentences",
        instruction: "Put the words in order to say where each thing is.",
        items: [
          {
            prompt: "on the shelf / my books / are",
            answers: ["My books are on the shelf"],
          },
          {
            prompt: "is / the chair / next to / the desk",
            answers: ["The chair is next to the desk"],
          },
          {
            prompt: "under the table / the cat / is",
            answers: ["The cat is under the table"],
          },
        ],
      },
      personal: {
        title: "Describe your room",
        instruction: "Complete each sentence with a real object.",
        prompts: ["My bag is", "My books are", "My shoes are"],
      },
      challenge: {
        title: "Imagine a different room",
        instruction: "Choose a place and add three details.",
        prompts: ["In the kitchen, the", "The cups are", "The table is"],
      },
    },
  },
  {
    id: "a1-food-likes-and-quantities",
    worksheetId: "a1-food-likes-and-quantities",
    title: "Food I Like: Some, Any & Likes",
    description:
      "Practise food vocabulary, simple quantities, and talking about preferences.",
    level: "a1",
    skills: ["grammar", "vocabulary", "writing"],
    topics: ["food", "some and any", "likes and dislikes"],
    ageGroups: ["young learners", "teens", "adults"],
    pages: 1,
    preview: [
      "Choose the food word",
      "Build food sentences",
      "Write your preferences",
    ],
    file: "worksheets/worksheet.html?worksheet=a1-food-likes-and-quantities",
    content: {
      eyebrow: "FOOD · SOME AND ANY",
      subtitle: "Talk about the food you like and what is in the kitchen.",
      tip: "Use some in many positive sentences and any in most questions and negatives.",
      choice: {
        title: "Choose the best word",
        instruction: "Complete each sentence with the word that fits.",
        items: [
          {
            prompt: "I like ___ for breakfast.",
            options: ["apples", "apple"],
            answer: "apples",
          },
          {
            prompt: "There is ___ milk in the fridge.",
            options: ["some", "any"],
            answer: "some",
          },
          {
            prompt: "Are there ___ eggs?",
            options: ["some", "any"],
            answer: "any",
          },
          {
            prompt: "My sister ___ bananas.",
            options: ["likes", "like"],
            answer: "likes",
          },
          {
            prompt: "We don’t have ___ rice.",
            options: ["some", "any"],
            answer: "any",
          },
          {
            prompt: "They ___ vegetables for dinner.",
            options: ["eat", "eats"],
            answer: "eat",
          },
        ],
      },
      build: {
        title: "Build food sentences",
        instruction: "Put the words in order.",
        items: [
          {
            prompt: "some oranges / there / are",
            answers: ["There are some oranges"],
          },
          {
            prompt: "doesn’t like / my brother / fish",
            answers: ["My brother doesn’t like fish"],
          },
          {
            prompt: "any juice / is / there / ?",
            answers: ["Is there any juice?"],
          },
        ],
      },
      personal: {
        title: "Write about food you like",
        instruction: "Finish each sentence with your own ideas.",
        prompts: [
          "For breakfast, I like",
          "I don’t like",
          "My favourite fruit is",
        ],
      },
      challenge: {
        title: "Ask about someone else",
        instruction: "Write about a friend or family member.",
        prompts: [
          "My friend likes",
          "He / She doesn’t like",
          "For lunch, he / she eats",
        ],
      },
    },
  },
  {
    id: "a2-last-weekend-past-simple",
    worksheetId: "a2-last-weekend-past-simple",
    title: "Last Weekend: Past Simple",
    description:
      "Use regular and irregular past-simple verbs to describe a weekend.",
    level: "a2",
    skills: ["grammar", "writing"],
    topics: ["past simple", "weekend activities", "irregular verbs"],
    ageGroups: ["teens", "adults"],
    pages: 1,
    preview: [
      "Choose the past verb",
      "Put events in order",
      "Write about last weekend",
    ],
    file: "worksheets/worksheet.html?worksheet=a2-last-weekend-past-simple",
    content: {
      eyebrow: "PAST SIMPLE",
      subtitle: "Talk about finished activities from last weekend.",
      tip: "Regular verbs often end in -ed. Some common verbs change: go → went, see → saw.",
      choice: {
        title: "Choose the past-simple verb",
        instruction: "Look for the time phrase last weekend or yesterday.",
        items: [
          {
            prompt: "We ___ our grandparents on Saturday.",
            options: ["visit", "visited"],
            answer: "visited",
          },
          {
            prompt: "I ___ a great film last night.",
            options: ["saw", "see"],
            answer: "saw",
          },
          {
            prompt: "Mina ___ to the park with her friends.",
            options: ["went", "goes"],
            answer: "went",
          },
          {
            prompt: "They ___ football in the afternoon.",
            options: ["played", "play"],
            answer: "played",
          },
          {
            prompt: "He ___ a delicious lunch.",
            options: ["ate", "eats"],
            answer: "ate",
          },
          {
            prompt: "We ___ home at six.",
            options: ["came", "come"],
            answer: "came",
          },
        ],
      },
      build: {
        title: "Put the words in order",
        instruction: "Make a sentence about a finished activity.",
        items: [
          {
            prompt: "a film / watched / we / yesterday",
            answers: ["We watched a film yesterday"],
          },
          {
            prompt: "went / on Sunday / to the beach / they",
            answers: ["They went to the beach on Sunday"],
          },
          {
            prompt: "my homework / finished / I / after lunch",
            answers: ["I finished my homework after lunch"],
          },
        ],
      },
      personal: {
        title: "Write about last weekend",
        instruction: "Use the past simple to tell what you did.",
        prompts: ["On Saturday, I", "On Sunday, I", "I really enjoyed"],
      },
      challenge: {
        title: "Ask a friend about the weekend",
        instruction: "Write three past-simple sentences about someone else.",
        prompts: ["My friend went to", "He / She saw", "He / She ate"],
      },
    },
  },
  {
    id: "a2-weekend-plans-going-to",
    worksheetId: "a2-weekend-plans-going-to",
    title: "Weekend Plans: Going To",
    description:
      "Practise going to for plans and intentions with time expressions.",
    level: "a2",
    skills: ["grammar", "writing", "speaking"],
    topics: ["going to", "future plans", "weekend"],
    ageGroups: ["teens", "adults"],
    pages: 1,
    preview: [
      "Choose am, is, or are",
      "Build future plans",
      "Write your plans",
    ],
    file: "worksheets/worksheet.html?worksheet=a2-weekend-plans-going-to",
    content: {
      eyebrow: "FUTURE PLANS · GOING TO",
      subtitle: "Share plans you have already decided to do this weekend.",
      tip: "Subject + am / is / are + going to + base verb",
      choice: {
        title: "Choose the correct form",
        instruction: "Choose am, is, or are to complete the plan.",
        items: [
          {
            prompt: "I ___ going to visit my cousin.",
            options: ["am", "is"],
            answer: "am",
          },
          {
            prompt: "She ___ going to see a film.",
            options: ["is", "are"],
            answer: "is",
          },
          {
            prompt: "We ___ going to play tennis.",
            options: ["are", "am"],
            answer: "are",
          },
          {
            prompt: "They ___ going to cook dinner.",
            options: ["are", "is"],
            answer: "are",
          },
          {
            prompt: "Tom ___ going to study on Sunday.",
            options: ["is", "am"],
            answer: "is",
          },
          {
            prompt: "You ___ going to have a busy weekend.",
            options: ["are", "is"],
            answer: "are",
          },
        ],
      },
      build: {
        title: "Build the plans",
        instruction: "Put the words in order to make a future plan.",
        items: [
          {
            prompt: "going to / I / make a cake / am",
            answers: ["I am going to make a cake"],
          },
          {
            prompt: "is / visit the museum / going to / he",
            answers: ["He is going to visit the museum"],
          },
          {
            prompt: "are / we / going to / travel by train",
            answers: ["We are going to travel by train"],
          },
        ],
      },
      personal: {
        title: "Write your weekend plans",
        instruction: "Complete the sentences with plans you have made.",
        prompts: [
          "On Saturday, I am going to",
          "On Sunday, I am going to",
          "This weekend, I am going to",
        ],
      },
      challenge: {
        title: "Write about a friend’s plans",
        instruction: "Use is or are going to.",
        prompts: [
          "My friend is going to",
          "He / She is going to",
          "They are going to",
        ],
      },
    },
  },
  {
    id: "a1-everyday-actions-flashcards",
    title: "Everyday Actions Flashcards",
    description:
      "Review 12 useful daily-action verbs with simple meanings and example sentences.",
    level: "a1",
    skills: ["vocabulary"],
    topics: ["flashcards", "daily routines", "action verbs", "verbs"],
    ageGroups: ["young learners", "teens", "adults"],
    format: "flashcards",
    cardCount: 12,
    preview: ["wake up", "get dressed", "eat breakfast"],
    file: "flashcards/everyday-actions.html",
  },
  {
    id: "a1-food-and-drink-flashcards",
    title: "Food & Drink Flashcards",
    description:
      "Learn 12 everyday food and drink words with clear meanings and examples.",
    level: "a1",
    skills: ["vocabulary"],
    topics: ["flashcards", "food", "drinks", "meals"],
    ageGroups: ["young learners", "teens", "adults"],
    format: "flashcards",
    cardCount: 12,
    preview: ["apple", "bread", "rice"],
    file: "flashcards/food-and-drink.html",
  },
  {
    id: "a1-animals-and-habitats-flashcards",
    title: "Animals & Habitats Flashcards",
    description:
      "Explore 12 familiar animals, where they live, and a simple example sentence.",
    level: "a1",
    skills: ["vocabulary", "reading"],
    topics: ["flashcards", "animals", "habitats", "nature"],
    ageGroups: ["young learners", "teens"],
    format: "flashcards",
    cardCount: 12,
    preview: ["lion", "elephant", "giraffe"],
    file: "flashcards/animals-and-habitats.html",
  },
  {
    id: "a1-everyday-conversation-speaking-cards",
    title: "Everyday Conversation Speaking Cards",
    description:
      "Help beginner learners get to know a partner with 12 simple questions and follow-ups.",
    level: "a1",
    skills: ["speaking"],
    topics: ["conversation", "pair work", "getting to know you", "questions"],
    ageGroups: ["young learners", "teens", "adults"],
    format: "speaking-cards",
    cardCount: 12,
    preview: [
      "What is your name?",
      "Where do you live?",
      "What food do you like?",
    ],
    file: "speaking-cards/everyday-conversation.html",
  },
  {
    id: "a2-past-experiences-speaking-cards",
    title: "Stories from the Past Speaking Cards",
    description:
      "Practise past-tense questions and follow-ups with 12 prompts about real-life experiences.",
    level: "a2",
    skills: ["speaking", "grammar"],
    topics: ["conversation", "past simple", "pair work", "experiences"],
    ageGroups: ["teens", "adults"],
    format: "speaking-cards",
    cardCount: 12,
    preview: [
      "What did you do last weekend?",
      "Where did you go?",
      "What did you learn?",
    ],
    file: "speaking-cards/past-experiences.html",
  },
  {
    id: "b1-opinions-what-if-speaking-cards",
    title: "Think, Choose, Discuss Speaking Cards",
    description:
      "Build B1 fluency with 12 opinion and what-if prompts for pair and group discussion.",
    level: "b1",
    skills: ["speaking"],
    topics: [
      "conversation",
      "opinions",
      "discussion",
      "hypothetical questions",
    ],
    ageGroups: ["teens", "adults"],
    format: "speaking-cards",
    cardCount: 12,
    preview: [
      "What would you do with a free day?",
      "Plan or be spontaneous?",
      "What skill matters?",
    ],
    file: "speaking-cards/opinions-and-what-if.html",
  },
];
