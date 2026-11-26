(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const BOX = "#d9b27c";
  const BOX_DARK = "#b88a52";
  const BALL = "#e5566d";

  const COLORS = {
    red: "#e5484d",
    orange: "#f5902f",
    yellow: "#f7cf3c",
    green: "#3fae5a",
    blue: "#3f7fe0",
    purple: "#8a5cd6",
    pink: "#f080ac",
    brown: "#8b5a35",
    black: "#25272e",
    white: "#ffffff",
    gray: "#9aa3b0",
    grey: "#9aa3b0",
  };

  const NUMBERS = {
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
  };

  function node(tag, attrs = {}, children = []) {
    const element = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([name, value]) =>
      element.setAttribute(name, String(value)),
    );
    children.forEach((child) => element.append(child));
    return element;
  }

  const ball = (x, y, r = 10) =>
    node("g", {}, [
      node("circle", { cx: x, cy: y, r, fill: BALL }),
      node("circle", {
        cx: x - r * 0.3,
        cy: y - r * 0.35,
        r: r * 0.28,
        fill: "#fff",
        opacity: 0.55,
      }),
    ]);

  const box = (x, y, w, h) =>
    node("g", {}, [
      node("rect", {
        x,
        y,
        width: w,
        height: h,
        rx: 3,
        fill: BOX,
        stroke: BOX_DARK,
        "stroke-width": 2,
      }),
      node("rect", {
        x,
        y,
        width: w,
        height: 5,
        rx: 2,
        fill: BOX_DARK,
        opacity: 0.45,
      }),
    ]);

  const table = (x, w, topY) =>
    node("g", {}, [
      node("rect", {
        x,
        y: topY,
        width: w,
        height: 6,
        rx: 2,
        fill: BOX_DARK,
      }),
      node("rect", {
        x: x + 5,
        y: topY + 6,
        width: 5,
        height: 80 - topY - 6,
        fill: BOX_DARK,
      }),
      node("rect", {
        x: x + w - 10,
        y: topY + 6,
        width: 5,
        height: 80 - topY - 6,
        fill: BOX_DARK,
      }),
    ]);

  const arrow = (x1, y1, x2, y2) =>
    node(
      "g",
      {
        stroke: "#4657bd",
        "stroke-width": 2.5,
        "stroke-linecap": "round",
        fill: "none",
      },
      [
        node("line", { x1, y1, x2, y2 }),
        node("path", {
          d: `M${x2 - 4} ${y2 + (y2 > y1 ? -6 : 6)} L${x2} ${y2} L${x2 + 4} ${y2 + (y2 > y1 ? -6 : 6)}`,
        }),
      ],
    );

  const dashed = (x, y1, y2) =>
    node("line", {
      x1: x,
      y1,
      x2: x,
      y2,
      stroke: "#4657bd",
      "stroke-width": 2,
      "stroke-dasharray": "3 4",
      "stroke-linecap": "round",
    });

  const SCENES = {
    on: {
      label: "A ball on a box",
      draw: () => [box(35, 52, 50, 26), ball(60, 42)],
    },
    in: {
      label: "A ball in a box",
      draw: () => [
        node("rect", {
          x: 35,
          y: 40,
          width: 50,
          height: 38,
          rx: 3,
          fill: BOX_DARK,
          opacity: 0.55,
        }),
        ball(60, 50),
        node("rect", {
          x: 35,
          y: 56,
          width: 50,
          height: 22,
          rx: 3,
          fill: BOX,
          stroke: BOX_DARK,
          "stroke-width": 2,
        }),
      ],
    },
    inside: {
      label: "A ball inside a box",
      alias: "in",
    },
    under: {
      label: "A ball under a table",
      draw: () => [table(25, 70, 36), ball(60, 66)],
    },
    below: {
      label: "A ball below a box",
      draw: () => [box(35, 14, 50, 24), ball(60, 66), dashed(60, 42, 54)],
    },
    above: {
      label: "A ball above a box",
      draw: () => [box(35, 52, 50, 26), ball(60, 20), dashed(60, 32, 48)],
    },
    over: {
      label: "A ball over a box",
      draw: () => [
        box(35, 56, 50, 22),
        ball(60, 20),
        node("path", {
          d: "M32 50 Q60 8 88 50",
          fill: "none",
          stroke: "#4657bd",
          "stroke-width": 2,
          "stroke-dasharray": "3 4",
          "stroke-linecap": "round",
        }),
      ],
    },
    beside: {
      label: "A ball beside a box",
      draw: () => [box(18, 48, 44, 30), ball(78, 67)],
    },
    near: {
      label: "A ball near a box",
      draw: () => [box(10, 48, 40, 30), ball(98, 67)],
    },
    behind: {
      label: "A ball behind a box",
      draw: () => [ball(76, 56, 14), box(34, 48, 44, 30)],
    },
    between: {
      label: "A ball between two boxes",
      draw: () => [box(8, 48, 30, 30), box(82, 48, 30, 30), ball(60, 67)],
    },
    up: {
      label: "An arrow pointing up",
      draw: () => [arrow(60, 74, 60, 16)],
    },
    down: {
      label: "An arrow pointing down",
      draw: () => [arrow(60, 16, 60, 74)],
    },
  };

  const line = (x1, y1, x2, y2, color = "#4657bd", width = 4) =>
    node("line", {
      x1,
      y1,
      x2,
      y2,
      stroke: color,
      "stroke-width": width,
      "stroke-linecap": "round",
    });

  const path = (d, color = "#4657bd", width = 4) =>
    node("path", {
      d,
      fill: "none",
      stroke: color,
      "stroke-width": width,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    });

  function person({ arms, legs, head = [60, 19], body = [60, 32, 60, 53] }) {
    return [
      node("circle", {
        cx: head[0],
        cy: head[1],
        r: 9,
        fill: "#f4c7a1",
        stroke: "#b87352",
        "stroke-width": 2,
      }),
      line(...body, "#6274df", 6),
      path(arms, "#6274df", 5),
      path(legs, "#536078", 5),
    ];
  }

  const ACTIONS = {
    walk: {
      label: "A person walking",
      draw: () =>
        person({
          arms: "M60 37 L46 46 L38 43 M60 37 L72 43 L80 40",
          legs: "M60 53 L48 66 L40 76 M60 53 L71 64 L82 67",
        }),
    },
    run: {
      label: "A person running",
      draw: () =>
        person({
          arms: "M60 37 L46 42 L36 36 M60 37 L72 29 L81 33",
          legs: "M60 53 L46 61 L34 61 M60 53 L70 63 L84 72",
          body: [60, 32, 62, 53],
        }),
    },
    jump: {
      label: "A person jumping",
      draw: () =>
        person({
          arms: "M60 37 L46 27 L38 20 M60 37 L74 27 L82 20",
          legs: "M60 53 L48 63 L40 70 M60 53 L72 63 L80 70",
        }),
    },
    read: {
      label: "A person reading a book",
      draw: () => [
        ...person({
          arms: "M60 37 L48 46 L54 53 M60 37 L72 46 L66 53",
          legs: "M60 53 L53 75 M60 53 L67 75",
        }),
        node("path", {
          d: "M49 44 Q59 41 60 48 Q61 41 71 44 L71 57 Q62 54 60 60 Q58 54 49 57 Z",
          fill: "#fff",
          stroke: "#df7090",
          "stroke-width": 2,
          "stroke-linejoin": "round",
        }),
        line(60, 47, 60, 58, "#df7090", 1.5),
      ],
    },
    write: {
      label: "A person writing",
      draw: () => [
        ...person({
          arms: "M60 37 L48 47 L54 57 M60 37 L71 44 L67 55",
          legs: "M60 53 L52 75 M60 53 L68 75",
        }),
        node("rect", {
          x: 48,
          y: 58,
          width: 25,
          height: 15,
          rx: 2,
          fill: "#fff",
          stroke: "#df7090",
          "stroke-width": 2,
          transform: "rotate(-8 60 65)",
        }),
        line(65, 53, 76, 43, "#f5902f", 3),
      ],
    },
    eat: {
      label: "A person eating an apple",
      draw: () => [
        ...person({
          arms: "M60 37 L48 46 L55 49 M60 37 L71 43 L68 34",
          legs: "M60 53 L52 75 M60 53 L68 75",
        }),
        node("circle", { cx: 72, cy: 32, r: 6, fill: "#e5484d" }),
        node("path", {
          d: "M72 25 Q73 21 77 22",
          fill: "none",
          stroke: "#3fae5a",
          "stroke-width": 2,
          "stroke-linecap": "round",
        }),
      ],
    },
    swim: {
      label: "A person swimming",
      draw: () => [
        node("circle", {
          cx: 43,
          cy: 42,
          r: 8,
          fill: "#f4c7a1",
          stroke: "#b87352",
          "stroke-width": 2,
        }),
        line(51, 44, 80, 48, "#6274df", 6),
        path("M56 44 L66 34 L76 39 M79 48 L91 39", "#6274df", 4),
        path("M24 59 Q31 54 38 59 T52 59 T66 59 T80 59 T94 59", "#3f7fe0", 2.5),
        path("M30 68 Q37 63 44 68 T58 68 T72 68 T86 68", "#3f7fe0", 2.5),
      ],
    },
    look: {
      label: "A person looking through a magnifying glass",
      draw: () => [
        ...person({
          arms: "M60 37 L48 46 L55 55 M60 37 L72 44 L76 48",
          legs: "M60 53 L52 75 M60 53 L68 75",
        }),
        node("circle", {
          cx: 80,
          cy: 42,
          r: 9,
          fill: "#dff4ff",
          stroke: "#3f7fe0",
          "stroke-width": 3,
        }),
        line(86, 49, 94, 57, "#3f7fe0", 3),
      ],
    },
    discover: {
      label: "A person discovering something",
      draw: () => [
        ...person({
          arms: "M60 37 L48 45 L56 52 M60 37 L71 43 L79 38",
          legs: "M60 53 L52 75 M60 53 L68 75",
        }),
        node("circle", {
          cx: 82,
          cy: 34,
          r: 9,
          fill: "#dff4ff",
          stroke: "#3f7fe0",
          "stroke-width": 3,
        }),
        line(88, 41, 96, 49, "#3f7fe0", 3),
        node("path", {
          d: "M84 9 L86 15 M99 20 L93 22 M72 14 L76 19",
          fill: "none",
          stroke: "#f5902f",
          "stroke-width": 2.5,
          "stroke-linecap": "round",
        }),
      ],
    },
    laugh: {
      label: "A person laughing",
      draw: () => [
        node("circle", {
          cx: 60,
          cy: 38,
          r: 23,
          fill: "#f4c7a1",
          stroke: "#b87352",
          "stroke-width": 2,
        }),
        node("circle", { cx: 52, cy: 34, r: 2, fill: "#4657bd" }),
        node("circle", { cx: 68, cy: 34, r: 2, fill: "#4657bd" }),
        node("path", {
          d: "M51 43 Q60 57 69 43 Z",
          fill: "#df7090",
          stroke: "#b24a69",
          "stroke-width": 1.5,
        }),
        path("M29 20 L23 15 M91 20 L97 15 M26 42 L18 42", "#f5902f", 3),
        node("path", {
          d: "M43 65 Q60 56 77 65 L83 78 L37 78 Z",
          fill: "#6274df",
        }),
      ],
    },
    make: {
      label: "A person making a box",
      draw: () => [
        ...person({
          arms: "M60 37 L46 46 L52 55 M60 37 L75 46 L69 55",
          legs: "M60 53 L52 75 M60 53 L68 75",
        }),
        box(47, 54, 25, 18),
      ],
    },
    go: {
      label: "A person going forward",
      draw: () => [
        ...person({
          arms: "M60 37 L47 43 L39 39 M60 37 L72 30 L81 33",
          legs: "M60 53 L48 64 L39 70 M60 53 L72 60 L84 59",
          body: [60, 32, 63, 53],
        }),
        arrow(23, 45, 37, 45),
        arrow(18, 54, 31, 54),
      ],
    },
  };

  const OBJECTS = {
    box: {
      label: "A cardboard box",
      draw: () => [box(35, 38, 50, 40)],
    },
    table: {
      label: "A wooden table",
      draw: () => [table(25, 70, 39)],
    },
    chair: {
      label: "A chair",
      draw: () => [
        node("rect", {
          x: 39,
          y: 29,
          width: 42,
          height: 7,
          rx: 2,
          fill: BOX_DARK,
        }),
        node("rect", { x: 39, y: 36, width: 7, height: 24, rx: 2, fill: BOX }),
        node("rect", {
          x: 46,
          y: 54,
          width: 40,
          height: 7,
          rx: 2,
          fill: BOX_DARK,
        }),
        line(47, 60, 43, 78, BOX_DARK, 4),
        line(82, 60, 86, 78, BOX_DARK, 4),
      ],
    },
    bed: {
      label: "A bed with a pillow",
      draw: () => [
        node("rect", {
          x: 23,
          y: 42,
          width: 74,
          height: 29,
          rx: 5,
          fill: "#dfe8ff",
          stroke: "#6274df",
          "stroke-width": 2,
        }),
        node("rect", {
          x: 28,
          y: 46,
          width: 23,
          height: 13,
          rx: 5,
          fill: "#fff",
        }),
        node("path", { d: "M52 57 Q69 49 93 55 V70 H52 Z", fill: "#df7090" }),
        line(27, 71, 27, 78, BOX_DARK, 4),
        line(93, 71, 93, 78, BOX_DARK, 4),
        line(22, 38, 22, 78, BOX_DARK, 4),
      ],
    },
    door: {
      label: "A closed door",
      draw: () => [
        node("rect", {
          x: 38,
          y: 14,
          width: 44,
          height: 64,
          rx: 2,
          fill: "#d9b27c",
          stroke: BOX_DARK,
          "stroke-width": 3,
        }),
        node("rect", {
          x: 45,
          y: 21,
          width: 30,
          height: 23,
          rx: 2,
          fill: "#edc998",
          stroke: BOX_DARK,
          "stroke-width": 1.5,
        }),
        node("circle", { cx: 72, cy: 55, r: 2.5, fill: "#8b5a35" }),
      ],
    },
    window: {
      label: "A window with four panes",
      draw: () => [
        node("rect", {
          x: 28,
          y: 18,
          width: 64,
          height: 54,
          rx: 3,
          fill: "#dff4ff",
          stroke: "#5c9de2",
          "stroke-width": 4,
        }),
        line(60, 19, 60, 71, "#fff", 4),
        line(29, 45, 91, 45, "#fff", 4),
      ],
    },
    bag: {
      label: "A backpack",
      draw: () => [
        node("path", {
          d: "M40 33 Q40 20 60 20 Q80 20 80 33 L87 70 Q87 76 81 76 H39 Q33 76 33 70 Z",
          fill: "#df7090",
          stroke: "#b24a69",
          "stroke-width": 2,
        }),
        node("path", {
          d: "M47 31 V27 Q47 14 60 14 Q73 14 73 27 V31",
          fill: "none",
          stroke: "#b24a69",
          "stroke-width": 3,
        }),
        node("rect", {
          x: 43,
          y: 49,
          width: 34,
          height: 17,
          rx: 5,
          fill: "#f8afc3",
          stroke: "#b24a69",
          "stroke-width": 2,
        }),
      ],
    },
    pen: {
      label: "A blue pen",
      draw: () => [
        node("rect", {
          x: 47,
          y: 15,
          width: 16,
          height: 53,
          rx: 6,
          fill: "#5c9de2",
          stroke: "#3672b3",
          "stroke-width": 2,
          transform: "rotate(25 55 42)",
        }),
        node("path", { d: "M67 64 L74 77 L57 69 Z", fill: "#4657bd" }),
        line(52, 22, 59, 24, "#dff4ff", 2),
      ],
    },
    pencil: {
      label: "A yellow pencil",
      draw: () => [
        node("rect", {
          x: 48,
          y: 14,
          width: 17,
          height: 55,
          rx: 2,
          fill: "#f7cf3c",
          stroke: "#c69d22",
          "stroke-width": 2,
          transform: "rotate(25 56 41)",
        }),
        node("path", {
          d: "M69 65 L75 78 L59 71 Z",
          fill: "#e2bd91",
          stroke: "#b88a52",
          "stroke-width": 1.5,
        }),
        node("path", { d: "M73 74 L75 78 L70 76 Z", fill: "#25272e" }),
        node("rect", {
          x: 45,
          y: 16,
          width: 18,
          height: 7,
          rx: 2,
          fill: "#f080ac",
          transform: "rotate(25 54 19)",
        }),
      ],
    },
    shoe: {
      label: "A red and white sneaker",
      draw: () => [
        node("path", {
          d: "M25 57 Q42 55 49 34 L62 39 Q68 55 81 58 Q95 60 98 68 Q99 75 91 76 H29 Q21 75 25 57 Z",
          fill: "#df7090",
          stroke: "#b24a69",
          "stroke-width": 2,
        }),
        node("path", {
          d: "M24 69 H97 Q98 76 90 77 H30 Q23 76 24 69 Z",
          fill: "#fff",
          stroke: "#c5cce0",
          "stroke-width": 2,
        }),
        line(53, 49, 65, 53, "#fff", 2),
        line(49, 54, 61, 58, "#fff", 2),
      ],
    },
    hat: {
      label: "A sun hat",
      draw: () => [
        node("path", {
          d: "M34 54 Q37 28 60 25 Q83 28 86 54 Z",
          fill: "#f7cf3c",
          stroke: "#c69d22",
          "stroke-width": 2,
        }),
        node("ellipse", {
          cx: 60,
          cy: 56,
          rx: 42,
          ry: 8,
          fill: "#f5902f",
          stroke: "#c96d1c",
          "stroke-width": 2,
        }),
        node("path", { d: "M39 48 H81", stroke: "#df7090", "stroke-width": 5 }),
      ],
    },
    clock: {
      label: "A clock showing three o'clock",
      draw: () => [
        node("circle", {
          cx: 60,
          cy: 44,
          r: 30,
          fill: "#fff",
          stroke: "#6274df",
          "stroke-width": 4,
        }),
        node("circle", { cx: 60, cy: 44, r: 2.5, fill: "#4657bd" }),
        line(60, 44, 60, 25, "#4657bd", 3),
        line(60, 44, 76, 44, "#4657bd", 3),
        ...[
          [60, 18],
          [86, 44],
          [60, 70],
          [34, 44],
        ].map(([cx, cy]) =>
          node("circle", { cx, cy, r: 1.8, fill: "#9aa3b0" }),
        ),
      ],
    },
    key: {
      label: "A gold key",
      draw: () => [
        node("circle", {
          cx: 43,
          cy: 40,
          r: 14,
          fill: "none",
          stroke: "#f5902f",
          "stroke-width": 6,
        }),
        line(57, 48, 91, 72, "#f5902f", 6),
        line(77, 62, 70, 70, "#f5902f", 5),
        line(85, 68, 79, 76, "#f5902f", 5),
      ],
    },
    phone: {
      label: "A mobile phone",
      draw: () => [
        node("rect", {
          x: 39,
          y: 10,
          width: 42,
          height: 70,
          rx: 8,
          fill: "#4657bd",
          stroke: "#303f9f",
          "stroke-width": 2,
        }),
        node("rect", {
          x: 43,
          y: 18,
          width: 34,
          height: 48,
          rx: 3,
          fill: "#dff4ff",
        }),
        node("circle", { cx: 60, cy: 73, r: 2, fill: "#fff" }),
        node("circle", { cx: 60, cy: 14, r: 1.5, fill: "#fff" }),
      ],
    },
    cup: {
      label: "A cup with a handle",
      draw: () => [
        node("path", {
          d: "M32 29 H78 L73 70 Q71 76 65 76 H45 Q39 76 37 70 Z",
          fill: "#fff",
          stroke: "#df7090",
          "stroke-width": 3,
        }),
        node("path", {
          d: "M78 38 H87 Q97 38 94 51 Q92 60 75 60",
          fill: "none",
          stroke: "#df7090",
          "stroke-width": 4,
        }),
        line(37, 39, 77, 39, "#f7cf3c", 3),
      ],
    },
    bottle: {
      label: "A bottle of water",
      draw: () => [
        node("path", {
          d: "M51 18 H69 V29 L76 39 V72 Q76 78 70 78 H50 Q44 78 44 72 V39 L51 29 Z",
          fill: "#dff4ff",
          stroke: "#5c9de2",
          "stroke-width": 2.5,
        }),
        node("rect", {
          x: 51,
          y: 12,
          width: 18,
          height: 7,
          rx: 2,
          fill: "#3f7fe0",
        }),
        node("path", {
          d: "M46 51 H74 V72 Q74 76 69 76 H51 Q46 76 46 72 Z",
          fill: "#80cfff",
          opacity: 0.75,
        }),
      ],
    },
    milk: {
      label: "A glass of milk",
      draw: () => [
        node("path", {
          d: "M38 22 H82 L76 77 H44 Z",
          fill: "#fff",
          stroke: "#9aa3b0",
          "stroke-width": 2.5,
          "stroke-linejoin": "round",
        }),
        node("path", {
          d: "M42 47 Q60 42 78 47 L75 75 H45 Z",
          fill: "#fff",
          stroke: "none",
        }),
        line(46, 31, 51, 67, "#dff4ff", 3),
      ],
    },
    bread: {
      label: "A loaf of bread",
      draw: () => [
        node("path", {
          d: "M28 52 Q28 32 43 31 Q50 21 60 31 Q75 22 82 34 Q96 35 94 52 V69 Q94 75 87 75 H35 Q28 75 28 69 Z",
          fill: "#e9b873",
          stroke: "#b8731d",
          "stroke-width": 2,
        }),
        node("path", {
          d: "M42 37 Q48 32 54 38 M62 37 Q69 31 76 38 M35 48 Q39 44 43 48",
          fill: "none",
          stroke: "#fff0df",
          "stroke-width": 3,
          "stroke-linecap": "round",
        }),
      ],
    },
    egg: {
      label: "A white egg",
      draw: () => [
        node("ellipse", {
          cx: 60,
          cy: 48,
          rx: 23,
          ry: 31,
          fill: "#fff",
          stroke: "#d2d7e2",
          "stroke-width": 2.5,
        }),
      ],
    },
    fish: {
      label: "A blue fish",
      draw: () => [
        node("ellipse", {
          cx: 57,
          cy: 48,
          rx: 27,
          ry: 18,
          fill: "#5c9de2",
          stroke: "#3672b3",
          "stroke-width": 2,
        }),
        node("path", {
          d: "M82 48 L103 33 V63 Z",
          fill: "#3f7fe0",
          stroke: "#3672b3",
          "stroke-width": 2,
          "stroke-linejoin": "round",
        }),
        node("circle", { cx: 39, cy: 44, r: 2.5, fill: "#25272e" }),
        node("path", {
          d: "M51 47 Q60 37 68 48 Q60 59 51 49 Z",
          fill: "#dff4ff",
          opacity: 0.8,
        }),
      ],
    },
    horse: {
      label: "A brown horse",
      draw: () => [
        node("ellipse", {
          cx: 56,
          cy: 49,
          rx: 27,
          ry: 17,
          fill: "#b87352",
          stroke: "#8b5a35",
          "stroke-width": 2,
        }),
        node("path", {
          d: "M70 46 L79 28 Q85 22 92 29 L88 49 Z",
          fill: "#b87352",
          stroke: "#8b5a35",
          "stroke-width": 2,
        }),
        node("circle", { cx: 88, cy: 31, r: 2, fill: "#25272e" }),
        path("M81 25 Q75 20 78 14 M84 25 Q88 18 86 13", "#8b5a35", 3),
        line(39, 61, 36, 77, "#8b5a35", 4),
        line(54, 63, 54, 77, "#8b5a35", 4),
        line(69, 61, 73, 77, "#8b5a35", 4),
        path("M30 45 Q19 35 23 30", "#8b5a35", 3),
      ],
    },
    cow: {
      label: "A black and white cow",
      draw: () => [
        node("ellipse", {
          cx: 57,
          cy: 51,
          rx: 29,
          ry: 19,
          fill: "#fff",
          stroke: "#9aa3b0",
          "stroke-width": 2,
        }),
        node("circle", {
          cx: 84,
          cy: 41,
          r: 14,
          fill: "#fff",
          stroke: "#9aa3b0",
          "stroke-width": 2,
        }),
        node("path", {
          d: "M42 37 Q53 35 56 48 Q47 56 39 48 Z M63 54 Q73 47 77 57 Q69 67 61 63 Z",
          fill: "#25272e",
        }),
        node("ellipse", { cx: 88, cy: 48, rx: 8, ry: 5, fill: "#f4a1a1" }),
        node("circle", { cx: 80, cy: 38, r: 2, fill: "#25272e" }),
        line(40, 65, 40, 77, "#9aa3b0", 4),
        line(73, 65, 73, 77, "#9aa3b0", 4),
        path("M92 29 Q98 23 101 29 M77 29 Q72 23 69 29", "#b88a52", 2),
      ],
    },
    pig: {
      label: "A pink pig",
      draw: () => [
        node("ellipse", {
          cx: 56,
          cy: 51,
          rx: 30,
          ry: 21,
          fill: "#f080ac",
          stroke: "#b24a69",
          "stroke-width": 2,
        }),
        node("circle", {
          cx: 83,
          cy: 44,
          r: 15,
          fill: "#f080ac",
          stroke: "#b24a69",
          "stroke-width": 2,
        }),
        node("path", {
          d: "M73 33 L73 22 L83 30 M87 30 L98 23 L96 37",
          fill: "#f080ac",
          stroke: "#b24a69",
          "stroke-width": 2,
          "stroke-linejoin": "round",
        }),
        node("ellipse", {
          cx: 92,
          cy: 48,
          rx: 8,
          ry: 6,
          fill: "#f7b2c8",
          stroke: "#b24a69",
          "stroke-width": 1.5,
        }),
        node("circle", { cx: 89, cy: 48, r: 1.5, fill: "#b24a69" }),
        node("circle", { cx: 95, cy: 48, r: 1.5, fill: "#b24a69" }),
        line(40, 66, 40, 77, "#df7090", 4),
        line(72, 66, 72, 77, "#df7090", 4),
        path("M27 48 Q17 45 21 39 Q25 35 28 41", "#df7090", 2.5),
      ],
    },
    duck: {
      label: "A yellow duck",
      draw: () => [
        node("ellipse", {
          cx: 56,
          cy: 52,
          rx: 29,
          ry: 20,
          fill: "#f7cf3c",
          stroke: "#c69d22",
          "stroke-width": 2,
        }),
        node("circle", {
          cx: 78,
          cy: 37,
          r: 14,
          fill: "#f7cf3c",
          stroke: "#c69d22",
          "stroke-width": 2,
        }),
        node("path", { d: "M90 38 L106 43 L90 47 Z", fill: "#f5902f" }),
        node("circle", { cx: 81, cy: 34, r: 2, fill: "#25272e" }),
        node("path", {
          d: "M45 51 Q57 40 69 52 Q57 64 45 51 Z",
          fill: "#fff0a8",
        }),
        line(49, 69, 46, 76, "#f5902f", 3),
        line(66, 69, 69, 76, "#f5902f", 3),
      ],
    },
    mouse: {
      label: "A small grey mouse",
      draw: () => [
        node("ellipse", {
          cx: 57,
          cy: 54,
          rx: 25,
          ry: 16,
          fill: "#b8bfca",
          stroke: "#7d8794",
          "stroke-width": 2,
        }),
        node("circle", {
          cx: 76,
          cy: 43,
          r: 12,
          fill: "#b8bfca",
          stroke: "#7d8794",
          "stroke-width": 2,
        }),
        node("circle", {
          cx: 70,
          cy: 32,
          r: 7,
          fill: "#f080ac",
          stroke: "#7d8794",
          "stroke-width": 1.5,
        }),
        node("circle", {
          cx: 84,
          cy: 33,
          r: 7,
          fill: "#f080ac",
          stroke: "#7d8794",
          "stroke-width": 1.5,
        }),
        node("circle", { cx: 79, cy: 41, r: 1.8, fill: "#25272e" }),
        node("circle", { cx: 89, cy: 48, r: 3, fill: "#f080ac" }),
        path("M32 54 Q17 48 20 65 Q22 74 31 70", "#7d8794", 2.5),
      ],
    },
    bus: {
      label: "A yellow bus",
      draw: () => [
        node("rect", {
          x: 19,
          y: 25,
          width: 82,
          height: 45,
          rx: 8,
          fill: "#f7cf3c",
          stroke: "#c69d22",
          "stroke-width": 2,
        }),
        ...[28, 44, 60, 76].map((x) =>
          node("rect", {
            x,
            y: 32,
            width: 12,
            height: 15,
            rx: 2,
            fill: "#dff4ff",
            stroke: "#c69d22",
            "stroke-width": 1,
          }),
        ),
        node("rect", {
          x: 84,
          y: 32,
          width: 11,
          height: 26,
          rx: 2,
          fill: "#dff4ff",
          stroke: "#c69d22",
          "stroke-width": 1,
        }),
        node("circle", { cx: 38, cy: 70, r: 8, fill: "#4657bd" }),
        node("circle", { cx: 82, cy: 70, r: 8, fill: "#4657bd" }),
      ],
    },
    train: {
      label: "A red train",
      draw: () => [
        node("path", {
          d: "M26 26 Q26 20 34 20 H78 Q94 20 94 38 V68 H26 Z",
          fill: "#df7090",
          stroke: "#b24a69",
          "stroke-width": 2,
        }),
        node("rect", {
          x: 37,
          y: 29,
          width: 17,
          height: 17,
          rx: 3,
          fill: "#dff4ff",
        }),
        node("rect", {
          x: 61,
          y: 29,
          width: 17,
          height: 17,
          rx: 3,
          fill: "#dff4ff",
        }),
        line(19, 70, 101, 70, "#4657bd", 3),
        ...[39, 81].map((cx) =>
          node("circle", { cx, cy: 68, r: 6, fill: "#4657bd" }),
        ),
      ],
    },
    plane: {
      label: "A blue airplane",
      draw: () => [
        node("path", {
          d: "M17 49 L52 43 L62 18 Q64 14 67 18 L67 41 L94 35 Q102 34 103 40 Q104 45 96 48 L67 55 L65 73 Q64 78 61 74 L52 58 L22 61 Q16 61 17 56 Z",
          fill: "#5c9de2",
          stroke: "#3672b3",
          "stroke-width": 2,
          "stroke-linejoin": "round",
        }),
      ],
    },
    boat: {
      label: "A sailboat on the water",
      draw: () => [
        node("path", {
          d: "M24 59 H98 L84 75 H40 Z",
          fill: "#df7090",
          stroke: "#b24a69",
          "stroke-width": 2,
          "stroke-linejoin": "round",
        }),
        line(60, 19, 60, 59, "#8b5a35", 3),
        node("path", {
          d: "M56 24 L56 52 H34 Z",
          fill: "#fff",
          stroke: "#c5cce0",
          "stroke-width": 1.5,
        }),
        node("path", {
          d: "M64 28 L64 52 H86 Z",
          fill: "#f7cf3c",
          stroke: "#c69d22",
          "stroke-width": 1.5,
        }),
        path("M25 81 Q34 77 43 81 T61 81 T79 81 T97 81", "#3f7fe0", 2),
      ],
    },
    bike: {
      label: "A blue bicycle",
      draw: () => [
        node("circle", {
          cx: 35,
          cy: 61,
          r: 17,
          fill: "none",
          stroke: "#3f7fe0",
          "stroke-width": 3,
        }),
        node("circle", {
          cx: 87,
          cy: 61,
          r: 17,
          fill: "none",
          stroke: "#3f7fe0",
          "stroke-width": 3,
        }),
        path(
          "M35 61 L51 39 L65 61 H35 L48 61 L58 42 H75 L87 61 M75 42 L82 36 M48 39 H57",
          "#df7090",
          3,
        ),
        node("circle", { cx: 58, cy: 34, r: 7, fill: "#f4c7a1" }),
        path("M58 42 L69 51 L61 60 M66 49 L75 42", "#6274df", 4),
      ],
    },
    school: {
      label: "A school building",
      draw: () => [
        node("path", {
          d: "M20 36 L60 15 L100 36 V75 H20 Z",
          fill: "#fff0df",
          stroke: "#b8731d",
          "stroke-width": 2.5,
          "stroke-linejoin": "round",
        }),
        node("rect", { x: 49, y: 50, width: 22, height: 25, fill: "#ed9f3c" }),
        ...[29, 76].map((x) =>
          node("rect", {
            x,
            y: 43,
            width: 12,
            height: 14,
            fill: "#dff4ff",
            stroke: "#5c9de2",
            "stroke-width": 1.5,
          }),
        ),
        node("path", {
          d: "M55 15 V7 H65 V18",
          fill: "#df7090",
          stroke: "#b24a69",
          "stroke-width": 1.5,
        }),
      ],
    },
    garden: {
      label: "A garden with flowers",
      draw: () => [
        node("path", { d: "M18 67 Q60 53 102 67 V78 H18 Z", fill: "#9bce79" }),
        line(60, 40, 60, 68, "#3fae5a", 3),
        node("circle", { cx: 60, cy: 34, r: 9, fill: "#df7090" }),
        node("circle", { cx: 52, cy: 34, r: 6, fill: "#f080ac" }),
        node("circle", { cx: 68, cy: 34, r: 6, fill: "#f080ac" }),
        node("circle", { cx: 60, cy: 34, r: 4, fill: "#f7cf3c" }),
        node("path", {
          d: "M60 56 Q45 47 43 56 Q51 64 60 59 M60 62 Q75 51 79 60 Q72 68 60 65",
          fill: "#3fae5a",
        }),
        node("circle", { cx: 32, cy: 68, r: 4, fill: "#df7090" }),
        node("circle", { cx: 88, cy: 70, r: 4, fill: "#f7cf3c" }),
      ],
    },
    ball: {
      label: "A red ball",
      draw: () => [
        ball(60, 48, 28),
        path("M39 37 Q60 48 81 37 M39 59 Q60 48 81 59", "#fff", 2),
      ],
    },
    moon: {
      label: "A crescent moon in the night sky",
      draw: () => [
        node("circle", { cx: 55, cy: 42, r: 27, fill: "#f7cf3c" }),
        node("circle", { cx: 69, cy: 32, r: 25, fill: "#f8faff" }),
        ...[
          [30, 25],
          [91, 29],
          [84, 57],
          [39, 62],
        ].map(([cx, cy]) =>
          node("path", {
            d: `M${cx} ${cy - 4} L${cx + 1} ${cy - 1} L${cx + 4} ${cy} L${cx + 1} ${cy + 1} L${cx} ${cy + 4} L${cx - 1} ${cy + 1} L${cx - 4} ${cy} L${cx - 1} ${cy - 1} Z`,
            fill: "#f7cf3c",
          }),
        ),
      ],
    },
    star: {
      label: "A yellow star",
      draw: () => [
        node("path", {
          d: "M60 13 L69 35 L94 37 L75 53 L81 77 L60 64 L39 77 L45 53 L26 37 L51 35 Z",
          fill: "#f7cf3c",
          stroke: "#ed9f3c",
          "stroke-width": 2,
          "stroke-linejoin": "round",
        }),
      ],
    },
    sky: {
      label: "The blue sky with a cloud",
      draw: () => [
        node("rect", {
          x: 14,
          y: 13,
          width: 92,
          height: 64,
          rx: 12,
          fill: "#dff4ff",
        }),
        node("circle", { cx: 82, cy: 29, r: 10, fill: "#f7cf3c" }),
        node("path", {
          d: "M31 58 Q27 48 39 45 Q42 32 55 38 Q64 34 68 45 Q80 46 78 57 Q77 63 69 63 H39 Q32 63 31 58 Z",
          fill: "#fff",
        }),
      ],
    },
    cloud: {
      label: "A white cloud",
      draw: () => [
        node("path", {
          d: "M25 62 Q18 61 19 52 Q20 43 31 42 Q33 27 47 28 Q58 18 70 31 Q82 28 87 40 Q102 40 101 53 Q100 63 90 64 H31 Z",
          fill: "#fff",
          stroke: "#c5cce0",
          "stroke-width": 2.5,
          "stroke-linejoin": "round",
        }),
      ],
    },
    rain: {
      label: "Rain falling from a cloud",
      draw: () => [
        node("path", {
          d: "M27 42 Q20 40 22 32 Q23 24 33 23 Q35 10 47 14 Q58 6 67 18 Q80 15 83 26 Q96 27 94 38 Q92 45 84 45 H31 Z",
          fill: "#fff",
          stroke: "#c5cce0",
          "stroke-width": 2,
        }),
        ...[37, 54, 72, 87].map((x) =>
          node("path", {
            d: `M${x} 53 Q${x - 5} 61 ${x} 66 Q${x + 5} 61 ${x} 53 Z`,
            fill: "#5c9de2",
          }),
        ),
      ],
    },
    water: {
      label: "Blue water waves",
      draw: () => [
        node("path", {
          d: "M16 43 Q28 32 40 43 T64 43 T88 43 T112 43 V74 H16 Z",
          fill: "#80cfff",
        }),
        path("M18 53 Q30 43 42 53 T66 53 T90 53 T114 53", "#3f7fe0", 2.5),
        path("M12 64 Q24 54 36 64 T60 64 T84 64 T108 64", "#3f7fe0", 2.5),
      ],
    },
    pond: {
      label: "A small garden pond",
      draw: () => [
        node("ellipse", {
          cx: 60,
          cy: 59,
          rx: 39,
          ry: 16,
          fill: "#80cfff",
          stroke: "#3f7fe0",
          "stroke-width": 2,
        }),
        path("M34 58 Q42 52 50 58 T66 58 T82 58", "#dff4ff", 2),
        node("path", {
          d: "M35 48 Q31 34 36 25 M39 49 Q44 36 42 28 M85 48 Q91 35 89 26",
          fill: "none",
          stroke: "#3fae5a",
          "stroke-width": 3,
          "stroke-linecap": "round",
        }),
        node("ellipse", {
          cx: 34,
          cy: 48,
          rx: 8,
          ry: 3,
          fill: "#55bf68",
          transform: "rotate(-18 34 48)",
        }),
        node("ellipse", {
          cx: 87,
          cy: 48,
          rx: 8,
          ry: 3,
          fill: "#55bf68",
          transform: "rotate(18 87 48)",
        }),
      ],
    },
    snow: {
      label: "Snowflakes falling",
      draw: () => [
        ...[
          [34, 30],
          [61, 20],
          [87, 34],
          [46, 58],
          [78, 64],
        ]
          .map(([x, y]) => [
            line(x - 7, y, x + 7, y, "#5c9de2", 2),
            line(x, y - 7, x, y + 7, "#5c9de2", 2),
            line(x - 5, y - 5, x + 5, y + 5, "#5c9de2", 1.5),
            line(x - 5, y + 5, x + 5, y - 5, "#5c9de2", 1.5),
          ])
          .flat(),
      ],
    },
    wind: {
      label: "Wind blowing",
      draw: () => [
        path("M20 33 H81 Q94 33 91 23 Q89 17 82 20", "#5c9de2", 4),
        path("M14 48 H99 Q108 48 105 57 Q103 62 96 60", "#3f7fe0", 4),
        path("M27 64 H71 Q80 64 77 72 Q75 76 69 74", "#80cfff", 4),
      ],
    },
    fire: {
      label: "A small fire",
      draw: () => [
        node("path", {
          d: "M60 14 Q71 30 67 39 Q81 32 81 49 Q81 70 61 76 Q40 73 39 54 Q38 41 51 31 Q49 45 57 47 Q64 34 60 14 Z",
          fill: "#f5902f",
          stroke: "#d66e17",
          "stroke-width": 2,
          "stroke-linejoin": "round",
        }),
        node("path", {
          d: "M60 48 Q69 59 63 69 Q50 69 51 58 Q52 53 60 48 Z",
          fill: "#f7cf3c",
        }),
      ],
    },
    mountain: {
      label: "A mountain with a snowy top",
      draw: () => [
        node("path", {
          d: "M12 76 L48 24 L61 42 L73 18 L108 76 Z",
          fill: "#8b9bb3",
          stroke: "#64748b",
          "stroke-width": 2,
          "stroke-linejoin": "round",
        }),
        node("path", {
          d: "M39 37 L48 24 L57 38 L50 35 L46 40 Z M65 31 L73 18 L83 36 L75 32 L71 37 Z",
          fill: "#fff",
        }),
        node("path", {
          d: "M18 76 Q29 67 40 76 M80 76 Q91 68 102 76",
          fill: "#3fae5a",
        }),
      ],
    },
    river: {
      label: "A river flowing through green land",
      draw: () => [
        node("path", {
          d: "M13 18 Q51 22 45 42 Q39 61 68 64 Q91 67 105 77 H13 Z",
          fill: "#9bce79",
        }),
        node("path", {
          d: "M14 33 Q44 34 39 44 Q32 59 67 56 Q91 54 105 66 L105 77 Q83 65 64 66 Q27 64 33 45 Q36 39 14 42 Z",
          fill: "#5c9de2",
        }),
        path("M50 46 Q58 42 66 46", "#dff4ff", 2),
      ],
    },
    sea: {
      label: "Blue waves in the sea",
      draw: () => [
        node("rect", {
          x: 12,
          y: 24,
          width: 96,
          height: 52,
          rx: 10,
          fill: "#dff4ff",
        }),
        node("path", {
          d: "M12 47 Q24 36 36 47 T60 47 T84 47 T108 47 V76 H12 Z",
          fill: "#3f7fe0",
        }),
        path(
          "M14 57 Q26 47 38 57 T62 57 T86 57 T110 57 M12 67 Q24 57 36 67 T60 67 T84 67 T108 67",
          "#dff4ff",
          2,
        ),
      ],
    },
    beach: {
      label: "A sunny beach beside the sea",
      draw: () => [
        node("circle", { cx: 83, cy: 27, r: 12, fill: "#f7cf3c" }),
        node("path", {
          d: "M12 52 Q39 44 61 52 Q85 59 108 49 V77 H12 Z",
          fill: "#f2d39b",
        }),
        node("path", {
          d: "M12 46 Q24 39 36 46 T60 46 T84 46 T108 46 V58 Q83 66 61 57 Q38 48 12 60 Z",
          fill: "#5c9de2",
        }),
        path("M19 54 Q29 49 39 54 T59 54", "#dff4ff", 2),
      ],
    },
    apple: {
      label: "A red apple",
      draw: () => [
        node("path", {
          d: "M60 30 C40 16 25 31 31 51 C36 69 47 76 60 68 C73 76 84 69 89 51 C95 31 80 16 60 30 Z",
          fill: "#e5484d",
          stroke: "#b8323c",
          "stroke-width": 2,
        }),
        line(60, 31, 63, 20, "#8b5a35", 4),
        node("path", {
          d: "M62 24 Q73 14 81 20 Q73 29 62 26 Z",
          fill: "#3fae5a",
        }),
        node("ellipse", {
          cx: 46,
          cy: 43,
          rx: 5,
          ry: 10,
          fill: "#fff",
          opacity: 0.3,
        }),
      ],
    },
    book: {
      label: "An open book",
      draw: () => [
        node("path", {
          d: "M22 25 Q42 20 60 31 Q78 20 98 25 L98 68 Q77 64 60 76 Q43 64 22 68 Z",
          fill: "#fff",
          stroke: "#df7090",
          "stroke-width": 3,
          "stroke-linejoin": "round",
        }),
        line(60, 31, 60, 75, "#df7090", 2),
        line(32, 37, 49, 40, "#c5cce0", 2),
        line(32, 46, 49, 49, "#c5cce0", 2),
        line(71, 40, 88, 37, "#c5cce0", 2),
        line(71, 49, 88, 46, "#c5cce0", 2),
      ],
    },
    tree: {
      label: "A green tree",
      draw: () => [
        node("rect", {
          x: 54,
          y: 49,
          width: 12,
          height: 29,
          rx: 3,
          fill: "#8b5a35",
        }),
        node("circle", { cx: 60, cy: 35, r: 24, fill: "#3fae5a" }),
        node("circle", { cx: 43, cy: 43, r: 15, fill: "#55bf68" }),
        node("circle", { cx: 76, cy: 43, r: 15, fill: "#48b85f" }),
      ],
    },
    flower: {
      label: "A pink flower",
      draw: () => [
        line(60, 42, 60, 77, "#3fae5a", 4),
        node("path", {
          d: "M60 62 Q43 52 43 63 Q52 72 60 65 M60 68 Q77 55 78 66 Q70 75 60 70",
          fill: "#55bf68",
        }),
        ...[
          [60, 27],
          [48, 37],
          [72, 37],
          [52, 50],
          [68, 50],
        ].map(([cx, cy]) => node("circle", { cx, cy, r: 9, fill: "#f080ac" })),
        node("circle", { cx: 60, cy: 39, r: 7, fill: "#f7cf3c" }),
      ],
    },
    sun: {
      label: "A bright sun",
      draw: () => [
        ...Array.from({ length: 8 }, (_, i) => {
          const angle = (Math.PI * 2 * i) / 8;
          return line(
            60 + Math.cos(angle) * 28,
            42 + Math.sin(angle) * 28,
            60 + Math.cos(angle) * 37,
            42 + Math.sin(angle) * 37,
            "#f5902f",
            3,
          );
        }),
        node("circle", {
          cx: 60,
          cy: 42,
          r: 23,
          fill: "#f7cf3c",
          stroke: "#f5902f",
          "stroke-width": 2,
        }),
        node("circle", { cx: 53, cy: 40, r: 2, fill: "#8b5a35" }),
        node("circle", { cx: 67, cy: 40, r: 2, fill: "#8b5a35" }),
        path("M53 49 Q60 55 67 49", "#8b5a35", 2),
      ],
    },
    house: {
      label: "A small house",
      draw: () => [
        node("path", {
          d: "M24 43 L60 16 L96 43 V76 H24 Z",
          fill: "#fff0df",
          stroke: "#b8731d",
          "stroke-width": 3,
          "stroke-linejoin": "round",
        }),
        node("rect", {
          x: 52,
          y: 53,
          width: 16,
          height: 23,
          rx: 2,
          fill: "#ed9f3c",
        }),
        node("rect", {
          x: 33,
          y: 48,
          width: 12,
          height: 12,
          rx: 2,
          fill: "#dff4ff",
          stroke: "#5c9de2",
          "stroke-width": 2,
        }),
        node("rect", {
          x: 75,
          y: 48,
          width: 12,
          height: 12,
          rx: 2,
          fill: "#dff4ff",
          stroke: "#5c9de2",
          "stroke-width": 2,
        }),
      ],
    },
    dog: {
      label: "A friendly dog",
      draw: () => [
        node("ellipse", {
          cx: 59,
          cy: 52,
          rx: 28,
          ry: 19,
          fill: "#d9b27c",
          stroke: "#b88a52",
          "stroke-width": 2,
        }),
        node("circle", {
          cx: 82,
          cy: 40,
          r: 15,
          fill: "#d9b27c",
          stroke: "#b88a52",
          "stroke-width": 2,
        }),
        node("ellipse", {
          cx: 71,
          cy: 33,
          rx: 6,
          ry: 12,
          fill: "#b88a52",
          transform: "rotate(-25 71 33)",
        }),
        node("ellipse", {
          cx: 91,
          cy: 33,
          rx: 6,
          ry: 12,
          fill: "#b88a52",
          transform: "rotate(25 91 33)",
        }),
        node("circle", { cx: 87, cy: 38, r: 2, fill: "#4657bd" }),
        node("ellipse", { cx: 94, cy: 45, rx: 5, ry: 3, fill: "#4657bd" }),
        line(40, 64, 40, 77, "#b88a52", 5),
        line(72, 64, 72, 77, "#b88a52", 5),
        path("M31 49 Q20 42 23 34", "#b88a52", 4),
      ],
    },
    cat: {
      label: "A sitting cat",
      draw: () => [
        node("path", {
          d: "M39 39 L35 21 L51 31 Q60 28 69 31 L85 21 L81 41 Q88 50 83 63 Q77 77 60 77 Q43 77 37 63 Q32 50 39 39 Z",
          fill: "#f4a261",
          stroke: "#b8731d",
          "stroke-width": 2,
          "stroke-linejoin": "round",
        }),
        node("path", {
          d: "M48 46 L55 49 L51 53 Z M72 46 L65 49 L69 53 Z",
          fill: "#4657bd",
        }),
        node("path", {
          d: "M56 59 Q60 55 64 59 Q60 64 56 59 Z",
          fill: "#df7090",
        }),
        path("M60 62 Q57 68 51 65 M60 62 Q63 68 69 65", "#8b5a35", 1.8),
        path(
          "M48 59 L32 56 M48 63 L33 66 M72 59 L88 56 M72 63 L87 66",
          "#8b5a35",
          1.5,
        ),
      ],
    },
    frog: {
      label: "A green frog",
      draw: () => [
        node("ellipse", {
          cx: 60,
          cy: 55,
          rx: 30,
          ry: 20,
          fill: "#55bf68",
          stroke: "#258848",
          "stroke-width": 2,
        }),
        node("circle", {
          cx: 43,
          cy: 39,
          r: 11,
          fill: "#55bf68",
          stroke: "#258848",
          "stroke-width": 2,
        }),
        node("circle", {
          cx: 77,
          cy: 39,
          r: 11,
          fill: "#55bf68",
          stroke: "#258848",
          "stroke-width": 2,
        }),
        node("circle", { cx: 43, cy: 38, r: 3, fill: "#25272e" }),
        node("circle", { cx: 77, cy: 38, r: 3, fill: "#25272e" }),
        path("M47 58 Q60 69 73 58", "#258848", 2.5),
        node("ellipse", { cx: 35, cy: 72, rx: 11, ry: 5, fill: "#3fae5a" }),
        node("ellipse", { cx: 85, cy: 72, rx: 11, ry: 5, fill: "#3fae5a" }),
      ],
    },
    bird: {
      label: "A small blue bird",
      draw: () => [
        node("ellipse", {
          cx: 58,
          cy: 49,
          rx: 25,
          ry: 19,
          fill: "#5c9de2",
          stroke: "#3672b3",
          "stroke-width": 2,
        }),
        node("circle", {
          cx: 77,
          cy: 40,
          r: 13,
          fill: "#5c9de2",
          stroke: "#3672b3",
          "stroke-width": 2,
        }),
        node("path", { d: "M89 39 L103 44 L89 48 Z", fill: "#f5902f" }),
        node("circle", { cx: 80, cy: 37, r: 2, fill: "#25272e" }),
        node("path", {
          d: "M45 49 Q55 37 68 50 Q55 61 45 49 Z",
          fill: "#dff4ff",
          opacity: 0.8,
        }),
        line(51, 65, 48, 74, "#f5902f", 2),
        line(65, 65, 68, 74, "#f5902f", 2),
      ],
    },
    car: {
      label: "A small blue car",
      draw: () => [
        node("path", {
          d: "M25 57 L31 42 Q33 37 39 37 H72 Q78 37 82 44 L91 52 L96 55 V68 H24 V60 Q24 57 25 57 Z",
          fill: "#5c9de2",
          stroke: "#3672b3",
          "stroke-width": 2,
          "stroke-linejoin": "round",
        }),
        node("path", {
          d: "M39 41 H54 V52 H33 Z M59 41 H71 Q75 41 78 47 L81 52 H59 Z",
          fill: "#dff4ff",
          stroke: "#3672b3",
          "stroke-width": 1.5,
        }),
        node("circle", { cx: 39, cy: 68, r: 8, fill: "#4657bd" }),
        node("circle", { cx: 39, cy: 68, r: 3, fill: "#fff" }),
        node("circle", { cx: 79, cy: 68, r: 8, fill: "#4657bd" }),
        node("circle", { cx: 79, cy: 68, r: 3, fill: "#fff" }),
      ],
    },
  };

  const ART_ALIASES = {
    discovered: "discover",
    discovering: "discover",
    walked: "walk",
    walking: "walk",
    ran: "run",
    running: "run",
    jumped: "jump",
    jumping: "jump",
    read: "read",
    reading: "read",
    ate: "eat",
    eating: "eat",
    swam: "swim",
    swimming: "swim",
    wrote: "write",
    writing: "write",
    laughed: "laugh",
    laughing: "laugh",
    apples: "apple",
    books: "book",
    trees: "tree",
    flowers: "flower",
    dogs: "dog",
    cats: "cat",
    frogs: "frog",
    birds: "bird",
    cars: "car",
    boxes: "box",
    tables: "table",
    chairs: "chair",
    beds: "bed",
    doors: "door",
    windows: "window",
    bags: "bag",
    pens: "pen",
    pencils: "pencil",
    shoes: "shoe",
    hats: "hat",
    clocks: "clock",
    keys: "key",
    phones: "phone",
    cups: "cup",
    bottles: "bottle",
    eggs: "egg",
    fish: "fish",
    horses: "horse",
    cows: "cow",
    pigs: "pig",
    ducks: "duck",
    mice: "mouse",
    buses: "bus",
    trains: "train",
    planes: "plane",
    boats: "boat",
    bikes: "bike",
    gardens: "garden",
    ponds: "pond",
    mountains: "mountain",
    rivers: "river",
    beaches: "beach",
    stars: "star",
    clouds: "cloud",
    flowers: "flower",
    went: "go",
    going: "go",
    goes: "go",
    made: "make",
    making: "make",
  };

  function conceptArt(word) {
    const personIcon = (x, y, color = "#6274df", scale = 1) => [
      node("circle", {
        cx: x,
        cy: y - 10 * scale,
        r: 5 * scale,
        fill: "#f4c7a1",
        stroke: "#b87352",
        "stroke-width": 1,
      }),
      node("path", {
        d: `M${x} ${y - 4 * scale} L${x} ${y + 10 * scale} M${x} ${y} L${x - 8 * scale} ${y + 5 * scale} M${x} ${y} L${x + 8 * scale} ${y + 5 * scale} M${x} ${y + 10 * scale} L${x - 6 * scale} ${y + 20 * scale} M${x} ${y + 10 * scale} L${x + 6 * scale} ${y + 20 * scale}`,
        fill: "none",
        stroke: color,
        "stroke-width": 3 * scale,
        "stroke-linecap": "round",
      }),
    ];
    const relation = (label, shapes, connections = []) => ({
      label,
      svg: frame(label, [...shapes, ...connections]),
    });
    const dot = (x, y, color, radius = 11) =>
      node("circle", { cx: x, cy: y, r: radius, fill: color });
    const connector = (x1, y1, x2, y2, color = "#6274df") =>
      line(x1, y1, x2, y2, color, 3);

    if (["girl", "boy"].includes(word)) {
      const clothes = word === "girl" ? "#df7090" : "#5c9de2";
      const hair = word === "girl" ? "#8b5a35" : "#4657bd";
      return relation(`A ${word}`, [
        node("circle", {
          cx: 60,
          cy: 32,
          r: 18,
          fill: "#f4c7a1",
          stroke: "#b87352",
          "stroke-width": 2,
        }),
        node("path", {
          d: "M42 31 Q42 10 60 12 Q79 13 78 32 L73 26 Q64 31 48 24 Z",
          fill: hair,
        }),
        node("circle", { cx: 54, cy: 33, r: 2, fill: "#4657bd" }),
        node("circle", { cx: 66, cy: 33, r: 2, fill: "#4657bd" }),
        node("path", {
          d: "M42 76 Q43 54 60 53 Q77 54 78 76 Z",
          fill: clothes,
        }),
      ]);
    }
    if (
      ["i", "you", "he", "she", "it", "we", "they", "friend"].includes(word)
    ) {
      const count =
        word === "we" || word === "they" || word === "friend" ? 2 : 1;
      const xs = count === 1 ? [60] : [45, 75];
      const people = xs.flatMap((x, i) =>
        personIcon(x, 42, i ? "#df7090" : "#6274df", 1.15),
      );
      if (word === "i")
        people.push(
          node("path", {
            d: "M87 30 Q80 19 70 27",
            fill: "none",
            stroke: "#f5902f",
            "stroke-width": 2.5,
          }),
          arrow(85, 29, 68, 34),
        );
      if (word === "you") people.push(arrow(91, 40, 72, 40));
      if (word === "he" || word === "she" || word === "it")
        people.push(
          node("path", {
            d: "M83 25 L94 25 L94 47",
            fill: "none",
            stroke: "#9aa3b0",
            "stroke-width": 2,
            "stroke-dasharray": "3 3",
          }),
        );
      return relation(
        word === "friend"
          ? "Two friends"
          : `${word}: a person or people in a sentence`,
        people,
      );
    }
    if (["a", "an", "the"].includes(word)) {
      const specific = word === "the";
      return relation(
        specific ? "One particular thing" : "One thing, not a particular one",
        [
          dot(specific ? 60 : 38, 45, specific ? "#df7090" : "#5c9de2", 14),
          dot(specific ? 34 : 60, 45, specific ? "#cbd3e2" : "#cbd3e2", 11),
          dot(specific ? 86 : 82, 45, "#cbd3e2", 11),
          ...(specific
            ? [
                node("path", {
                  d: "M55 23 L60 16 L65 23",
                  fill: "none",
                  stroke: "#df7090",
                  "stroke-width": 3,
                  "stroke-linecap": "round",
                }),
              ]
            : []),
        ],
      );
    }
    if (
      ["and", "with", "of", "or", "but", "because", "although", "if"].includes(
        word,
      )
    ) {
      const labels = {
        and: "Two ideas joined",
        with: "Two things together",
        of: "One thing connected to a group",
        or: "A choice between two ideas",
        but: "Two contrasting ideas",
        because: "A reason leads to a result",
        although: "Two ideas that contrast",
        if: "A condition leads to a result",
      };
      const left = dot(34, 45, "#5c9de2");
      const right = dot(86, 45, "#df7090");
      let middle = [];
      let links = [];
      if (["and", "with", "of"].includes(word)) {
        links = [connector(45, 45, 75, 45)];
        middle = [dot(60, 45, "#6274df", 5)];
      } else if (word === "or") {
        links = [
          connector(43, 41, 55, 27),
          connector(43, 49, 55, 63),
          arrow(64, 27, 74, 27),
          arrow(64, 63, 74, 63),
        ];
        middle = [
          node("circle", { cx: 60, cy: 27, r: 5, fill: "#3fae5a" }),
          node("circle", { cx: 60, cy: 63, r: 5, fill: "#f5902f" }),
        ];
      } else {
        links = [
          arrow(
            46,
            45,
            74,
            45,
            word === "because" || word === "if" ? "#3fae5a" : "#df7090",
          ),
        ];
        middle = [
          node("path", {
            d: "M60 26 L64 38 L77 38 L67 46 L71 59 L60 52 L49 59 L53 46 L43 38 L56 38 Z",
            fill: word === "because" || word === "if" ? "#3fae5a" : "#f7cf3c",
          }),
        ];
      }
      return relation(labels[word], [left, right, ...middle], links);
    }
    if (["at", "here", "there", "this", "that"].includes(word)) {
      const distant = word === "there" || word === "that";
      const x = distant ? 88 : 37;
      const place = node("path", {
        d: `M${x} 63 Q${x - 18} 42 ${x - 18} 31 A18 18 0 1 1 ${x + 18} 31 Q${x + 18} 42 ${x} 63 Z`,
        fill: "#df7090",
        stroke: "#b24a69",
        "stroke-width": 2,
      });
      const center = node("circle", { cx: x, cy: 31, r: 6, fill: "#fff" });
      const people = personIcon(distant ? 31 : 82, 52, "#6274df", 0.9);
      const desc = {
        at: "A point on a map",
        here: "A place close to us",
        there: "A place farther away",
        this: "One thing close to us",
        that: "One thing farther away",
      }[word];
      return relation(desc, [place, center, ...people]);
    }
    if (["to", "from", "by"].includes(word)) {
      const forward = word === "to";
      const arrowShape = forward
        ? arrow(33, 45, 84, 45)
        : arrow(84, 45, 33, 45);
      const people = [
        ...personIcon(forward ? 25 : 91, 53, "#6274df", 0.8),
        ...personIcon(forward ? 94 : 27, 53, "#df7090", 0.8),
      ];
      return relation(
        word === "by"
          ? "A person doing an action"
          : forward
            ? "Movement toward a place"
            : "Movement away from a place",
        [...people, dot(59, 45, "#f7cf3c", 5)],
        [arrowShape],
      );
    }
    if (word === "for") {
      return relation("A gift for someone", [
        node("rect", {
          x: 39,
          y: 38,
          width: 42,
          height: 34,
          rx: 4,
          fill: "#df7090",
          stroke: "#b24a69",
          "stroke-width": 2,
        }),
        node("rect", { x: 56, y: 38, width: 8, height: 34, fill: "#f7cf3c" }),
        node("rect", { x: 39, y: 49, width: 42, height: 7, fill: "#f7cf3c" }),
        path(
          "M60 38 Q42 32 48 25 Q55 22 60 38 Q65 22 72 25 Q78 32 60 38",
          "#df7090",
          2.5,
        ),
        arrow(83, 55, 96, 55),
      ]);
    }
    if (["is", "are", "was", "were", "be"].includes(word)) {
      const past = word === "was" || word === "were";
      const figures = [
        ...personIcon(38, 48, "#6274df", 0.8),
        ...personIcon(82, 48, "#df7090", 0.8),
      ];
      const equal = [
        line(53, 40, 67, 40, "#4657bd", 3),
        line(53, 47, 67, 47, "#4657bd", 3),
      ];
      if (past)
        return relation("A form of ‘be’ in the past", [
          ...figures,
          ...equal,
          line(26, 72, 94, 72, "#9aa3b0", 2),
          dot(42, 72, "#6274df", 4),
          dot(76, 72, "#df7090", 4),
        ]);
      return relation("A form of the verb ‘be’", [...figures, ...equal]);
    }
    if (word === "not") {
      return relation("Not: a symbol for no", [
        node("circle", {
          cx: 60,
          cy: 45,
          r: 27,
          fill: "#fff",
          stroke: "#df7090",
          "stroke-width": 5,
        }),
        line(41, 64, 79, 26, "#df7090", 5),
        node("path", {
          d: "M50 45 H70",
          stroke: "#6274df",
          "stroke-width": 5,
          "stroke-linecap": "round",
        }),
      ]);
    }
    if (["very", "big", "tiny"].includes(word)) {
      const small = word === "tiny";
      const circles = small
        ? [dot(47, 51, "#5c9de2", 6), dot(75, 51, "#5c9de2", 22)]
        : [dot(43, 51, "#5c9de2", 22), dot(82, 51, "#5c9de2", 7)];
      return relation(
        small ? "Compare: tiny and big" : "Compare: big and tiny",
        circles,
      );
    }
    if (["good", "happy", "afraid", "curious", "beautiful"].includes(word)) {
      if (word === "beautiful") {
        const art = OBJECTS.flower;
        return relation("A beautiful flower", art.draw());
      }
      if (word === "curious") {
        const art = ACTIONS.look;
        return relation("A curious person looking closely", art.draw());
      }
      const face = [
        node("circle", {
          cx: 60,
          cy: 45,
          r: 29,
          fill: word === "afraid" ? "#f4c7a1" : "#f7d9a8",
          stroke: "#b87352",
          "stroke-width": 2,
        }),
        node("circle", { cx: 50, cy: 39, r: 2.5, fill: "#4657bd" }),
        node("circle", { cx: 70, cy: 39, r: 2.5, fill: "#4657bd" }),
      ];
      if (word === "happy")
        face.push(path("M48 53 Q60 68 72 53", "#b24a69", 3));
      else if (word === "afraid")
        face.push(
          path("M50 59 Q60 49 70 59", "#b24a69", 3),
          line(45, 30, 53, 33, "#b87352", 2),
          line(67, 33, 75, 30, "#b87352", 2),
        );
      else face.push(path("M51 56 Q60 52 69 56", "#b24a69", 2.5));
      if (word === "good")
        face.push(
          node("path", {
            d: "M46 69 Q60 78 74 69",
            fill: "none",
            stroke: "#3fae5a",
            "stroke-width": 3,
          }),
        );
      return relation(
        {
          good: "A smiling face",
          happy: "A happy face",
          afraid: "A worried face",
        }[word],
        face,
      );
    }
    if (word === "bright") {
      const rays = Array.from({ length: 8 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 8;
        return line(
          60 + Math.cos(angle) * 29,
          44 + Math.sin(angle) * 29,
          60 + Math.cos(angle) * 39,
          44 + Math.sin(angle) * 39,
          "#f5902f",
          3,
        );
      });
      return relation("A bright shining light", [
        ...rays,
        node("circle", {
          cx: 60,
          cy: 44,
          r: 23,
          fill: "#f7cf3c",
          stroke: "#ed9f3c",
          "stroke-width": 2,
        }),
        node("path", {
          d: "M48 44 L56 52 L73 34",
          fill: "none",
          stroke: "#fff",
          "stroke-width": 4,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
      ]);
    }
    if (["quickly", "slowly"].includes(word)) {
      const quick = word === "quickly";
      const lines = quick
        ? [
            line(21, 33, 42, 33, "#f5902f", 3),
            line(15, 45, 41, 45, "#f5902f", 3),
            line(23, 57, 42, 57, "#f5902f", 3),
          ]
        : [
            node("circle", {
              cx: 59,
              cy: 48,
              r: 25,
              fill: "#fff",
              stroke: "#6274df",
              "stroke-width": 3,
            }),
            line(59, 48, 59, 31, "#4657bd", 3),
            line(59, 48, 72, 48, "#4657bd", 3),
          ];
      return relation(quick ? "Fast movement" : "A clock moving slowly", [
        ...lines,
        arrow(44, 49, 97, 49),
      ]);
    }
    if (word === "today") {
      return relation("A calendar for today", [
        node("rect", {
          x: 31,
          y: 22,
          width: 58,
          height: 54,
          rx: 5,
          fill: "#fff",
          stroke: "#6274df",
          "stroke-width": 3,
        }),
        node("rect", {
          x: 31,
          y: 22,
          width: 58,
          height: 13,
          rx: 4,
          fill: "#df7090",
        }),
        line(45, 17, 45, 28, "#4657bd", 3),
        line(75, 17, 75, 28, "#4657bd", 3),
        node("circle", { cx: 60, cy: 54, r: 10, fill: "#f7cf3c" }),
      ]);
    }
    if (word === "cold") {
      return relation("A snowflake for cold weather", [
        line(60, 19, 60, 72, "#5c9de2", 3),
        line(37, 31, 83, 60, "#5c9de2", 3),
        line(37, 60, 83, 31, "#5c9de2", 3),
        ...[
          [60, 19],
          [60, 72],
          [37, 31],
          [83, 60],
          [37, 60],
          [83, 31],
        ].map(([x, y]) =>
          node("circle", { cx: x, cy: y, r: 3, fill: "#5c9de2" }),
        ),
      ]);
    }
    if (word === "food") {
      return relation("A plate with food", [
        node("circle", {
          cx: 60,
          cy: 47,
          r: 31,
          fill: "#fff",
          stroke: "#c5cce0",
          "stroke-width": 3,
        }),
        node("circle", {
          cx: 60,
          cy: 47,
          r: 21,
          fill: "#e2f6f1",
          stroke: "#26a58d",
          "stroke-width": 2,
        }),
        node("circle", { cx: 52, cy: 43, r: 6, fill: "#f7cf3c" }),
        node("circle", { cx: 68, cy: 52, r: 7, fill: "#e5484d" }),
        node("path", {
          d: "M60 35 Q70 31 72 39 Q65 44 60 35",
          fill: "#3fae5a",
        }),
      ]);
    }
    return null;
  }

  function frame(label, children) {
    const svg = node(
      "svg",
      {
        viewBox: "0 0 120 90",
        role: "img",
        "aria-label": label,
        focusable: "false",
      },
      [
        node("line", {
          x1: 6,
          y1: 80,
          x2: 114,
          y2: 80,
          stroke: "#cbd3e2",
          "stroke-width": 2,
          "stroke-linecap": "round",
        }),
        ...children,
      ],
    );
    return svg;
  }

  function colorArt(word) {
    const fill = COLORS[word];
    return {
      label: `${word} colour sample`,
      svg: frame(`${word} colour sample`, [
        node("rect", {
          x: 22,
          y: 16,
          width: 76,
          height: 52,
          rx: 12,
          fill,
          stroke: "#c3cbdb",
          "stroke-width": 2,
        }),
        node("rect", {
          x: 30,
          y: 22,
          width: 30,
          height: 8,
          rx: 4,
          fill: "#fff",
          opacity: 0.35,
        }),
      ]),
    };
  }

  function numberArt(word) {
    const count = NUMBERS[word];
    const perRow = count > 5 ? 5 : count;
    const rows = Math.ceil(count / perRow);
    const gap = 18;
    const dots = [];
    for (let i = 0; i < count; i += 1) {
      const row = Math.floor(i / perRow);
      const inRow = row === rows - 1 ? count - row * perRow : perRow;
      const col = i % perRow;
      const x = 60 + (col - (inRow - 1) / 2) * gap;
      const y = rows === 1 ? 42 : 28 + row * gap;
      dots.push(node("circle", { cx: x, cy: y, r: 7, fill: "#6274df" }));
    }
    return {
      label: `${count} dots`,
      svg: frame(`${count} ${count === 1 ? "dot" : "dots"}`, dots),
    };
  }

  function create(word) {
    const key = String(word || "").toLowerCase();
    const artKey = ART_ALIASES[key] || key;
    if (Object.prototype.hasOwnProperty.call(COLORS, artKey))
      return colorArt(artKey);
    if (Object.prototype.hasOwnProperty.call(NUMBERS, artKey))
      return numberArt(artKey);
    const concept = conceptArt(artKey);
    if (concept) return concept;
    const illustration = ACTIONS[artKey] || OBJECTS[artKey];
    if (illustration)
      return {
        label: illustration.label,
        svg: frame(illustration.label, illustration.draw()),
      };
    let scene = Object.prototype.hasOwnProperty.call(SCENES, artKey)
      ? SCENES[artKey]
      : null;
    if (scene && scene.alias)
      scene = { ...SCENES[scene.alias], label: scene.label };
    if (!scene) return null;
    return { label: scene.label, svg: frame(scene.label, scene.draw()) };
  }

  window.VisualVocabArt = { create };
})();
