# Encyclopædia Fortuna Seffaxi

**Encyclopædia Fortuna Seffaxi** is a collaborative hard sci-fi worldbuilding project created and maintained by **Tudor** and **Sophie**, hosted via GitHub Pages at [encyclopaedia-fs.github.io](https://encyclopaedia-fs.github.io/).

## Repository Structure

```text
encyclopaedia-fs.github.io/
├── _drafts/                   # Holds hidden, yet to be published pages
│   ├── template.html          # Starter template for new wiki articles
│   └── example.html           # Full example with infobox & author comments
├── _includes/                 # Holds reusable Jekyll partials
│   └── links.html             # Auto-generates categorized sidebar dropdowns
├── _layouts/                  # Holds all of the layout pages
│   ├── landing-layout.html    # Layout for the main landing & settings pages
│   ├── staff-layout.html      # Layout for team member bio pages
│   └── wiki-layout.html       # Layout for encyclopaedia lore entries
├── assets/                    # Holds site-wide images and media
├── staff/                     # Holds team member profile pages
│   ├── sophie.html            # Sophie's profile page
│   └── tudor.html             # Tudor's profile page
├── style-settings/            # Holds styling, theme logic, and settings page
│   ├── settings.html          # Appearance settings & theme palette cards
│   ├── settings.js            # Text size, theme presets, author notes & dropdown state logic
│   └── style.css              # Site-wide styling, grid layout, infobox & theme rules
├── wikis/                     # Lore articles & encyclopaedia entries
├── README.md
└── index.html                 # Homepage
```

## How to Add a New Wiki Page

1. Copy the contents of `_drafts/template.html` (or check `_drafts/example.html` for infobox and author comment examples).
2. Create a new `.html` file inside the `wikis/` folder (e.g., `wikis/new-article.html`).
3. Update `title:` and `category:` in the top YAML Front Matter block (keep `layout: wiki-layout` unchanged).
4. Write your article using semantic HTML (`<h1>`, `<h2>`, `<h3>`, `<p>`), optionally adding a `<table class="infobox">` or `<div class="author-comment tudor|sophie|joint">` block.
5. Commit the file to `main`—Jekyll will automatically add it under the matching category dropdown in the sidebar.


## Contact & Community

* **Discord:** [Join our Discord server](https://discord.gg/SRn2qu2nz)
* **Email:** [encyclopaedia.fs@gmail.com](mailto:encyclopaedia.fs@gmail.com)
