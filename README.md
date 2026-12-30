# Bikalpa Ghimire

All files for [my academic homepage](https://bikalpaghimire.github.io/) live in [site/](site/). The site uses plain HTML, CSS and JavaScript with local fonts and images.

## Preview and edit

Open [site/index.html](site/index.html) in a browser. For a local HTTP preview, run `python -m http.server 8000 --bind 127.0.0.1 --directory site` from the repository root and visit [localhost](http://127.0.0.1:8000/).

- Update the bio, profile links, projects and writing in `site/index.html`. The five section links jump to headings on the same page. The News block is preserved in an HTML comment.
- For a new paper, duplicate an `<article class="paper">` block. Give the article and its citation unique IDs, update the BibTeX and Close links, and add the figure to `site/images/`.
- Set the figure link to its source. Update the credit in `data-title`, the panel label and the image description. On the frame, `--width` is the original figure width. The other four values are the panel's top-left coordinates (`--x`, `--y`) and size (`--w`, `--h`) in source pixels. The viewer also offers the full figure.
- Add talks and posters to their year groups. The search index comes directly from the HTML.
- Edit the layout in `site/style.css`, the archive behavior in `site/homepage.js` and the illustrative paired dots in `site/motion.js`.
- The four section directories preserve links to the former research, publications, news and biotech pages.

## Publishing

Edit the source on `main`. When the site or its [deployment workflow](.github/workflows/deploy.yml) changes, GitHub Actions checks the homepage files and JavaScript syntax, then publishes the contents of `site/` to `gh-pages`. GitHub Pages serves that branch. You can also run **Deploy site** manually from the Actions tab.

## Credits

The design draws on [Jeff Dean](https://jeffdean.info/) and [Jon Barron](https://jonbarron.info/), including [Barron’s source](https://github.com/jonbarron/jonbarron.github.io). The HTML, layout and scripts here are tailored to this site.

The portrait is from the original homepage. The uncalibrated motion demonstration illustrates the design of [Ghimire et al. (2025)](https://doi.org/10.64898/2025.12.04.692462).

### Paper figures

Each thumbnail displays a selected portion of the original figure.

- [Ghimire et al., Figure 1A](https://pmc.ncbi.nlm.nih.gov/articles/PMC12712929/#F1) shows the paired-dot stimulus.
- [Wiesner et al., preprint Figure 1A](https://pmc.ncbi.nlm.nih.gov/articles/PMC12439922/#F1) shows adjacent motion patches.
- [Huang et al., eLife, Figure 3A1](https://elifesciences.org/articles/94835/figures#fig3) shows overlapping dot patterns moving at different speeds. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Luu, Ghimire and Coventry, Figure 2a](https://doi.org/10.2139/ssrn.4964328) illustrates the autonomy framework with example scores.
- [Shabani et al. (2023), Figure 4C](https://pmc.ncbi.nlm.nih.gov/articles/PMC10425385/#Fig4) shows conditioned place aversion.
- [Shabani et al. (2019), Figure 2a](https://pmc.ncbi.nlm.nih.gov/articles/PMC6399044/#F2) shows immobility during withdrawal.

[Lato](https://www.latofonts.com/) is bundled under the [SIL Open Font License](site/fonts/OFL.txt).
