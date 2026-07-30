/* ================================================================
   CONFIG — everything you'll want to edit lives here.
   No HTML/CSS knowledge needed for routine updates: just edit the
   text inside the quotes below and save the file.
   ================================================================ */
const CONFIG = {

  // Flip this to true the moment your Selar listing is live.
  // The header + hero buttons will automatically switch from
  // "Join the Waitlist" to "Get Your Copy" and link straight to Selar.
  sellingLive: false,

  // Your Selar product URL (used once sellingLive is true).
  selarUrl: "https://selar.co/your-product-link",

  // Waitlist email capture via Systeme.io.
  //
  // In Systeme.io: open your Funnel → the opt-in step (Inline Form or
  // Popup Form) → click the "</> Script" or "HTML" button → copy the
  // form's action URL (it's inside action="...") and paste it below.
  //
  // formAction: the URL from that action="..." attribute
  // emailFieldName: the "name" attribute Systeme gives its email input
  //                 (usually "email" — check their generated code)
  // hiddenFields: copy any <input type="hidden" name="..." value="...">
  //               fields from Systeme's generated code in as name/value
  //               pairs here — some accounts need these to register the
  //               submission against the right funnel step.
  systeme: {
    formAction: "https://YOUR-SUBDOMAIN.systeme.io/YOUR-FORM-PATH",
    emailFieldName: "email",
    hiddenFields: {
      // "sysFunnelStepId": "paste-if-present"
    }
  },

  // "What's inside" cards — edit freely, add/remove entries.
  parts: [
    {
      no: "Part I",
      title: "Understanding Money",
      body: "Learn how money works, develop the right mindset, and understand the principles of building wealth."
    },
    {
      no: "Part II",
      title: "Managing Money",
      body: "Master budgeting, saving, spending, and debt management to take control of your finances."
    },
    {
      no: "Part III",
      title: "Building a Strong Financial Foundation",
      body: "Set financial goals, build an emergency fund, and learn the basics of investing."
    },
    {
      no: "Part IV",
      title: "Creating Lasting Wealth",
      body: "Discover how to grow, protect, and pass on your wealth for long-term financial security."
    }
  ],

  // Reviews — edit, add, or remove. Rating is out of 5.
  reviews: [
    {
      quote: "This is the book I wish someone handed me at 22. It explains net worth and inflation like a person, not a textbook.",
      name: "Felix",
      detail: "Lagos, Nigeria",
      rating: 5
    },
    {
      quote: "First finance book that actually addressed saving in naira AND investing in dollar assets in the same chapter.",
      name: "Anita",
      detail: "California, USA",
      rating: 5
    },
    {
      quote: "Short chapters, real examples, no jargon. I finished it in a weekend and actually opened a savings account after.",
      name: "Jide Ojo",
      detail: "Abuja, Nigeria",
      rating: 5
    }
  ]
};

/* ================================================================
   RENDER LOGIC — you shouldn't need to edit below this line.
   ================================================================ */

// Parts grid
const partsGrid = document.getElementById('partsGrid');
CONFIG.parts.forEach(part => {
  const card = document.createElement('div');
  card.className = 'part-card';
  card.innerHTML = `
    <span class="part-no">${part.no}</span>
    <h3>${part.title}</h3>
    <p>${part.body}</p>
  `;
  partsGrid.appendChild(card);
});

// Reviews grid
const reviewsGrid = document.getElementById('reviewsGrid');
if (CONFIG.reviews.length === 0) {
  reviewsGrid.innerHTML = '<p class="reviews-empty">Reviews will appear here once added to CONFIG.reviews.</p>';
} else {
  CONFIG.reviews.forEach(r => {
    const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
    const card = document.createElement('div');
    card.className = 'review-card';
    card.innerHTML = `
      <div class="review-stars">${stars}</div>
      <div class="review-quote">"${r.quote}"</div>
      <div class="review-author">${r.name} — ${r.detail}</div>
    `;
    reviewsGrid.appendChild(card);
  });
}

// CTA state: waitlist vs. live selling
function applyCtaState() {
  const headerCta = document.getElementById('headerCta');
  const heroCta = document.getElementById('heroCta');
  const heroMetaText = document.getElementById('heroMetaText');
  const waitlistHeading = document.getElementById('waitlistHeading');
  const waitlistIntro = document.getElementById('waitlistIntro');

  if (CONFIG.sellingLive) {
    [headerCta, heroCta].forEach(btn => {
      btn.textContent = btn === headerCta ? 'Get Your Copy' : 'Get Your Copy →';
      btn.href = CONFIG.selarUrl;
      btn.target = '_blank';
      btn.rel = 'noopener';
    });
    heroMetaText.textContent = 'Available now on Selar';
    waitlistHeading.textContent = 'Get your copy';
    waitlistIntro.textContent = "The Money Playbook is live. Grab your copy on Selar, or leave your email for future releases and updates.";
  }
}
applyCtaState();

// Waitlist form → wired to Systeme.io
//
// This is a plain HTML form submission (not fetch/JSON) because
// Systeme.io's opt-in endpoint expects a normal form POST and
// handles the confirmation/redirect itself — it will take the
// visitor to whatever "thank you" step you've set for this form
// inside Systeme.io.
const form = document.getElementById('waitlistForm');
const submitBtn = document.getElementById('submitBtn');
const statusEl = document.getElementById('formStatus');
const emailInput = document.getElementById('emailInput');

// The waitlist form is currently commented out of index.html (replaced by
// the direct "Get Your Copy Now" button), so skip wiring it up when absent.
if (form) {
  const systemeConfigured = !CONFIG.systeme.formAction.includes('YOUR-SUBDOMAIN');

  if (systemeConfigured) {
    form.action = CONFIG.systeme.formAction;
    form.method = 'POST';
    emailInput.name = CONFIG.systeme.emailFieldName;

    Object.entries(CONFIG.systeme.hiddenFields).forEach(([name, value]) => {
      const hidden = document.createElement('input');
      hidden.type = 'hidden';
      hidden.name = name;
      hidden.value = value;
      form.appendChild(hidden);
    });

    // Let the browser submit natively — Systeme.io takes it from here.
    form.addEventListener('submit', () => {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    });
  } else {
    // Not connected yet — block submission with a clear message instead
    // of silently failing.
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      statusEl.textContent = "Not connected yet — add your Systeme.io form action URL in CONFIG.systeme.formAction.";
      statusEl.className = 'form-status show err';
    });
  }
}

// Footer copyright year
document.getElementById('currentYear').textContent = new Date().getFullYear();
