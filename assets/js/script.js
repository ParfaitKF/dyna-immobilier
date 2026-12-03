// =========================================
// 1. MOBILE NAVIGATION
// =========================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


// =========================================
// 2. PROPERTY SEARCH
// =========================================

const propertySearch = document.querySelector("#propertySearch");

if (propertySearch) {
  propertySearch.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const filters = Object.fromEntries(formData.entries());
    const query = new URLSearchParams(filters).toString();

    // Keep the filters in the URL for the future listing/search logic.
    window.location.hash = `biens?${query}`;
  });
}


// =========================================
// 3. PROPERTY FAVORITES
// =========================================

document.querySelectorAll(".property-favorite").forEach((button) => {
  button.addEventListener("click", () => {
    const isFavorite = button.classList.toggle("is-favorite");
    button.textContent = isFavorite ? "♥" : "♡";
    button.setAttribute(
      "aria-label",
      isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"
    );
  });
});


// =========================================
// 4. NOS BIENS - PAGINATION
// =========================================

const propertiesTrack = document.querySelector("#propertiesTrack");
const propertyCards = [...document.querySelectorAll(".property-card")];
const paginationDots = [...document.querySelectorAll(".pagination-dot")];

paginationDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    const selectedCard = propertyCards[index];

    paginationDots.forEach((item, itemIndex) => {
      const isActive = itemIndex === index;
      item.classList.toggle("active", isActive);

      if (isActive) {
        item.setAttribute("aria-current", "true");
      } else {
        item.removeAttribute("aria-current");
      }
    });

    // On mobile, move the horizontal carousel to the selected card.
    if (window.matchMedia("(max-width: 680px)").matches && selectedCard) {
      selectedCard.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
      });
    }
  });
});

// Update the active pagination dot when the user swipes on mobile.
if (propertiesTrack && propertyCards.length && paginationDots.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const cardIndex = propertyCards.indexOf(entry.target);
        if (cardIndex < 0 || !paginationDots[cardIndex]) return;

        paginationDots.forEach((dot, index) => {
          const isActive = index === cardIndex;
          dot.classList.toggle("active", isActive);

          if (isActive) {
            dot.setAttribute("aria-current", "true");
          } else {
            dot.removeAttribute("aria-current");
          }
        });
      });
    },
    {
      root: propertiesTrack,
      threshold: 0.6
    }
  );

  propertyCards.forEach((card) => observer.observe(card));
}


// =========================================
// 5. CONTACT FORM
// =========================================

const contactForm = document.querySelector("#contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const mobile = formData.get("mobile") || "Non renseigné";
    const message = formData.get("message");

    const subject = encodeURIComponent("Message depuis le site Dyna Immobilier");
    const body = encodeURIComponent(
      `Nom : ${name}\nEmail : ${email}\nTéléphone : ${phone}\nGSM : ${mobile}\n\nMessage :\n${message}`
    );

    const mailtoUrl =
      `mailto:dyna.immobilier@hotmail.com?subject=${subject}&body=${body}`;

    const note = document.querySelector("#contactFormNote");
    if (note) {
      note.textContent = "Votre application de messagerie va s’ouvrir pour envoyer votre message.";
    }

    window.location.href = mailtoUrl;
  });
}
