/**
 * ═══════════════════════════════════════════════════════════════
 *  REFLECTION & CONNECTION SURVEY — script.js
 *  Features: Multi-step form, validation, WhatsApp redirect,
 *            progress bar, success overlay, animations
 * ═══════════════════════════════════════════════════════════════
 *
 *  ▶▶  HOW TO SET YOUR WHATSAPP NUMBER  ◀◀
 *  Replace the value below with your full international number
 *  (no spaces, no dashes, no plus sign):
 *  Example: Nigeria +234 801 234 5678 → "2348012345678"
 */
const WHATSAPP_NUMBER = "2348012345678"; // ← CHANGE THIS NUMBER


/* ══════════════════════════════════════
   1. DOM REFERENCES
══════════════════════════════════════ */
const form          = document.getElementById("qaForm");
const progressBar   = document.getElementById("progressBar");
const progressLabel = document.getElementById("progressLabel");
const progressWrap  = document.getElementById("progressWrap");
const submitBtn     = document.getElementById("submitBtn");
const successOverlay = document.getElementById("successOverlay");
const successProgressFill = document.getElementById("successProgressFill");
const successTimer  = document.getElementById("successTimer");
const siteHeader    = document.getElementById("siteHeader");
const allStepTabs   = document.querySelectorAll(".step-tab");

/* Track the current active step (1-indexed) */
let currentStep = 1;
const TOTAL_STEPS = 4;


/* ══════════════════════════════════════
   2. STICKY HEADER SHADOW ON SCROLL
══════════════════════════════════════ */
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("site-header--scrolled", window.scrollY > 10);
}, { passive: true });


/* ══════════════════════════════════════
   3. PROGRESS BAR UPDATE
══════════════════════════════════════ */
function updateProgress(step) {
  const pct = Math.round(((step - 1) / TOTAL_STEPS) * 100);
  progressBar.style.setProperty("--progress", pct + "%");
  progressLabel.textContent = `Step ${step} of ${TOTAL_STEPS}`;
  progressWrap.setAttribute("aria-valuenow", pct);
}


/* ══════════════════════════════════════
   4. STEP NAVIGATION
══════════════════════════════════════ */
function goToStep(targetStep) {
  // Validate current step before moving forward
  if (targetStep > currentStep) {
    const isValid = validateStep(currentStep);
    if (!isValid) return;
  }

  // Hide current fieldset
  const currentFieldset = document.querySelector(`.form-step[data-step="${currentStep}"]`);
  if (currentFieldset) {
    currentFieldset.classList.remove("form-step--active");
  }

  // Update tab indicators
  allStepTabs.forEach((tab) => {
    const tabStep = parseInt(tab.dataset.step);
    tab.classList.remove("step-tab--active", "step-tab--done");
    if (tabStep < targetStep)  tab.classList.add("step-tab--done");
    if (tabStep === targetStep) tab.classList.add("step-tab--active");
  });

  // Show target fieldset
  const nextFieldset = document.querySelector(`.form-step[data-step="${targetStep}"]`);
  if (nextFieldset) {
    nextFieldset.classList.add("form-step--active");
    // Restart the animation
    nextFieldset.style.animation = "none";
    void nextFieldset.offsetWidth; // reflow
    nextFieldset.style.animation = "";
  }

  currentStep = targetStep;
  updateProgress(targetStep);

  // Smooth scroll to top of card
  document.getElementById("formCard").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* Attach next/back button listeners */
document.addEventListener("click", (e) => {
  if (e.target.closest(".btn--next")) {
    const btn  = e.target.closest(".btn--next");
    const next = parseInt(btn.dataset.next);
    if (!isNaN(next)) goToStep(next);
  }

  if (e.target.closest(".btn--back")) {
    const btn  = e.target.closest(".btn--back");
    const prev = parseInt(btn.dataset.prev);
    if (!isNaN(prev)) goToStep(prev);
  }
});


/* ══════════════════════════════════════
   5. FIELD VALIDATION
══════════════════════════════════════ */

/**
 * Show an error message on a field.
 * @param {string} fieldId  - the field's id
 * @param {string} message  - the error text
 */
function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(fieldId + "-error");

  if (field) {
    field.classList.add("error");
    field.classList.remove("valid");
  }
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add("visible");
  }
}

/**
 * Clear error on a field and mark as valid.
 * @param {string} fieldId
 */
function clearError(fieldId) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(fieldId + "-error");

  if (field) {
    field.classList.remove("error");
    field.classList.add("valid");
  }
  if (errorEl) {
    errorEl.textContent = "";
    errorEl.classList.remove("visible");
  }
}

/**
 * Validate all required fields in a given step.
 * Returns true if all pass.
 * @param {number} step
 * @returns {boolean}
 */
function validateStep(step) {
  let isValid = true;

  /* ── Step 1 fields ── */
  if (step === 1) {
    const fullName = document.getElementById("fullName").value.trim();
    const age      = document.getElementById("age").value.trim();
    const gender   = document.getElementById("gender").value;
    const localGovt = document.getElementById("localGovt").value.trim();

    if (!fullName || fullName.length < 2) {
      showError("fullName", "Please enter your full name (at least 2 characters).");
      isValid = false;
    } else { clearError("fullName"); }

    if (!age || isNaN(age) || parseInt(age) < 10 || parseInt(age) > 120) {
      showError("age", "Please enter a valid age between 10 and 120.");
      isValid = false;
    } else { clearError("age"); }

    if (!gender) {
      showError("gender", "Please select your gender.");
      isValid = false;
    } else { clearError("gender"); }

    if (!localGovt || localGovt.length < 2) {
      showError("localGovt", "Please enter your local government area.");
      isValid = false;
    } else { clearError("localGovt"); }
  }

  /* ── Step 2 fields ── */
  if (step === 2) {
    const numFriends    = document.querySelector('input[name="numFriends"]:checked');
    const priestFriends = document.querySelector('input[name="priestFriends"]:checked');
    const intimacy      = document.querySelector('input[name="intimacyPriest"]:checked');

    if (!numFriends) {
      showError("numFriends", "Please select an option.");
      isValid = false;
    } else { clearError("numFriends"); }

    if (!priestFriends) {
      showError("priestFriends", "Please select an option.");
      isValid = false;
    } else { clearError("priestFriends"); }

    if (!intimacy) {
      showError("intimacyPriest", "Please select an option.");
      isValid = false;
    } else { clearError("intimacyPriest"); }
  }

  /* ── Step 3 fields ── */
  if (step === 3) {
    const impression = document.getElementById("firstImpression").value.trim();
    const like       = document.getElementById("whatYouLike").value.trim();
    const dislike    = document.getElementById("whatYouDislike").value.trim();
    const develop    = document.getElementById("developArea").value.trim();

    if (!impression || impression.length < 3) {
      showError("firstImpression", "Please share what comes to mind (at least 3 characters).");
      isValid = false;
    } else { clearError("firstImpression"); }

    if (!like || like.length < 3) {
      showError("whatYouLike", "Please share what you like.");
      isValid = false;
    } else { clearError("whatYouLike"); }

    if (!dislike || dislike.length < 3) {
      showError("whatYouDislike", "Please share what you dislike.");
      isValid = false;
    } else { clearError("whatYouDislike"); }

    if (!develop || develop.length < 3) {
      showError("developArea", "Please share your thoughts.");
      isValid = false;
    } else { clearError("developArea"); }
  }

  /* ── Step 4 required fields ── */
  if (step === 4) {
    const matured  = document.getElementById("maturedPerson").value.trim();
    const neverTold = document.getElementById("neverTold").value.trim();

    if (!matured || matured.length < 3) {
      showError("maturedPerson", "Please describe your idea of a matured person.");
      isValid = false;
    } else { clearError("maturedPerson"); }

    if (!neverTold || neverTold.length < 3) {
      showError("neverTold", "Please share something, however small.");
      isValid = false;
    } else { clearError("neverTold"); }
  }

  /* Scroll to first error within the current step */
  if (!isValid) {
    const firstErrorField = document.querySelector(".field-input.error, .radio-group + .field-error.visible");
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return isValid;
}

/* Live validation — clear errors as user types/selects */
form.addEventListener("input", (e) => {
  const id = e.target.id || e.target.name;
  if (id) {
    const errorEl = document.getElementById(id + "-error");
    if (errorEl && errorEl.classList.contains("visible")) {
      clearError(id);
    }
  }
});

form.addEventListener("change", (e) => {
  const name = e.target.name;
  if (name) {
    const errorEl = document.getElementById(name + "-error");
    if (errorEl && errorEl.classList.contains("visible")) {
      clearError(name);
      e.target.closest(".field-input") && e.target.closest(".field-input").classList.remove("error");
    }
  }
});


/* ══════════════════════════════════════
   6. COLLECT & FORMAT FORM DATA
══════════════════════════════════════ */

/**
 * Gather all form values into a structured object.
 * @returns {Object}
 */
function collectFormData() {
  const get  = (id) => (document.getElementById(id)?.value.trim() || "—");
  const radio = (name) => (document.querySelector(`input[name="${name}"]:checked`)?.value || "—");

  return {
    fullName:        get("fullName"),
    age:             get("age"),
    gender:          get("gender"),
    localGovt:       get("localGovt"),
    numFriends:      radio("numFriends"),
    priestFriends:   radio("priestFriends"),
    intimacyPriest:  radio("intimacyPriest"),
    firstImpression: get("firstImpression"),
    whatYouLike:     get("whatYouLike"),
    whatYouDislike:  get("whatYouDislike"),
    developArea:     get("developArea"),
    maturedPerson:   get("maturedPerson"),
    neverTold:       get("neverTold"),
    biggestStruggle: get("biggestStruggle"),
    dreamLife:       get("dreamLife"),
    spiritualState:  get("spiritualState"),
    oneChange:       get("oneChange"),
    messageForMe:    get("messageForMe"),
  };
}

/**
 * Build a neatly formatted WhatsApp message string.
 * @param {Object} data
 * @returns {string}
 */
function buildWhatsAppMessage(data) {
  const divider = "─────────────────────────";
  const now = new Date().toLocaleString("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const lines = [
    `✦ NEW SURVEY SUBMISSION ✦`,
    divider,
    `📅 Submitted: ${now}`,
    divider,

    `📋 PERSONAL DETAILS`,
    `👤 Full Name:    ${data.fullName}`,
    `🎂 Age:          ${data.age}`,
    `⚧  Gender:       ${data.gender}`,
    `📍 Local Govt:   ${data.localGovt}`,
    divider,

    `🤝 CONNECTIONS`,
    `👥 Number of Friends:        ${data.numFriends}`,
    `⛪ Number of Priest Friends: ${data.priestFriends}`,
    `🕊️ Intimate with a Priest?:  ${data.intimacyPriest}`,
    divider,

    `💭 REFLECTIONS ABOUT ME`,
    `❓ What comes to mind when you see me?`,
    `   ${data.firstImpression}`,
    ``,
    `❤️  What you like about me:`,
    `   ${data.whatYouLike}`,
    ``,
    `🤔 What you dislike about me:`,
    `   ${data.whatYouDislike}`,
    ``,
    `🌱 What you want me to develop on:`,
    `   ${data.developArea}`,
    divider,

    `🔮 DEEP TRUTH`,
    `🧠 Idea of a matured person:`,
    `   ${data.maturedPerson}`,
    ``,
    `🤫 Something never told to anyone:`,
    `   ${data.neverTold}`,
    ``,
    `⚔️  Biggest personal struggle:`,
    `   ${data.biggestStruggle}`,
    ``,
    `✨ Deepest dream for life:`,
    `   ${data.dreamLife}`,
    ``,
    `🕯️  Current spiritual life:`,
    `   ${data.spiritualState}`,
    ``,
    `🔄 One thing to change in life:`,
    `   ${data.oneChange}`,
    ``,
    `💌 Additional message:`,
    `   ${data.messageForMe}`,
    divider,
    `Sent via ReflectConnect Survey`,
  ];

  return lines.join("\n");
}


/* ══════════════════════════════════════
   7. FORM SUBMISSION
══════════════════════════════════════ */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  /* Final validation on step 4 */
  const valid = validateStep(4);
  if (!valid) return;

  /* Show loading state */
  submitBtn.classList.add("btn--loading");
  submitBtn.disabled = true;

  /* Artificial brief delay for UX feedback */
  await delay(600);

  /* Collect data and build message */
  const formData = collectFormData();
  const message  = buildWhatsAppMessage(formData);

  /* Show success overlay */
  showSuccessOverlay(message);
});


/* ══════════════════════════════════════
   8. SUCCESS OVERLAY + REDIRECT
══════════════════════════════════════ */
function showSuccessOverlay(message) {
  successOverlay.removeAttribute("aria-hidden");
  successOverlay.classList.add("show");
  document.body.style.overflow = "hidden";

  /* Animate progress fill over 3 seconds then redirect */
  let countdown = 3;
  successTimer.textContent = `Redirecting in ${countdown} seconds…`;

  /* Trigger the CSS transition on progress fill */
  requestAnimationFrame(() => {
    successProgressFill.style.width = "100%";
  });

  const interval = setInterval(() => {
    countdown--;
    successTimer.textContent = countdown > 0
      ? `Redirecting in ${countdown} second${countdown !== 1 ? "s" : ""}…`
      : "Opening WhatsApp…";

    if (countdown <= 0) {
      clearInterval(interval);
      redirectToWhatsApp(message);
    }
  }, 1000);
}

function redirectToWhatsApp(message) {
  /* Encode the message for URL */
  const encodedMsg = encodeURIComponent(message);
  const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;

  /* Open WhatsApp in new tab/window */
  window.open(waURL, "_blank");

  /* Reset form after brief pause */
  setTimeout(() => {
    hideSuccessOverlay();
    resetForm();
  }, 1000);
}

function hideSuccessOverlay() {
  successOverlay.classList.remove("show");
  successOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  successProgressFill.style.transition = "none";
  successProgressFill.style.width = "0%";
  void successProgressFill.offsetWidth;
  successProgressFill.style.transition = "";
}


/* ══════════════════════════════════════
   9. FORM RESET
══════════════════════════════════════ */
function resetForm() {
  form.reset();

  /* Remove all validation classes */
  document.querySelectorAll(".field-input").forEach((el) => {
    el.classList.remove("error", "valid");
  });
  document.querySelectorAll(".field-error").forEach((el) => {
    el.textContent = "";
    el.classList.remove("visible");
  });

  /* Return to step 1 */
  currentStep = 1;
  goToStep(1);

  /* Reset submit button */
  submitBtn.classList.remove("btn--loading");
  submitBtn.disabled = false;

  /* Scroll to top */
  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ══════════════════════════════════════
   10. UTILITIES
══════════════════════════════════════ */

/** Promise-based delay helper */
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}


/* ══════════════════════════════════════
   11. INITIALISE
══════════════════════════════════════ */
(function init() {
  updateProgress(1); // Set progress bar to step 1 on load

  /* Warn developer if placeholder number is still set */
  if (WHATSAPP_NUMBER === "2348012345678") {
    console.warn(
      "%c⚠ ReflectConnect: Remember to replace WHATSAPP_NUMBER in script.js with your real number!",
      "background:#1a3a8f;color:#fbbf24;padding:6px 10px;border-radius:4px;font-size:13px;"
    );
  }
})();
