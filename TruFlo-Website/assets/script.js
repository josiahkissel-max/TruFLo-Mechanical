const body = document.body;
const mainNav = document.querySelector(".main-nav");
const currentPage = body.dataset.page;

requestAnimationFrame(() => body.classList.add("loaded"));

document.querySelectorAll("[data-nav]").forEach((link) => {
  if (link.dataset.nav === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

if (mainNav) {
  mainNav.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    event.preventDefault();
    window.location.assign(link.getAttribute("href"));
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));

const WEB3FORMS_ACCESS_KEY = "5f7a4015-a8dd-48b8-8a9a-7e130d70599b";

document.querySelectorAll("[data-contact-form]").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const note = form.querySelector(".form-note");
    const originalText = submitButton ? submitButton.textContent : "";
    const formData = new FormData(form);

    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "New TruFlo Mechanical website inquiry");
    formData.append("from_name", "TruFlo Mechanical Website");

    if (note) {
      note.textContent = "";
    }

    if (submitButton) {
      submitButton.textContent = "Sending...";
      submitButton.disabled = true;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send message.");
      }

      form.reset();
      if (note) {
        note.textContent = "Thanks. Your message has been sent.";
      }
    } catch (error) {
      if (note) {
        note.textContent = error.message || "Something went wrong. Please try again.";
      }
    } finally {
      if (submitButton) {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }
    }
  });
});
