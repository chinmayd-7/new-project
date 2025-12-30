document.addEventListener("click", function (e) {
  const button = e.target.closest(".lang-btn");
  if (!button) return;

  // alert("Language preference saved!");

  const selectedLang = button.dataset.lang;
  localStorage.setItem("siteLanguage", selectedLang);

  const path = window.location.pathname;
  const parts = path.split("/").filter(Boolean);

  if (parts.length >= 2) {
    const page = parts[1];
    window.location.href = `/${selectedLang}/${page}`;
  } else {
    window.location.href = `/${selectedLang}/index.html`;
  }
});

// Highlight active language (runs anytime)
document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;
  if (path.includes("/mr/")) {
    document.querySelector('[data-lang="mr"]')?.classList.add("active");
  } else if (path.includes("/en/")) {
    document.querySelector('[data-lang="en"]')?.classList.add("active");
  }
});

document.querySelectorAll(".accordion-header").forEach(header => {
  header.addEventListener("click", () => {
    const item = header.parentElement;

    // Close others (optional – comment this block if you want multiple open)
    document.querySelectorAll(".accordion-item").forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    // Toggle current
    item.classList.toggle("active");

    // Toggle + / −
    const icon = header.querySelector(".icon");
    icon.textContent = item.classList.contains("active") ? "−" : "+";
  });
});
