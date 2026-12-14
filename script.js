// ADD YOUR EMAIL ADDRESS HERE to activate the contact form's mailto handoff.
// Example: const contactEmail = "name@example.com";
const contactEmail = "";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navigation.classList.remove("is-open");
    });
  });
}

document.querySelectorAll(".project-card").forEach((card) => {
  const toggle = card.querySelector(".project-toggle");
  const details = card.querySelector(".project-more");

  toggle?.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.innerHTML = isOpen ? 'View project <span aria-hidden="true">↘</span>' : 'Close details <span aria-hidden="true">↗</span>';
    details.hidden = isOpen;
  });

  // Optional GitHub and live-demo links become visible when a real URL is added to data-url in index.html.
  card.querySelectorAll("[data-project-link]").forEach((link) => {
    const url = link.dataset.url?.trim();
    if (url && /^https:\/\//i.test(url)) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.hidden = false;
    }
  });
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const emailLink = document.querySelector(".contact-email");

if (contactEmail && emailLink) {
  emailLink.href = `mailto:${contactEmail}`;
  emailLink.setAttribute("aria-label", `Email Vimal Raj A at ${contactEmail}`);
  emailLink.innerHTML = `Email <span>${contactEmail}</span>`;
  if (formStatus) formStatus.textContent = "Your message will open in your email app when you submit.";
}

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  if (!contactEmail) {
    formStatus.textContent = "Add your email address in script.js, or connect this form to a form service, to receive messages.";
    return;
  }

  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio enquiry from ${formData.get("name")}`);
  const body = encodeURIComponent(`${formData.get("message")}\n\nFrom: ${formData.get("name")} (${formData.get("email")})`);
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  formStatus.textContent = "Your email app should open with the message prepared.";
});

const yearNode = document.querySelector("#copyright-year");
if (yearNode) yearNode.textContent = new Date().getFullYear();
