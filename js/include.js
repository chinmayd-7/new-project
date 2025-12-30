document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const footer = document.getElementById("footer");

  const isMarathi = window.location.pathname.includes("/mr/");
  const headerFile = isMarathi
    ? "../partials/header-mr.html"
    : "../partials/header-en.html";

  fetch(headerFile)
    .then(res => res.text())
    .then(data => header.innerHTML = data);

  fetch("../partials/footer.html")
    .then(res => res.text())
    .then(data => footer.innerHTML = data);
});
function adjustHeaderSpacing() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const height = header.offsetHeight;
  document.documentElement.style.setProperty(
    "--header-height",
    height + "px"
  );
  document.body.classList.add("has-fixed-header");
}

document.addEventListener("DOMContentLoaded", () => {
  const isMarathi = window.location.pathname.includes("/mr/");
  const headerFile = isMarathi
    ? "../partials/header-mr.html"
    : "../partials/header-en.html";

  fetch(headerFile)
    .then(res => res.text())
    .then(data => {
      document.getElementById("header").innerHTML = data;
      adjustHeaderSpacing(); // 👈 IMPORTANT
    });

  fetch("../partials/footer.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("footer").innerHTML = data;
    });
});

// Recalculate on resize (mobile rotate)
window.addEventListener("resize", adjustHeaderSpacing);
