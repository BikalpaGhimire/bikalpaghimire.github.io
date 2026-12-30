// Navigation uses regular fragment links so every section works without JavaScript.
const navigation = document.querySelector("#sections");
const up = document.querySelector("#up");
const links = Array.from(navigation.querySelectorAll(".tabs a"));
const sections = links.map(link => document.querySelector(link.hash));
const search = navigation.querySelector("input");
const statusLine = document.querySelector(".results");

function markSection() {
  const visible = sections.filter(section => !section.hidden);
  const atBottom = scrollY > 0 && Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
  const current = visible.filter(section => section.getBoundingClientRect().top <= innerHeight / 4);
  const active = atBottom ? visible.at(-1) : current.at(-1) || visible[0];
  links.forEach((link, i) => {
    if (sections[i] === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  up.hidden = navigation.getBoundingClientRect().bottom > 0;
}

// Match projects, papers, talks, posters and writing in place.
const entries = sections.map(section => {
  const heading = section.querySelector("h2").textContent;
  const items = Array.from(section.querySelectorAll(".project, .paper, .year li"));
  return (items.length ? items : [section]).map(element => {
    const year = element.closest(".year")?.querySelector("h3").textContent ?? "";
    const version = element.querySelector(".resources [title]")?.title ?? "";
    const text = [heading, year, version, element.textContent].join(" ").toLowerCase();
    return { element, text };
  });
});

function filterSections() {
  const query = search.value.trim().toLowerCase();
  const terms = query.split(/\s+/);
  let total = 0;
  sections.forEach((section, i) => {
    let matches = 0;
    for (const { element, text } of entries[i]) {
      element.hidden = !terms.every(term => text.includes(term));
      if (!element.hidden) matches++;
    }
    section.querySelectorAll(".year").forEach(year => {
      year.hidden = !year.querySelector("li:not([hidden])");
    });
    section.hidden = !matches;
    total += matches;
  });
  statusLine.replaceChildren();
  if (query) {
    statusLine.textContent = total === 0 ? "No matching entries." : total === 1 ? "1 match" : total + " matches";
    const clear = document.createElement("button");
    clear.type = "button";
    clear.textContent = "Clear search";
    clear.addEventListener("click", () => {
      clearSearch();
      search.focus();
    });
    statusLine.append(clear);
  }
  markSection();
}

function clearSearch() {
  search.value = "";
  filterSections();
}

search.closest("label").hidden = false;
search.addEventListener("input", filterSections);
window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
document.addEventListener("click", event => {
  if (!search.value || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]:not([data-cite]):not(.close)');
  if (link && link.hash !== "#sections") clearSearch();
});

// Keep bookmarks from the former homepage useful.
function followFragment() {
  const redirects = new Map([
    ["#research", "#projects"], ["#questions", "#projects"], ["#publications", "#papers"],
    ["#background", "#top"], ["#news", "#top"]
  ]);
  const alias = redirects.get(location.hash);
  if (alias) history.replaceState(history.state, "", alias);
  const target = document.getElementById(location.hash.slice(1));
  if (target && (alias || target.closest("[hidden]"))) {
    if (search.value) clearSearch();
    target.scrollIntoView();
  }
}
window.addEventListener("hashchange", followFragment);
filterSections();
followFragment();

// The thumbnail and full view share the same unmodified figure.
const viewer = document.getElementById("viewer");
const detail = document.getElementById("detail");
const entire = document.getElementById("entire");
if (viewer.showModal) {
  document.querySelectorAll(".thumb").forEach(link => {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-label", "Enlarge " + link.dataset.title);
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const frame = link.querySelector(".frame").cloneNode(true);
      const original = frame.querySelector("img").cloneNode();
      document.getElementById("current-figure").textContent = link.dataset.title;
      document.getElementById("interpretation").textContent = original.alt;
      document.getElementById("source-link").href = link.href;
      document.getElementById("license").hidden = link.hostname !== "elifesciences.org";
      original.alt = "Full figure from " + link.dataset.title;
      let full = false;
      function render() {
        detail.replaceChildren(full ? original : frame);
        entire.textContent = full ? "Show selected panel" : "Show full figure";
        viewer.scrollTop = 0;
      }
      entire.onclick = () => {
        full = !full;
        render();
      };
      render();
      viewer.showModal();
    });
  });
  viewer.addEventListener("click", event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
}

// Keep the actual citations in HTML so they also work from a local file.
document.querySelectorAll("[data-cite]").forEach(link => {
  const panel = document.querySelector(link.hash);
  const close = panel.querySelector(".close");
  const copy = panel.querySelector("[data-copy]");
  link.setAttribute("aria-controls", panel.id);
  function toggle(open) {
    if (!open && location.hash === link.hash) history.replaceState(null, "", close.hash);
    panel.classList.toggle("open", open);
    link.setAttribute("aria-expanded", String(open));
  }
  toggle(location.hash === link.hash);
  link.addEventListener("click", event => {
    event.preventDefault();
    toggle(!panel.classList.contains("open"));
  });
  close.addEventListener("click", event => {
    event.preventDefault();
    toggle(false);
    link.focus();
  });
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    const pre = panel.querySelector("pre");
    try {
      await navigator.clipboard.writeText(pre.textContent);
      copy.textContent = "Copied";
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(pre);
      copy.textContent = "Text selected. Use your device’s copy command.";
    }
    setTimeout(() => { copy.textContent = "Copy BibTeX"; }, 2400);
  });
});
