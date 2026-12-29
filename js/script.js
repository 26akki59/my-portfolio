const PORTFOLIO = {
  resumeUrl: "Akash-Verma-Resume.pdf",
  contactEmail: "vermaakki3181@gmail.com",
  socialLinks: {
    github: "",
    linkedin: "https://linkedin.com/in/akash",
    facebook: "",
    twitter: ""
  },
  projectLinks: {
    sunriseDemo: "",
    sunriseGithub: "",
    qubitDemo: "",
    qubitGithub: "",
    pfizerDemo: "",
    pfizerGithub: "",
    sceDemo: "",
    sceGithub: ""
  }
};

document.querySelectorAll(".js-resume-link").forEach((link) => {
  if (PORTFOLIO.resumeUrl) {
    link.href = PORTFOLIO.resumeUrl;
    link.setAttribute("download", "");
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
    link.removeAttribute("title");
  }
});

document.querySelectorAll(".contact-link, [data-contact-email]").forEach((link) => {
  if (PORTFOLIO.contactEmail) {
    link.href = `mailto:${PORTFOLIO.contactEmail}`;
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
    link.removeAttribute("title");
  }
});

document.querySelectorAll("[data-project-link]").forEach((link) => {
  const destination = PORTFOLIO.projectLinks[link.dataset.projectLink];
  if (destination) {
    link.href = destination;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});

document.querySelectorAll(".project-links").forEach((links) => {
  const hasDestination = links.querySelector("a[href]");
  const placeholder = links.querySelector(".links-placeholder");
  if (hasDestination && placeholder) placeholder.hidden = true;
});

document.querySelectorAll("[data-social-link]").forEach((link) => {
  const destination = PORTFOLIO.socialLinks[link.dataset.socialLink];
  if (destination) {
    link.href = destination;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
    link.removeAttribute("title");
  }
});

const year = document.querySelector("#copyright-year");
if (year) year.textContent = new Date().getFullYear();

const menu = document.querySelector("#site-menu");
if (menu && window.bootstrap) {
  menu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (menu.classList.contains("show")) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
