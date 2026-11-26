#!/usr/bin/env python3
"""Standardize the site chrome to match the homepage's header and footer."""
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))

HEADER_TEMPLATE = """<header>
      <div class="container">
        <nav class="navbar">
          <a href="{P}index.html" class="logo-container">
            <img
              src="{P}images/1.png"
              alt="ESL Fun Online Logo"
              class="logo-image"
              width="40"
              height="40"
            />
            <span class="logo-text">ESL Fun Online</span>
          </a>

          <ul
            class="nav-links"
            id="navLinks"
            role="menubar"
            aria-label="Main navigation"
          >
            <li class="nav-item" role="none">
              <a href="{P}index.html" class="nav-link" role="menuitem">
                <i class="fas fa-home"></i>
                Home
              </a>
            </li>
            <li class="nav-item" role="none">
              <a href="{P}games/games.html" class="nav-link" role="menuitem">
                <i class="fas fa-dice"></i>
                Games
              </a>
            </li>
            <li class="nav-item" role="none">
              <a href="{P}resources/index.html" class="nav-link" role="menuitem">
                <i class="fas fa-book-open"></i>
                Resources
              </a>
            </li>
            <li class="nav-item" role="none">
              <a href="{P}downloads/index.html" class="nav-link" role="menuitem">
                <i class="fas fa-download" aria-hidden="true"></i>
                Downloads
              </a>
            </li>
            <li class="nav-item" role="none">
              <a href="{P}teacher-hub/index.html" class="nav-link" role="menuitem">
                <i class="fas fa-chalkboard-user"></i>
                Teacher
              </a>
            </li>
            <li class="nav-item" role="none">
              <a href="{P}resources/lessons-and-blog/blog.html" class="nav-link" role="menuitem">
                <i class="fas fa-blog"></i>
                Blog
              </a>
            </li>
          </ul>

          <div class="controls">
            <button
              class="control-btn theme-toggle"
              id="themeToggle"
              aria-label="Toggle dark mode"
            >
              <i class="fas fa-moon"></i>
            </button>
          </div>
          <button
            class="control-btn mobile-toggle"
            id="mobileToggle"
            aria-label="Toggle mobile menu"
          >
            <i class="fas fa-bars"></i>
          </button>
        </nav>
      </div>
    </header>"""

FOOTER_TEMPLATE = """<footer>
      <div class="container">
        <div class="footer-content">
          <!-- Brand Section -->
          <div class="footer-section footer-brand">
            <div class="brand-header">
              <picture>
                <source
                  srcset="{P}images/logo-optimized.webp"
                  type="image/webp"
                />
                <img
                  src="{P}images/logo-optimized.png"
                  alt="ESL Fun Online"
                  class="footer-logo"
                  loading="lazy"
                  decoding="async"
                  width="40"
                  height="40"
                />
              </picture>
              <h3>ESL Fun Online</h3>
            </div>
            <p>
              Transform your English and coding skills with our premium
              interactive resources.
            </p>
          </div>

          <!-- English Learning Section -->
          <div class="footer-section">
            <h3><i class="fas fa-graduation-cap"></i> English</h3>
            <ul>
              <li>
                <a href="{P}resources/english/grammar.html"
                  ><i class="fas fa-spell-check"></i><span>Grammar</span></a
                >
              </li>
              <li>
                <a href="{P}resources/english/vocabguide.html"
                  ><i class="fas fa-book-open"></i><span>Vocabulary</span></a
                >
              </li>
              <li>
                <a href="{P}resources/business/presentation-coach.html"
                  ><i class="fas fa-handshake"></i><span>Business</span></a
                >
              </li>
            </ul>
          </div>

          <!-- Quick Links Section -->
          <div class="footer-section">
            <h3><i class="fas fa-link"></i> Quick Links</h3>
            <ul>
              <li>
                <a href="{P}resources/index.html"
                  ><i class="fas fa-book-open"></i><span>Resources</span></a
                >
              </li>
              <li>
                <a href="{P}games/games.html"
                  ><i class="fas fa-gamepad"></i><span>Games</span></a
                >
              </li>
              <li>
                <a href="{P}teacher-hub/index.html"
                  ><i class="fas fa-tools"></i><span>Tools</span></a
                >
              </li>
              <li>
                <a href="{P}resources/lessons-and-blog/blog.html"
                  ><i class="fas fa-book-open"></i><span>Blog</span></a
                >
              </li>
            </ul>
          </div>
        </div>

        <!-- Footer Bottom -->
        <div class="footer-bottom">
          <div class="footer-bottom-center">
            <div class="footer-links">
              <a href="{P}privacy.html"
                ><i class="fas fa-shield-alt"></i>Privacy</a
              >
              <a href="{P}terms.html"
                ><i class="fas fa-file-contract"></i>Terms</a
              >
              <a href="{P}cookies.html"
                ><i class="fas fa-cookie-bite"></i>Cookies</a
              >
            </div>
          </div>

          <div class="footer-bottom-left">
            <p>
              &copy; 2026 <strong>ESL Fun Online</strong>. All rights reserved.
            </p>
            <p class="footer-subtitle">Empowering learners worldwide</p>
          </div>
        </div>
      </div>
    </footer>"""

HEADER_RE = re.compile(r"<header\b[^>]*>[\s\S]*?</header>", re.IGNORECASE)
FOOTER_RE = re.compile(r"<footer\b[^>]*>[\s\S]*?</footer>", re.IGNORECASE)
BODY_OPEN_RE = re.compile(r"<body\b[^>]*>", re.IGNORECASE)
BODY_CLOSE_RE = re.compile(r"</body\s*>", re.IGNORECASE)
HEAD_CLOSE_RE = re.compile(r"</head\s*>", re.IGNORECASE)
MAIN_RE = re.compile(r"<main\b([^>]*)>", re.IGNORECASE)

SKIP_FILES = {
    "standardize_header_footer.py",
  "header-template.html",
  "idioms-grid-section.html",
  "idioms-compact.html",
}

SKIP_DIRS = {".git", "node_modules", ".dev-files", ".venv", "__pycache__"}
SKIP_PATH_PREFIXES = (
  "downloads/flashcards/",
  "downloads/speaking-cards/",
  "downloads/worksheets/",
)


def get_prefix(filepath):
    d = os.path.dirname(filepath)
    rel = os.path.relpath(ROOT, d)
    if rel == ".":
        return ""
    return rel.replace(os.sep, "/") + "/"


def is_site_header(inner):
  inner = inner.lower()
  return "<nav" in inner and (
    ("navbar" in inner and "nav-links" in inner)
    or ("esl fun online" in inner and "index.html" in inner)
  )


def is_site_footer(inner):
  inner = inner.lower()
  return "footer-content" in inner or (
    "esl fun online" in inner and ("privacy" in inner or "games" in inner)
  )


def should_skip(filepath):
  rel = os.path.relpath(filepath, ROOT).replace(os.sep, "/")
  parts = rel.split("/")
  if filepath.endswith(".html") is False or os.path.basename(filepath) in SKIP_FILES:
    return True
  if any(part in SKIP_DIRS or part.startswith(".") for part in parts[:-1]):
    return True
  if rel.startswith("games/") and rel != "games/games.html":
    if rel.endswith("/play.html") or (rel.count("/") == 1 and rel.endswith(".html")):
      return True
    if rel.endswith("/index.html"):
      try:
        with open(filepath, "r", encoding="utf-8", errors="ignore") as source_file:
          game_page = source_file.read()
      except OSError:
        return True
      has_play_link = re.search(
        r"href=['\"][^'\"]*play\.html(?:[?#][^'\"]*)?['\"]",
        game_page,
        re.IGNORECASE,
      )
      is_interactive_screen = bool(
        re.search(
          r"data-game-root|id=['\"][^'\"]*(?:game-board|game-container|game-root)['\"]",
          game_page,
          re.IGNORECASE,
        )
      )
      if not has_play_link or is_interactive_screen:
        return True
    else:
      return True
  if any(rel.startswith(prefix) for prefix in SKIP_PATH_PREFIXES):
    return True
  if "_archive" in parts or "backup" in rel.lower() or "-old" in os.path.basename(rel).lower():
    return True
  return False


def add_skip_link_and_target(content):
  main_match = MAIN_RE.search(content)
  if main_match and 'id="main-content"' not in main_match.group(1):
    if not re.search(r"\bid=['\"]main-content['\"]", content, re.IGNORECASE):
      attrs = main_match.group(1)
      content = (
        content[: main_match.start(1)]
        + attrs
        + ' id="main-content"'
        + content[main_match.end(1) :]
      )
  elif not main_match and not re.search(
    r"\bid=['\"]main-content['\"]", content, re.IGNORECASE
  ):
    body_match = BODY_OPEN_RE.search(content)
    if body_match and not re.search(r"\bid=", body_match.group(0), re.IGNORECASE):
      content = (
        content[: body_match.start()]
        + body_match.group(0)[:-1]
        + ' id="main-content">'
        + content[body_match.end() :]
      )

  if 'class="skip-link"' in content or "class='skip-link'" in content:
    return content
  body_match = BODY_OPEN_RE.search(content)
  if body_match:
    insertion = '<a class="skip-link" href="#main-content">Skip to content</a>\n    '
    content = content[: body_match.end()] + "\n    " + insertion + content[body_match.end() :]
  return content


def ensure_shared_assets(content, prefix):
    additions = []
    if not re.search(
        r"href=['\"][^'\"]*header(?:-consolidated)?\.css", content, re.IGNORECASE
    ):
        additions.append(
            f'<link rel="stylesheet" href="{prefix}css/header-consolidated.css?v=20261125-global-chrome" />'
        )
    if not re.search(r"font-?awesome|all\.min\.css", content, re.IGNORECASE):
        additions.append(
            '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />'
        )
    if additions:
        head_end = HEAD_CLOSE_RE.search(content)
        if head_end:
            content = (
                content[: head_end.start()]
                + "\n    "
                + "\n    ".join(additions)
                + "\n  "
                + content[head_end.start() :]
            )

    if not re.search(r"js/navigation\.js", content, re.IGNORECASE):
        body_end = BODY_CLOSE_RE.search(content)
        if body_end:
            script = (
                f'<script src="{prefix}js/navigation.js?v=20261124-downloads" defer></script>\n    '
            )
            content = content[: body_end.start()] + script + content[body_end.start() :]
    return content


def replace_outer_chrome(content, pattern, replacement, before_main):
    main_match = MAIN_RE.search(content)
    main_end = re.search(r"</main\s*>", content, re.IGNORECASE)
    if before_main:
        boundary = main_match.start() if main_match else len(content)
        matches = [match for match in pattern.finditer(content) if match.start() < boundary]
    else:
        boundary = main_end.end() if main_end else 0
        matches = [match for match in pattern.finditer(content) if match.start() >= boundary]
        if not matches:
            matches = [
                match
                for match in pattern.finditer(content)
                if "footer-content" in match.group(0).lower()
            ]

    if not matches:
        return content, False

    for index, match in reversed(list(enumerate(matches))):
        value = replacement if index == 0 else ""
        content = content[: match.start()] + value + content[match.end() :]
    return content, True


def process_file(filepath, dry_run=False):
    with open(filepath, "r", encoding="utf-8", errors="ignore") as source_file:
        original = content = source_file.read()

    prefix = get_prefix(filepath)
    header_html = HEADER_TEMPLATE.format(P=prefix)
    footer_html = FOOTER_TEMPLATE.format(P=prefix)

    header_count = footer_count = 0
    content, replaced_header = replace_outer_chrome(
        content, HEADER_RE, header_html, before_main=True
    )
    if replaced_header:
        header_count = 1
    else:
        header_match = next(
            (match for match in HEADER_RE.finditer(content) if is_site_header(match.group(0))),
            None,
        )
        if header_match:
            content = (
                content[: header_match.start()]
                + header_html
                + content[header_match.end() :]
            )
            header_count = 1
        else:
            content = add_skip_link_and_target(content)
            body_match = BODY_OPEN_RE.search(content)
            if body_match:
                insertion = body_match.end()
                skip_match = re.search(
                    r'<a\b[^>]*class=["\'][^"\']*skip-link[^"\']*["\'][^>]*>[\s\S]*?</a\s*>',
                    content[insertion:],
                    re.IGNORECASE,
                )
                if skip_match:
                    insertion += skip_match.end()
                content = (
                    content[:insertion]
                    + "\n    "
                    + header_html
                    + '\n    <div aria-hidden="true" style="height: 70px"></div>'
                    + content[insertion:]
                )
                header_count = 1

    content, replaced_footer = replace_outer_chrome(
        content, FOOTER_RE, footer_html, before_main=False
    )
    if replaced_footer:
        footer_count = 1
    else:
        footer_match = next(
            (match for match in FOOTER_RE.finditer(content) if is_site_footer(match.group(0))),
            None,
        )
        if footer_match:
            content = (
                content[: footer_match.start()]
                + footer_html
                + content[footer_match.end() :]
            )
            footer_count = 1
        else:
            body_end = BODY_CLOSE_RE.search(content)
            if body_end:
                content = (
                    content[: body_end.start()]
                    + "\n    "
                    + footer_html
                    + "\n  "
                    + content[body_end.start() :]
                )
                footer_count = 1

    content = ensure_shared_assets(content, prefix)

    if content != original and not dry_run:
        with open(filepath, "w", encoding="utf-8") as destination:
            destination.write(content)

    return header_count, footer_count


def main():
    import sys
    dry_run = "--dry-run" in sys.argv

    total_files = 0
    header_updated = 0
    footer_updated = 0
    no_match = []

    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for filename in filenames:
            filepath = os.path.join(dirpath, filename)
            if should_skip(filepath):
                continue
            total_files += 1
            h, f_ = process_file(filepath, dry_run=dry_run)
            if h:
                header_updated += 1
            if f_:
                footer_updated += 1
            if not h and not f_:
                no_match.append(os.path.relpath(filepath, ROOT))

    print(f"{'[DRY RUN] ' if dry_run else ''}Total HTML files scanned: {total_files}")
    print(f"Headers updated: {header_updated}")
    print(f"Footers updated: {footer_updated}")
    print(f"Files with NO header/footer match ({len(no_match)}):")
    for p in no_match:
        print(f"  - {p}")


if __name__ == "__main__":
    main()
