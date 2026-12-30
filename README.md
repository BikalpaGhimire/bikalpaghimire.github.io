# Bikalpa Ghimire

The [academic homepage](https://bikalpaghimire.github.io/) is a static site in [site/](site/). It runs without a build step, package manager or external font service.

## Preview and edit

Open [site/index.html](site/index.html) in a browser. For a local HTTP preview, run `python -m http.server 8000 --bind 127.0.0.1 --directory site` from the repository root and visit [localhost](http://127.0.0.1:8000/).

- Update the bio, profile links, research, news and writing in `site/index.html`.
- For a new paper, duplicate a `<article class="paper">` block. Give the article and its citation unique IDs, update the BibTeX and Close links, and put the thumbnail in `site/images/`.
- Add talks and posters to their year groups. The search index comes directly from the HTML.
- Edit the layout in `site/style.css`, the archive behavior in `site/homepage.js` and the illustrative paired dots in `site/motion.js`.
- The four section directories preserve links to the former research, publications, news and biotech pages.

## Publishing

The [deployment workflow](.github/workflows/deploy.yml) publishes only the contents of `site/` to the existing `gh-pages` branch when changes to the site or workflow reach `main` or `master`. GitHub Pages serves the root of `gh-pages`. The workflow can also be run manually. A push to a feature branch does not trigger this deployment.

The older Jekyll files outside `site/` remain as an archive. Changes to those files do not update the new homepage. The old Jekyll setup guides apply only to that archived version.

## Credits

The design draws on [Jeff Dean](https://jeffdean.info/) and [Jon Barron](https://jonbarron.info/), including [Barron’s source](https://github.com/jonbarron/jonbarron.github.io). The HTML, layout and scripts here are tailored to this site.

The portrait is from the original homepage. The motion-speed thumbnail displays a portion of [Huang et al., eLife, Figure 8A](https://elifesciences.org/articles/94835/figures#fig8), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The other research illustrations are original schematics. The uncalibrated motion demonstration illustrates the design of [Ghimire et al. (2025)](https://doi.org/10.64898/2025.12.04.692462).

[Lato](https://www.latofonts.com/) is bundled under the [SIL Open Font License](site/fonts/OFL.txt). See [CREDITS.md](CREDITS.md) for the archived theme.
