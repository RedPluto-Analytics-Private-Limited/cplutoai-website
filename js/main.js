/* ============================================================
   CPluto AI — main.js
   FORM BACKEND: forms POST as JSON to FORM_ENDPOINT.
   Default is FormSubmit AJAX (emails leads to info@cplutoai.com,
   no server needed). If your site has its own endpoint, replace
   the URL below.
   ============================================================ */

//const FORM_ENDPOINT = "https://formsubmit.co/ajax/info@cplutoai.com";

(function () {
  emailjs.init("ZiHUXowaVVq0w_a24"); // EmailJS Public Key
})();

/* ---------- Mobile menu ---------- */
const burger = document.querySelector('[data-burger]');
const mMenu = document.getElementById('mMenu');
burger.addEventListener('click', () => {
  mMenu.style.display = mMenu.style.display === 'block' ? 'none' : 'block';
});
mMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => (mMenu.style.display = 'none')));

/* ---------- Modal ---------- */
const modal = document.getElementById('demoModal');
const intentInput = document.getElementById('dmIntent');
const chips = [...document.querySelectorAll('.chip')];
function setChip(label) {
  chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.chip === label)));
  intentInput.value = label;
}
document.querySelectorAll('[data-open-modal]').forEach(b =>
  b.addEventListener('click', () => {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setChip(b.dataset.intent === 'poc' ? 'Free POC (500 calls)' : 'Book a Demo');
    mMenu.style.display = 'none';
    modal.querySelector('input, select, textarea')?.focus();
  })
);
function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', closeModal));
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
chips.forEach(c => c.addEventListener('click', () => setChip(c.dataset.chip)));

/* ---------- Animated counters ---------- */
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count;
    counterIO.unobserve(el);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1200;
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  });
}, { threshold: 0.4 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

/* ---------- Scroll reveal ---------- */
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));

/* ---------- Hero ticker ---------- */
const tickerItems = [
  "📈 <b>BFSI</b> — Stock Broking, Insurance & Compliance",
  "🚗 <b>EV & Automotive</b> — Dealership Sales QA",
  "🎧 <b>BPO</b> — Contact Centre QA",
  "👥 <b>HR</b> — Recruitment Intelligence",
  "🏢 <b>Real Estate</b> — Site-Visit & Sales Calls",
  "🎓 <b>EdTech</b> — Admissions Counselling QA",
  "🏥 <b>Healthcare</b> — Patient Call Experience",
  "📞 <b>100%</b> Call Coverage",
  "🌐 <b>15+</b> Languages Supported",
  "🤖 <b>Agentic AI</b> — No Manual Listening",
  "📊 <b>Real-Time</b> CXO Dashboards",
  "🔒 <b>Secure</b> Encrypted Storage"
];
const ticker = document.getElementById('ticker');
let ti = 0;
function rotateTicker() { ticker.innerHTML = tickerItems[ti]; ti = (ti + 1) % tickerItems.length; }
rotateTicker();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(rotateTicker, 2600);

/* ---------- Industry tabs (deep-linkable: #industries=ev etc.) ---------- */
const tabs = [...document.querySelectorAll('.tab')];
function activateTab(key, updateHash = true) {
  const btn = tabs.find(t => t.dataset.tab === key);
  if (!btn) return;
  tabs.forEach(x => x.setAttribute('aria-selected', 'false'));
  btn.setAttribute('aria-selected', 'true');
  document.querySelectorAll('.ind-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-' + key).classList.add('active');
  if (updateHash) history.replaceState(null, '', '#industries=' + key);
}
tabs.forEach(t => t.addEventListener('click', () => activateTab(t.dataset.tab)));
document.querySelectorAll('[data-goto-tab]').forEach(a =>
  a.addEventListener('click', () => activateTab(a.dataset.gotoTab))
);
// Open the right tab if the page loads with #industries=<key>
const hashMatch = location.hash.match(/^#industries=(\w+)/);
if (hashMatch) {
  activateTab(hashMatch[1], false);
  document.getElementById('industries').scrollIntoView();
}
// Keyboard navigation for tabs
document.querySelector('.tabs').addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const i = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true');
  const n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
  tabs[n].focus();
  activateTab(tabs[n].dataset.tab);
});

/* ---------- Form submit (contact + modal) ---------- */


// function handleForm(form, wrapId, successId, errorId, subject) {
//   const wrap = document.getElementById(wrapId);
//   const success = document.getElementById(successId);
//   const errBox = document.getElementById(errorId);
//   form.addEventListener('submit', async e => {
//     e.preventDefault();
//     errBox.style.display = 'none';
//     if (!form.reportValidity()) return;
//     const btn = form.querySelector('button[type="submit"]');
//     const orig = btn.textContent;
//     btn.textContent = 'Sending…';
//     btn.disabled = true;
//     const data = Object.fromEntries(new FormData(form).entries());
//     data._subject = subject;
//     try {
//       const res = await fetch(FORM_ENDPOINT, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
//         body: JSON.stringify(data)
//       });
//       if (!res.ok) throw new Error('send failed');
//       wrap.style.display = 'none';
//       success.style.display = 'block';
//       form.reset();
//     } catch (err) {
//       errBox.style.display = 'block';
//     } finally {
//       btn.textContent = orig;
//       btn.disabled = false;
//     }
//   });
// }

/* ---------- Phone inputs with country code ---------- */
function initPhone(selector, inModal = false) {
  const input = document.querySelector(selector);
  return window.intlTelInput(input, {
    initialCountry: "in",
    separateDialCode: true,
    preferredCountries: ["in", "us", "gb", "ae", "sg", "au"],
    utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@23.0.10/build/js/utils.js",
    // Attach the dropdown to <body> inside the modal so it isn't clipped by overflow:auto
    dropdownContainer: inModal ? document.body : null
  });
}
const itiContact = initPhone('#cf-phone');
const itiDemo = initPhone('#dm-phone', true);

/* ---------- Form submit (contact + modal) via EmailJS ---------- */
const EMAILJS_SERVICE_ID = "service_hdod9gn";
const EMAILJS_TEMPLATE_ID = "template_yrhpgnm";

function handleForm(form, wrapId, successId, errorId, subject, iti) {
  const wrap = document.getElementById(wrapId);
  const success = document.getElementById(successId);
  const errBox = document.getElementById(errorId);
  const defaultErrText = errBox.textContent;

  form.addEventListener('submit', e => {
    e.preventDefault();
    errBox.style.display = 'none';
    errBox.textContent = defaultErrText;
    if (!form.reportValidity()) return;

    // Phone is optional, but if entered it must be valid
    const rawPhone = iti.getNumber ? form.querySelector('input[type="tel"]').value.trim() : '';
    if (rawPhone && iti.isValidNumber() === false) {
      errBox.textContent = 'Please enter a valid phone number for the selected country.';
      errBox.style.display = 'block';
      return;
    }
    const fullPhone = rawPhone
  ? '+' + iti.getSelectedCountryData().dialCode + ' ' + iti.getNumber().replace('+' + iti.getSelectedCountryData().dialCode, '')
  : ''; // e.g. +91 9876543210

    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;

    const data = Object.fromEntries(new FormData(form).entries());
    const params = {
      first_name: data.first_name || '',
      last_name: data.last_name || '',
      work_email: data.email || '',
      phone_number: fullPhone,
      company: data.company || '',
      team_size: data.team_size || '',
      industry: data.industry || '',
      interested_in: data.interested_in || '',
      message: data.message || '',
      subject: subject
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
      .then(() => {
        wrap.style.display = 'none';
        success.style.display = 'block';
        form.reset();
        iti.setCountry('in'); // reset flag/dial code back to India
      })
      .catch(err => {
        console.error('EmailJS Error:', err);
        errBox.style.display = 'block';
      })
      .finally(() => {
        btn.textContent = orig;
        btn.disabled = false;
      });
  });
}

handleForm(document.getElementById('contactForm'), 'contactFormWrap', 'cfSuccess', 'cfError', 'CPluto AI — Website Enquiry', itiContact);
handleForm(document.getElementById('demoForm'), 'dmFormWrap', 'dmSuccess', 'dmError', 'CPluto AI — Demo Request', itiDemo);
