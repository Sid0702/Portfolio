# Siddharth Nautiyal · Portfolio

Personal portfolio site: **https://sid0702.github.io/Portfolio/**

Software Engineer at Mismo Systems with an MSc in Data Science. The site collects my work in analytics & BI, AI & LLM apps, data engineering and data science & ML, with a filter for each.

## What's inside

```
index.html        the whole page (hero, work, experience, skills, contact)
css/style.css     styles, light theme, responsive from phone to desktop
js/main.js        project filter buttons
assets/           photo and favicon
```

Plain HTML, CSS and JavaScript. No build step, so GitHub Pages serves it as is.

## Run it locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

and visit http://localhost:8000.

## Editing

- **Add a project:** copy an `<article class="card">` block in `index.html`, and set `data-tracks` to one or more of `bi ai de ml`. The filter counts update themselves.
- **Add a screenshot to a featured card:** put the image in `assets/projects/` and replace the icon inside that card's `card-visual` block with an `<img>` (there's a comment showing where).

## Contact

- Email: siddharthnautiyalofficial@gmail.com
- LinkedIn: https://www.linkedin.com/in/nautiyalsiddharth
- GitHub: https://github.com/Sid0702
