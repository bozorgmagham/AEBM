// Builds the tab bar from every <section data-tab="..."> in index.html
// and shows one section at a time. Nothing here needs editing to add a tab.
const sections = [...document.querySelectorAll("main > section[data-tab]")];
const nav = document.querySelector(".tabs");
const siteTitle = document.title;

const links = sections.map((section) => {
  const link = document.createElement("a");
  link.href = `#${section.id}`;
  link.textContent = section.dataset.tab;
  nav.append(link);
  return link;
});

function showCurrentTab() {
  const id = decodeURIComponent(location.hash.slice(1));
  // A link may point at something inside a tab, so look for the tab around it.
  const target = id && document.getElementById(id);
  const current = sections.find((s) => target && s.contains(target)) || sections[0];

  sections.forEach((section, i) => {
    section.hidden = section !== current;
    if (section === current) links[i].setAttribute("aria-current", "page");
    else links[i].removeAttribute("aria-current");
  });

  document.title =
    current === sections[0] ? siteTitle : `${current.dataset.tab} | ${siteTitle}`;
  if (target && target !== current) target.scrollIntoView();
}

window.addEventListener("hashchange", showCurrentTab);
showCurrentTab();
