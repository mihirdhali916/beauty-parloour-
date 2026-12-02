/* =========================================
   MAISON ÉLÉGANCE - WEBSITE FUNCTIONALITY
========================================= */

/*
  EDIT YOUR SALON DETAILS HERE.

  WhatsApp number: Country code + number, digits only.
  Example format: 919876543210

  Leave empty until real business details are available.
*/

const SALON_CONFIG = {
  name: "Maison Élégance",

  whatsapp: "",

  phone: "+91 7077256424",

  email: "hello@example.com",

  address: "",

  instagram: "",

  googleReviewUrl: "",

  // Enter the actual salon location/address here.
  mapQuery: ""
};

const SUPABASE_CONFIG = {
  // Use the project URL and anon key only. Never put a service-role key in the browser.
  url: "",
  anonKey: ""
};


/* =========================================
   1. LOADING SCREEN
========================================= */

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 700);
});


/* =========================================
   2. NAVIGATION
========================================= */

const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  menuToggle.classList.remove("active");
  navLinks.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");

  document.body.classList.remove("no-scroll");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  document.body.classList.toggle("no-scroll", isOpen);
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 60);

  document.getElementById("backToTop")
    .classList.toggle("show", window.scrollY > 500);

  document.getElementById("callFloat")
    .classList.toggle("show", window.scrollY > 120);
});


/* =========================================
   3. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}


/* =========================================
   4. ANIMATED STATISTICS
========================================= */

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const duration = 1600;
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const progress = Math.min(
      (currentTime - startTime) / duration,
      1
    );

    const eased = 1 - Math.pow(1 - progress, 4);

    counter.textContent = Math.floor(target * eased).toLocaleString("en-IN");

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });

  }, { threshold: 0.6 });

  counters.forEach(counter => counterObserver.observe(counter));

} else {
  counters.forEach(counter => {
    counter.textContent = Number(counter.dataset.target).toLocaleString("en-IN");
  });
}


/* =========================================
   5. APPOINTMENT DATE VALIDATION
========================================= */

const dateInput = document.getElementById("appointmentDate");

function getLocalDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

dateInput.min = getLocalDate();


/* =========================================
   6. SERVICE BOOKING BUTTONS
========================================= */

const serviceButtons = document.querySelectorAll(".service-book");
const serviceSelect = document.getElementById("serviceSelect");

serviceButtons.forEach(button => {

  button.addEventListener("click", () => {

    const selectedService = button.dataset.service;

    serviceSelect.value = selectedService;

  });

});


/* =========================================
   7. WHATSAPP CONFIGURATION
========================================= */

function getWhatsAppNumber() {
  return SALON_CONFIG.whatsapp.replace(/\D/g, "");
}

function createWhatsAppLink(message) {
  const number = getWhatsAppNumber();

  if (!number) {
    return "";
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

const whatsappFloat = document.getElementById("whatsappFloat");
const footerWhatsApp = document.getElementById("footerWhatsApp");

function setupWhatsApp() {

  const number = getWhatsAppNumber();

  if (!number) {
    whatsappFloat.hidden = true;
    footerWhatsApp.hidden = true;
    return;
  }

  whatsappFloat.href = createWhatsAppLink(
    `Hello ${SALON_CONFIG.name}, I would like to know more about your services.`
  );

  whatsappFloat.hidden = false;

  footerWhatsApp.href = createWhatsAppLink(
    `Hello ${SALON_CONFIG.name}, I would like to contact your salon.`
  );

  footerWhatsApp.hidden = false;

  whatsappFloat.target = "_blank";
  whatsappFloat.rel = "noopener noreferrer";

  footerWhatsApp.target = "_blank";
  footerWhatsApp.rel = "noopener noreferrer";
}

setupWhatsApp();


/* =========================================
   8. APPOINTMENT FORM
========================================= */

const bookingForm = document.getElementById("bookingForm");
const formStatus = document.getElementById("formStatus");

bookingForm.addEventListener("submit", event => {

  event.preventDefault();

  if (!bookingForm.reportValidity()) {
    return;
  }

  const formData = new FormData(bookingForm);

  const customer = {
    name: formData.get("name").trim(),
    phone: formData.get("phone").trim(),
    email: formData.get("email").trim(),
    service: formData.get("service"),
    date: formData.get("date"),
    time: formData.get("time"),
    message: formData.get("message").trim()
  };

  if (customer.date < getLocalDate()) {
    formStatus.textContent = "Please select today or a future date.";
    return;
  }

  const whatsappNumber = getWhatsAppNumber();

  if (!whatsappNumber) {
    formStatus.textContent =
      "WhatsApp booking is not configured yet. Please contact the salon directly using its published contact details.";

    return;
  }

  const message = `
Hello ${SALON_CONFIG.name},

I would like to request an appointment.

Name: ${customer.name}
Phone: ${customer.phone}
Email: ${customer.email || "Not provided"}

Service: ${customer.service}
Preferred Date: ${customer.date}
Preferred Time: ${customer.time}

Additional Message:
${customer.message || "None"}

Please contact me to confirm availability.

Thank you!
  `.trim();

  const whatsappUrl = createWhatsAppLink(message);

  if (!whatsappUrl) {
    formStatus.textContent = "Unable to prepare the booking request.";
    return;
  }

  formStatus.textContent =
    "Your request is ready. WhatsApp will open so you can review and send it to the salon.";

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});


/* =========================================
   9. GALLERY LIGHTBOX
========================================= */

const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

let previousFocus = null;

function openLightbox(imageUrl, altText) {

  previousFocus = document.activeElement;

  lightboxImage.src = imageUrl;
  lightboxImage.alt = altText;

  lightbox.hidden = false;
  document.body.classList.add("no-scroll");

  closeLightbox.focus();
}

function hideLightbox() {

  lightbox.hidden = true;
  lightboxImage.src = "";

  document.body.classList.remove("no-scroll");

  if (previousFocus) {
    previousFocus.focus();
  }
}

galleryItems.forEach(item => {

  item.addEventListener("click", () => {

    const imageUrl = item.dataset.image;
    const altText = item.querySelector("img").alt;

    openLightbox(imageUrl, altText);

  });

});

closeLightbox.addEventListener("click", hideLightbox);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    hideLightbox();
  }
});

document.addEventListener("keydown", event => {

  if (event.key === "Escape" && !lightbox.hidden) {
    hideLightbox();
  }

});


/* =========================================
   10. REVIEWS
========================================= */

const googleReviewLink = document.getElementById("googleReviewLink");

if (SALON_CONFIG.googleReviewUrl.trim()) {

  googleReviewLink.href = SALON_CONFIG.googleReviewUrl;
  googleReviewLink.hidden = false;

} else {

  googleReviewLink.hidden = true;

}

const reviewForm = document.getElementById("reviewForm");
const reviewSubmit = document.getElementById("reviewSubmit");
const reviewStatus = document.getElementById("reviewStatus");
const reviewStars = document.getElementById("reviewStars");
const reviewMessage = document.getElementById("reviewMessage");
const reviewAuthor = document.getElementById("reviewAuthor");
const reviewCount = document.getElementById("reviewCount");
const previousReviewButton = document.getElementById("prevReview");
const nextReviewButton = document.getElementById("nextReview");
const reviewRatingInputs = document.querySelectorAll('input[name="rating"]');

let publicReviews = [];
let currentReviewIndex = 0;

function getReviewsEndpoint() {
  return `${SUPABASE_CONFIG.url.trim().replace(/\/+$/, "")}/rest/v1/reviews`;
}

function getSupabaseHeaders() {
  return {
    apikey: SUPABASE_CONFIG.anonKey.trim(),
    Authorization: `Bearer ${SUPABASE_CONFIG.anonKey.trim()}`
  };
}

function renderCurrentReview() {
  const review = publicReviews[currentReviewIndex];

  if (!review) {
    reviewStars.textContent = "☆☆☆☆☆";
    reviewStars.setAttribute("aria-label", "No reviews yet");
    reviewMessage.textContent = "Be the first to share your experience.";
    reviewAuthor.textContent = "";
    reviewCount.textContent = "0 REVIEWS";
    previousReviewButton.disabled = true;
    nextReviewButton.disabled = true;
    return;
  }

  const rating = Number(review.rating);
  const reviewDate = new Date(review.created_at);
  const dateLabel = Number.isNaN(reviewDate.getTime())
    ? ""
    : ` · ${reviewDate.toLocaleDateString("en-IN")}`;

  reviewStars.textContent = `${"★".repeat(rating)}${"☆".repeat(5 - rating)}`;
  reviewStars.setAttribute("aria-label", `${rating} out of 5 stars`);
  reviewMessage.textContent = review.message;
  reviewAuthor.textContent = `${review.name}${dateLabel}`;
  reviewCount.textContent = `${currentReviewIndex + 1} OF ${publicReviews.length}`;
  previousReviewButton.disabled = publicReviews.length < 2;
  nextReviewButton.disabled = publicReviews.length < 2;
}

function selectReview(index) {
  currentReviewIndex =
    (index + publicReviews.length) % publicReviews.length;
  renderCurrentReview();
}

async function loadPublicReviews() {
  reviewStatus.textContent = "Loading reviews...";

  try {
    const response = await fetch(
      `${getReviewsEndpoint()}?select=id,name,rating,message,created_at&order=created_at.desc&limit=100`,
      { headers: getSupabaseHeaders() }
    );

    if (!response.ok) {
      throw new Error(`Review loading failed with status ${response.status}.`);
    }

    const loadedReviews = await response.json();

    if (!Array.isArray(loadedReviews)) {
      throw new Error("The review service returned an invalid response.");
    }

    publicReviews = loadedReviews;
    currentReviewIndex = 0;
    renderCurrentReview();
    reviewStatus.textContent = "";
  } catch (error) {
    console.error("Unable to load shared salon reviews.", error);
    reviewStatus.textContent = "Reviews could not be loaded. Please try again later.";
  }
}

reviewRatingInputs.forEach(input => {
  input.addEventListener("change", () => {
    const selectedRating = Number(input.value);

    reviewRatingInputs.forEach(option => {
      option.closest("label").classList.toggle(
        "selected",
        Number(option.value) <= selectedRating
      );
    });
  });
});

previousReviewButton.addEventListener("click", () => {
  selectReview(currentReviewIndex - 1);
});

nextReviewButton.addEventListener("click", () => {
  selectReview(currentReviewIndex + 1);
});

reviewForm.addEventListener("submit", async event => {
  event.preventDefault();

  if (!reviewForm.reportValidity()) {
    return;
  }

  const supabaseUrl = SUPABASE_CONFIG.url.trim();
  const anonKey = SUPABASE_CONFIG.anonKey.trim();

  if (!supabaseUrl || !anonKey) {
    reviewStatus.textContent =
      "Online reviews are being set up. Please check back soon.";
    return;
  }

  const name = document.getElementById("reviewName").value.trim();
  const message = document.getElementById("reviewMessageInput").value.trim();
  const rating = Number(
    reviewForm.querySelector('input[name="rating"]:checked').value
  );

  if (name.length < 2 || message.length < 10) {
    reviewStatus.textContent = "Please enter your name and a little more feedback.";
    return;
  }

  reviewSubmit.disabled = true;
  reviewStatus.textContent = "Publishing your review...";

  try {
    const response = await fetch(getReviewsEndpoint(), {
      method: "POST",
      headers: {
        ...getSupabaseHeaders(),
        "Content-Type": "application/json",
        Prefer: "return=representation"
      },
      body: JSON.stringify({ name, rating, message })
    });

    if (!response.ok) {
      throw new Error(`Review submission failed with status ${response.status}.`);
    }

    const savedReviews = await response.json();
    const savedReview = Array.isArray(savedReviews) ? savedReviews[0] : null;

    if (!savedReview || !savedReview.id) {
      throw new Error("The review service did not confirm the saved review.");
    }

    publicReviews = [
      savedReview,
      ...publicReviews.filter(review => review.id !== savedReview.id)
    ].slice(0, 100);
    currentReviewIndex = 0;
    renderCurrentReview();
    reviewForm.reset();
    reviewRatingInputs.forEach(input => {
      input.closest("label").classList.remove("selected");
    });
    reviewStatus.textContent =
      "Thank you! Your review is now visible to everyone.";
  } catch (error) {
    console.error("Unable to publish salon review.", error);
    reviewStatus.textContent =
      "Your review could not be published. Please try again later.";
  } finally {
    reviewSubmit.disabled = false;
  }
});

if (SUPABASE_CONFIG.url.trim() && SUPABASE_CONFIG.anonKey.trim()) {
  loadPublicReviews();
} else {
  reviewSubmit.disabled = true;
  reviewStatus.textContent =
    "Online reviews are being set up. Please check back soon.";
  renderCurrentReview();
}


/* =========================================
   11. CONTACT INFORMATION
========================================= */

const salonPhone = document.getElementById("salonPhone");
const callSalonHero = document.getElementById("callSalonHero");
const callFloat = document.getElementById("callFloat");
const phoneNumber = SALON_CONFIG.phone.replace(/[^\d+]/g, "");

salonPhone.textContent = SALON_CONFIG.phone;

if (phoneNumber.replace(/\D/g, "")) {
  const phoneLink = `tel:${phoneNumber}`;
  salonPhone.href = phoneLink;
  callSalonHero.href = phoneLink;
  callFloat.href = phoneLink;
} else {
  salonPhone.hidden = true;
  callSalonHero.hidden = true;
  callFloat.hidden = true;
}

document.getElementById("salonEmail").textContent =
  SALON_CONFIG.email;

document.getElementById("salonAddress").textContent =
  SALON_CONFIG.address || "Add your salon's verified address here.";

const mapFrame = document.getElementById("mapFrame");
const directionsLink = document.getElementById("directionsLink");

if (SALON_CONFIG.mapQuery.trim()) {

  const encodedLocation = encodeURIComponent(SALON_CONFIG.mapQuery);

  mapFrame.src =
    `https://www.google.com/maps?q=${encodedLocation}&output=embed`;

  directionsLink.href =
    `https://www.google.com/maps/dir/?api=1&destination=${encodedLocation}`;

} else {

  mapFrame.src = "https://www.google.com/maps?q=India&output=embed";

  directionsLink.hidden = true;

}


/* =========================================
   12. INSTAGRAM LINK
========================================= */

const instagramLink = document.getElementById("instagramLink");

if (SALON_CONFIG.instagram.trim()) {

  instagramLink.href = SALON_CONFIG.instagram;

} else {

  instagramLink.hidden = true;

}


/* =========================================
   13. NEWSLETTER
========================================= */

const newsletterForm = document.getElementById("newsletterForm");
const newsletterStatus = document.getElementById("newsletterStatus");

newsletterForm.addEventListener("submit", event => {

  event.preventDefault();

  if (!newsletterForm.reportValidity()) {
    return;
  }

  newsletterStatus.textContent =
    "Newsletter signup is not connected yet. Configure an email marketing service to collect subscriptions.";

});


/* =========================================
   14. BACK TO TOP
========================================= */

document.getElementById("backToTop").addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* =========================================
   15. FOOTER YEAR
========================================= */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* =========================================
   16. REDUCED MOTION SUPPORT
========================================= */

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

  document.querySelectorAll(".reveal").forEach(element => {
    element.classList.add("visible");
  });

}