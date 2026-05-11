const header = document.querySelector("[data-header]");
const menu = document.querySelector("[data-menu]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const scrollLinks = document.querySelectorAll("[data-scroll]");
const forms = document.querySelectorAll("[data-lead-form]");
const whatsappInputs = document.querySelectorAll("[data-whatsapp]");
const revealItems = document.querySelectorAll(".reveal");

function setHeaderState() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

function closeMenu() {
  if (!menu || !menuToggle) return;
  menu.classList.remove("is-open");
  menuToggle.classList.remove("is-active");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

function toggleMenu() {
  if (!menu || !menuToggle) return;
  const isOpen = menu.classList.toggle("is-open");
  menuToggle.classList.toggle("is-active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
}

function scrollToTarget(event) {
  const link = event.currentTarget;
  const targetId = link.getAttribute("href");

  if (!targetId || !targetId.startsWith("#")) return;

  const target = document.querySelector(targetId);
  if (!target) return;

  event.preventDefault();
  closeMenu();

  const headerOffset = header ? header.offsetHeight + 18 : 0;
  const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;

  window.scrollTo({
    top: targetPosition,
    behavior: "smooth",
  });
}

function maskWhatsapp(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (!digits) {
    return "";
  }

  if (digits.length <= 2) {
    return digits.replace(/(\d{0,2})/, "($1").trim();
  }

  if (digits.length <= 6) {
    return digits.replace(/(\d{2})(\d{0,4})/, "($1) $2").trim();
  }

  if (digits.length <= 10) {
    return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3").trim();
  }

  return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3").trim();
}

function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const message = form.querySelector("[data-form-message]");
  const submitButton = form.querySelector('button[type="submit"]');

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "Dados recebidos";
  }

  if (message) {
    message.textContent = "Recebemos seus dados. Em breve a equipe entrará em contato.";
  }

  window.setTimeout(() => {
    form.reset();

    const travelers = form.querySelector('input[name="viajantes"]');
    if (travelers) travelers.value = "2";

    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = "Quero receber minha proposta";
    }
  }, 1600);
}

function initRevealAnimation() {
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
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
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px",
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 860) closeMenu();
});

if (menuToggle) {
  menuToggle.addEventListener("click", toggleMenu);
}

scrollLinks.forEach((link) => {
  link.addEventListener("click", scrollToTarget);
});

whatsappInputs.forEach((input) => {
  input.addEventListener("input", () => {
    input.value = maskWhatsapp(input.value);
  });
});

forms.forEach((form) => {
  form.addEventListener("submit", handleFormSubmit);
});

setHeaderState();
initRevealAnimation();
