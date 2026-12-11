# Encyclopædia Fortuna Seffaxi

**Encyclopædia Fortuna Seffaxi** is a collaborative hard sci-fi worldbuilding project created and maintained by **Tudor** and **Sophie**, hosted via GitHub Pages at [encyclopaedia-fs.github.io](https://encyclopaedia-fs.github.io/).

## Repository Structure

```text
encyclopaedia-fs.github.io/
├── _drafts/                   # Holds hidden, yet to be published pages
│   ├── template.html          # Starter template for new wiki articles
│   └── example.html           # Example template for wikis
├── _includes/                 # Holds the includes for the pages
│   └── links.html             # Shared sidebar navigation links for wiki pages
├── _layouts/                  # Holds all of the layout pages
│   ├── landing-layout.html    # Layout for the main landing page
│   ├── staff-layout.html      # Layout for team member bio pages
│   └── wiki-layout.html       # Layout for encyclopaedia lore entries
├── assets/                    # Holds all of the site wide assets
├── staff/                     # Holds all of the staff profile pages
│   ├── sophie.html            # Sophie's profile page
│   └── tudor.html             # Tudor's profile page
├── style-settings/            # Holds files relating to styling
│   ├── settings.js            # Text size & color theme switcher & drop-down state logic
│   └── style.css              # Site-wide styling and layout rules
├── wikis/                     # Lore articles & encyclopaedia entries
├── README.md
└── index.html                 # Homepage
```

## How to Add a New Wiki Page

1. Copy the contents of `_drafts/template.html`.
2. Create a new `.html` file inside the `wikis/` folder (e.g., `wikis/new-article.html`).
3. Update the `title:` in the top YAML Front Matter block (keep `layout: wiki-layout` unchanged).
4. Write your article, or copy it, and make sure to properly tag it.
5. Add a link to the new page inside `_includes/links.html` so it appears in the sidebar across all wiki entries.

## Contact & Community

* **Discord:** [Join our Discord server](https://discord.gg/SRn2qu2nz)
* **Email:** [encyclopaedia.fs@gmail.com](mailto:encyclopaedia.fs@gmail.com)
