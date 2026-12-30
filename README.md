# Bikalpa Ghimire

All files for [my academic homepage](https://bikalpaghimire.github.io/) live in [site/](site/). The site uses plain HTML, CSS and JavaScript with local fonts and images.

## Preview and edit

Open [site/index.html](site/index.html) in a browser. For a local HTTP preview, run `python -m http.server 8000 --bind 127.0.0.1 --directory site` from the repository root and visit [localhost](http://127.0.0.1:8000/).

- Update the bio, profile links, research, news and writing in `site/index.html`.
- For a new paper, duplicate an `<article class="paper">` block. Give the article and its citation unique IDs, update the BibTeX and Close links, and put the thumbnail in `site/images/`.
- Add talks and posters to their year groups. The search index comes directly from the HTML.
- Edit the layout in `site/style.css`, the archive behavior in `site/homepage.js` and the illustrative paired dots in `site/motion.js`.
- The four section directories preserve links to the former research, publications, news and biotech pages.

## Publishing

Edit the source on `main`. When the site or its [deployment workflow](.github/workflows/deploy.yml) changes, GitHub Actions checks the homepage files and JavaScript syntax, then publishes the contents of `site/` to `gh-pages`. GitHub Pages serves that branch. You can also run **Deploy site** manually from the Actions tab.

## Credits

The design draws on [Jeff Dean](https://jeffdean.info/) and [Jon Barron](https://jonbarron.info/), including [Barron’s source](https://github.com/jonbarron/jonbarron.github.io). The HTML, layout and scripts here are tailored to this site.

The portrait is from the original homepage. The motion-speed thumbnail displays a portion of [Huang et al., eLife, Figure 8A](https://elifesciences.org/articles/94835/figures#fig8), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The other research illustrations are original schematics. The uncalibrated motion demonstration illustrates the design of [Ghimire et al. (2025)](https://doi.org/10.64898/2025.12.04.692462).

[Lato](https://www.latofonts.com/) is bundled under the [SIL Open Font License](site/fonts/OFL.txt).
