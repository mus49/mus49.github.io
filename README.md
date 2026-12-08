# mus49.github.io

Personal profile page for Harsh Vardhan. Plain HTML and CSS — no build step, no framework.

```
index.html    homepage: entry, research, curriculum
writing.html  prose & verse (essay list, poem excerpts)
poems.html    full poems, one article per poem
style.css     the whole stylesheet (shared)
site.js       theme toggle + BibTeX copy (shared)
```

## Editing

`index.html` has three parts, each a commented block; `writing.html` holds Prose & Verse:

- **Entry**: the homepage, set as a dictionary headword. Senses are `ol.senses > li`.
- **Research**: one `li` per line of research (not per paper) in `ol.sutras`: a one-line `.sutra` plus its
  `.bhasya` commentary, ending in one `p.ref` per paper that links to `#<id>`. Numbering in Devanagari is
  automatic. A new paper goes into the **publication list** (`details.pubs` at the end of the section): a
  `<dt>` year + `<dd id="<id>">` with authors, title, venue, links and BibTeX, newest first.
- **Prose & Verse**: an open book. Essays go on the verso (`ol.essays`); when one goes live, wrap its
  title in a Substack link. Each poem is two pastes: an `<li>` on the recto of `writing.html` (title,
  two highlight lines, date; linked to `poems.html#<id>`) and an `<article id="<id>" class="poem">` in
  `poems.html` (template in a comment; add `lang="hi"` for Hindi; line breaks are kept as typed).
- **Curriculum**: education, a `dl` with dates in the left column (below Research on the homepage).

The previous Win9x design is kept in `.drafts/win9x/`.

## Previewing

Open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
```

## Publishing

Pushing to `main` deploys to <https://mus49.github.io> via GitHub Actions
(`.github/workflows/pages.yml`), which uploads the repository root as-is.

```bash
git add . && git commit -m "Update" && git push origin main
```
