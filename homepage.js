// The archive is readable in full without JavaScript. Keep its views linkable.
const archive = document.querySelector(".archive");
const groups = Array.from(archive.querySelectorAll(".collection"));
const tabs = Array.from(archive.querySelectorAll(".tabs a"));
const search = archive.querySelector("input");
const statusLine = archive.querySelector(".results");
const labels = tabs.map(link => link.textContent);
const entries = groups.map(group => Array.from(group.querySelectorAll(".paper, li")).map(element => {
  const year = element.closest(".year")?.querySelector("h4").textContent ?? "";
  const version = element.querySelector(".resources [title]")?.title ?? "";
  const fields = element.querySelectorAll("h3, .authors, .venue, .title, .finding, .resources, pre");
  const text = [year, version, ...Array.from(fields, field => field.textContent)].join(" ").toLowerCase().replace(/\s+/g, " ");
  return { element, text };
}));

let selected = 0;
function update(chooseMatch = false) {
  const query = search.value.trim().toLowerCase();
  const words = query.split(/\s+/);
  const counts = entries.map(items => {
    let size = 0;
    for (const { element, text } of items) {
      element.hidden = !words.every(word => text.includes(word));
      if (!element.hidden) size++;
    }
    return size;
  });
  archive.querySelectorAll(".year").forEach(year => {
    year.hidden = !year.querySelector("li:not([hidden])");
  });
  const total = counts.reduce((sum, n) => sum + n, 0);
  if (chooseMatch && !counts[selected] && total) selected = counts.findIndex(n => n > 0);
  groups.forEach((group, i) => {
    group.hidden = i !== selected;
    if (i === selected) tabs[i].setAttribute("aria-current", "true");
    else tabs[i].removeAttribute("aria-current");
    tabs[i].textContent = labels[i] + (query ? " (" + counts[i] + ")" : "");
  });
  statusLine.replaceChildren();
  if (!query) return;
  if (!total) statusLine.textContent = "No matching papers, talks or posters.";
  else if (!counts[selected]) statusLine.textContent = "No matching " + labels[selected].toLowerCase() + ". Try another category.";
  else statusLine.textContent = total === 1 ? "1 match" : total + " matches";
  const clear = document.createElement("button");
  clear.type = "button";
  clear.textContent = "Clear search";
  clear.addEventListener("click", () => {
    search.value = "";
    update();
    search.focus();
  });
  statusLine.append(clear);
}

function followLink() {
  const target = document.getElementById(location.hash.slice(1));
  const category = target?.closest(".collection");
  if (category || target === archive || target?.id === "research" || !location.hash) {
    selected = category ? groups.indexOf(category) : 0;
    search.value = "";
    update();
    if (category) {
      const position = category === target ? archive : target;
      position.scrollIntoView({block: "start"});
    }
  }
}

tabs.forEach((link, i) => {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selected = i;
    update();
    history.replaceState(null, "", link.hash);
  });
});
archive.classList.add("interactive");
archive.querySelector(".search").hidden = false;
search.addEventListener("input", () => update(true));
window.addEventListener("hashchange", followLink);
update();
followLink();

// Keep the actual citations in HTML so they also work from a local file.
archive.querySelectorAll("[data-cite]").forEach(link => {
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
