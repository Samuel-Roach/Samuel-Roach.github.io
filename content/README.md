# Content

Everything in `career/`, `projects/`, `reviews/`, and `home.md` is a markdown
file with frontmatter. Edit it, run `npm run build` (or just `npm run dev`),
and it shows up on the site — no code changes needed.

## home.md

Drives the Home page hero: the big tagline, the intro paragraph, and the
Based/Role/Focus panel.

```md
---
tagline:
  - "Software engineer."
  - "Builder of small, precise things."
based: United Kingdom
role: Platform Engineer, Appear
focus: Python · C++ · SQL
---
The intro paragraph, shown under the tagline. Markdown is fine here.
```

`tagline` can be one line or several — each item renders on its own line.

## contact.md

Drives the /contact page.

```md
---
heading: Let's talk.
email: hello@samuel-roach.com
links:
  - label: GitHub
    url: https://github.com/you
---
Optional intro paragraph shown above the email. Leave the body empty to
skip it.
```

## career/*.md

```md
---
role: Software Engineer
org: Sophos
start: "2022-09"
end: present        # or an end date like "2022-08"
summary: One-line summary shown on the Home page timeline.
---
Full write-up shown on the /career page. Markdown is fine here —
headings, bullet lists, links, etc.
```

Entries are sorted with "present" first, then by `start` descending.

## projects/*.md

```md
---
title: ergast-py
stack: Python · PyPI
summary: One-line summary shown on Home and in the project list.
order: 1             # lower numbers first
links:
  - label: GitHub
    url: https://github.com/you/your-project
---
Full write-up shown on the /projects page.
```

## reviews/*.md

The review "kind" is a free field — book, film, series, album, game,
restaurant, whatever. `rating` supports halves (e.g. `4.5`).

```md
---
title: Dune: Part Two
kind: Film
rating: 4.5
date: "2026-02-10"
summary: One-line summary shown in review cards and the review list.
---
Full review shown on its own page at /reviews/<filename-without-.md>.
```

This folder currently has no reviews in it — add your own whenever you're
ready and they'll appear on the Reviews page automatically.
