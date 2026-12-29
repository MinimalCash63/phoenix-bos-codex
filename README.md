# Brotherhood of Steel Codex

A small terminal-style website that holds the faction's Codex. It is plain
HTML, CSS and JavaScript, so there is nothing to install or build.

## Changing the words

Everything you can read on the site is in **`content.js`**. Open it in any text
editor (or edit it straight on GitHub with the pencil button). The top of that
file explains the format.

Anything written in `[[double square brackets]]` is a placeholder that still
needs filling in. It shows up highlighted on the site so it is easy to spot.

## What the other files are

| File | What it does |
| --- | --- |
| `index.html` | The page skeleton and the emblem. |
| `css/style.css` | Colours, fonts and layout. The colours are at the very top. |
| `js/codex.js` | Page turning, the typing effect, sound and the toggles. |

## Looking at it on your own computer

Double-clicking `index.html` works. If you would rather run a local server:

```
python -m http.server 8000
```

then open http://localhost:8000.

## Publishing

The site is served by GitHub Pages from the main branch. Any change pushed (or
saved on GitHub) goes live a minute or so later.

---

Fan-made for a Fallout roleplay community. Fallout and the Brotherhood of Steel
belong to Bethesda Softworks; this site is not affiliated with them.
