/* ============================================================
   CPluto AI — main.js
   FORM BACKEND: forms POST as JSON to FORM_ENDPOINT.
   Default is FormSubmit AJAX (emails leads to info@cplutoai.com,
   no server needed). If your site has its own endpoint, replace
   the URL below.
   ============================================================ */

//const FORM_ENDPOINT = "https://formsubmit.co/ajax/info@cplutoai.com";

// EmailJS loads from a CDN and can be blocked; the rest of the page must still work
if (window.emailjs) emailjs.init("ZiHUXowaVVq0w_a24"); // EmailJS Public Key

/* ---------- Mobile menu ---------- */
const burger = document.querySelector('[data-burger]');
const mMenu = document.getElementById('mMenu');
const menuOpen = () => burger.getAttribute('aria-expanded') === 'true';
function setMenu(open) {
  mMenu.style.display = open ? 'block' : 'none';
  burger.setAttribute('aria-expanded', String(open));
  if (!open) mMenu.querySelector('details').open = false;
}
burger.addEventListener('click', () => setMenu(!menuOpen()));
mMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuOpen()) { setMenu(false); burger.focus(); }
});

/* ---------- Industries dropdown (desktop nav) ---------- */
const drop = document.querySelector('[data-drop]');
const dropBtn = drop.querySelector('button');
const dropMenu = document.getElementById('indMenu');
const canHover = matchMedia('(hover:hover)');
function setDrop(open) {
  dropMenu.hidden = !open;
  dropBtn.setAttribute('aria-expanded', String(open));
}
drop.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setDrop(true); });
drop.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') setDrop(false); });
// Hover has already opened the list for a mouse, so its click must not close it. Keyboard clicks have detail 0
dropBtn.addEventListener('click', e => setDrop((e.detail > 0 && canHover.matches) || dropMenu.hidden));
dropMenu.addEventListener('click', e => { if (e.target.closest('a')) setDrop(false); });
drop.addEventListener('focusout', e => {
  if (e.relatedTarget && !drop.contains(e.relatedTarget)) setDrop(false);
});
document.addEventListener('pointerdown', e => { if (!drop.contains(e.target)) setDrop(false); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || dropMenu.hidden) return;
  if (drop.contains(document.activeElement)) dropBtn.focus();
  setDrop(false);
});

/* ---------- Modal (native <dialog>: traps focus, closes on Escape) ---------- */
const modal = document.getElementById('demoModal');
let modalOpener = null;
const intentInput = document.getElementById('dmIntent');
const chips = [...document.querySelectorAll('.chip')];
function setChip(label) {
  chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.chip === label)));
  intentInput.value = label;
}
document.querySelectorAll('[data-open-modal]').forEach(b =>
  b.addEventListener('click', () => {
    modalOpener = b;
    // Show the form again if an earlier request ended on the success message
    document.getElementById('dmFormWrap').style.display = '';
    document.getElementById('dmSuccess').style.display = 'none';
    modal.showModal();
    document.body.style.overflow = 'hidden';
    setChip(b.dataset.intent === 'poc' ? 'POC (500 calls)' : 'Book a Demo');
    setMenu(false);
    document.getElementById('dm-fname').focus();
  })
);
function closeModal() { modal.close(); }
modal.addEventListener('close', () => {
  document.body.style.overflow = '';
  // The opener is hidden if it was inside the mobile menu
  (modalOpener?.offsetParent ? modalOpener : burger).focus();
});
// Escape closes an open country list first, not the whole modal
modal.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.querySelector('.iti--container')) e.preventDefault();
}, true);
document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', closeModal));
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
chips.forEach(c => c.addEventListener('click', () => setChip(c.dataset.chip)));

/* ---------- Animated counters ---------- */
// HTML holds the final values, so they are right even without JS or animation
const animateCounts = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count;
    counterIO.unobserve(el);
    const t0 = performance.now(), dur = 1200;
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  });
}, { threshold: 0.4 });
if (animateCounts) document.querySelectorAll('[data-count]').forEach(el => {
  el.textContent = 0;
  counterIO.observe(el);
});

/* ---------- Scroll reveal ---------- */
const revealIO = new IntersectionObserver(entries => {
  // Items that appear together enter one after another
  entries.filter(en => en.isIntersecting).forEach((en, i) => {
    en.target.style.setProperty('--d', i * 90 + 'ms');
    en.target.classList.add('in');
    revealIO.unobserve(en.target);
  });
}, { threshold: 0.15 });
document.documentElement.classList.add('js');
document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));

/* ---------- Hero motion, call-coverage dots, step flow (styles: "Motion" in styles.css) ---------- */
const makeBars = (n, style) => Array.from({ length: n }, (_, i) => `<i style="${style(i)}"></i>`).join('');
document.getElementById('wave').innerHTML = makeBars(44, i => {
  const h = 18 + 62 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21));
  return `--h:${h.toFixed(0)}%;--t:${(0.9 + (i * 7 % 10) / 10).toFixed(1)}s;--w:-${(i * 0.37 % 2).toFixed(2)}s`;
});
document.querySelectorAll('.dots').forEach(box => {
  const all = box.dataset.lit === '100';
  const few = [13, 38, 66, 91]; // manual QA: under 5 in 100
  box.innerHTML = Array.from({ length: 100 }, (_, i) => {
    const lit = all || few.includes(i);
    // Manual side lights first, then the AI side fills left to right
    const delay = all ? 1300 + (i % 20) * 60 + Math.floor(i / 20) * 40 : 400 + few.indexOf(i) * 180;
    return lit ? `<i class="lit" style="--d:${delay}ms"></i>` : '<i></i>';
  }).join('');
});
document.querySelectorAll('.step').forEach((s, i) => s.style.setProperty('--i', i));

function onceVisible(el, threshold, fn) {
  const io = new IntersectionObserver(([en]) => {
    if (en.isIntersecting) { io.disconnect(); fn(); }
  }, { threshold });
  io.observe(el);
}
onceVisible(document.getElementById('spot'), 0.4, () => document.getElementById('spot').classList.add('on'));
onceVisible(document.querySelector('.steps'), 0.35, () => document.querySelector('.steps').classList.add('flow'));
document.querySelectorAll('.feat-grid').forEach(grid => {
  [...grid.children].forEach((f, i) => f.style.setProperty('--i', i));
  onceVisible(grid, 0.1, () => grid.classList.add('seen'));
});
const dash = document.querySelector('.dash');
if (dash.getBoundingClientRect().top > innerHeight * 0.8) {
  dash.classList.add('wait');
  onceVisible(dash, 0.35, () => dash.classList.remove('wait'));
}
const hero = document.querySelector('.hero');
new IntersectionObserver(([en]) => hero.classList.toggle('off', !en.isIntersecting)).observe(hero);

/* ---------- How It Works rows: collapsed on phones, always open on wider screens ---------- */
const phoneMQ = matchMedia('(max-width:560px)');
const howRows = [...document.querySelectorAll('.how-row details')];
function setHowRows() {
  howRows.forEach(d => {
    d.open = !phoneMQ.matches;
    d.querySelector('summary').tabIndex = phoneMQ.matches ? 0 : -1;
  });
}
howRows.forEach(d => d.querySelector('summary').addEventListener('click', e => {
  if (!phoneMQ.matches) e.preventDefault();
}));
phoneMQ.addEventListener('change', setHowRows);
setHowRows();

/* ---------- Hero ticker ---------- */
const icon = name => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg> `;
const tickerItems = [
  icon("trending-up") + "<b>BFSI</b> — Stock Broking, Insurance & Compliance",
  icon("car") + "<b>EV & Automotive</b> — Dealership Sales QA",
  icon("headphones") + "<b>BPO</b> — Contact Centre QA",
  icon("users") + "<b>HR</b> — Recruitment Intelligence",
  icon("building-2") + "<b>Real Estate</b> — Site-Visit & Sales Calls",
  icon("graduation-cap") + "<b>EdTech</b> — Admissions Counselling QA",
  icon("hospital") + "<b>Healthcare</b> — Patient Call Experience",
  icon("phone") + "<b>100%</b> Call Coverage",
  icon("globe") + "<b>15+</b> Languages Supported",
  icon("bot") + "<b>Agentic AI</b> — No Manual Listening",
  icon("chart-column") + "<b>Real-Time</b> CXO Dashboards",
  icon("lock") + "<b>Secure</b> Encrypted Storage"
];
const ticker = document.getElementById('ticker');
let ti = 0;
function rotateTicker() {
  ticker.innerHTML = tickerItems[ti];
  ti = (ti + 1) % tickerItems.length;
  if (animateCounts) ticker.animate(
    [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
    { duration: 350, easing: 'ease-out' }
  );
}
rotateTicker();
const tickerBtn = document.getElementById('tickerBtn');
let tickerTimer = null;
function playTicker(play) {
  clearInterval(tickerTimer);
  tickerTimer = play ? setInterval(rotateTicker, 2600) : null;
  document.documentElement.classList.toggle('still', !play); // also stops the hero background
  tickerBtn.textContent = play ? 'Pause' : 'Play';
  tickerBtn.setAttribute('aria-label', (play ? 'Pause' : 'Play') + ' highlights and background animation');
}
tickerBtn.addEventListener('click', () => playTicker(!tickerTimer));
playTicker(!matchMedia('(prefers-reduced-motion: reduce)').matches);

/* ---------- Industry tabs (deep-linkable: #industries=ev etc.) ---------- */
const tabList = document.querySelector('.tabs');
const tabs = [...document.querySelectorAll('.tab')];
const pill = document.createElement('span');
pill.className = 'tab-pill';
pill.setAttribute('aria-hidden', 'true');
tabList.prepend(pill);
function movePill() {
  const t = tabs.find(x => x.getAttribute('aria-selected') === 'true');
  pill.style.width = t.offsetWidth + 'px';
  pill.style.height = t.offsetHeight + 'px';
  pill.style.transform = `translate(${t.offsetLeft}px,${t.offsetTop}px)`;
}
movePill();
// Tabs change size when web fonts load, and wrap differently when the window resizes
const pillRO = new ResizeObserver(movePill);
[tabList, ...tabs].forEach(el => pillRO.observe(el));
requestAnimationFrame(() => requestAnimationFrame(() => pill.classList.add('ready')));
function activateTab(key, updateHash = true) {
  const btn = tabs.find(t => t.dataset.tab === key);
  if (!btn) return;
  tabs.forEach(x => {
    x.setAttribute('aria-selected', String(x === btn));
    x.tabIndex = x === btn ? 0 : -1;
  });
  movePill();
  // Centre the active tab when the row scrolls sideways (phones)
  tabList.scrollLeft += btn.getBoundingClientRect().left - tabList.getBoundingClientRect().left - (tabList.clientWidth - btn.offsetWidth) / 2;
  document.querySelectorAll('.ind-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-' + key).classList.add('active');
  if (updateHash) history.replaceState(null, '', '#industries=' + key);
}
tabs.forEach(t => t.addEventListener('click', () => activateTab(t.dataset.tab)));
document.querySelectorAll('[data-goto-tab]').forEach(a =>
  a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; // new tab or window: the link's own hash opens the tab
    e.preventDefault();
    activateTab(a.dataset.gotoTab);
    tabList.scrollIntoView();
    document.getElementById('tab-' + a.dataset.gotoTab).focus({ preventScroll: true });
  })
);
// Open the right tab if the page loads with #industries=<key>
const hashMatch = location.hash.match(/^#industries=(\w+)/);
if (hashMatch) {
  activateTab(hashMatch[1], false);
  tabList.scrollIntoView();
  // Web fonts change the height of the content above, so line up again once they load
  document.fonts.ready.then(() => tabList.scrollIntoView());
}
// Keyboard navigation for tabs
tabList.addEventListener('keydown', e => {
  if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
  e.preventDefault();
  const i = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true');
  const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1
    : (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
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
  if (!window.intlTelInput) return null; // CDN blocked: plain phone field still works
  return window.intlTelInput(input, {
    initialCountry: "in",
    separateDialCode: true,
    preferredCountries: ["in", "us", "gb", "ae", "sg", "au"],
    utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@23.0.10/build/js/utils.js",
    // Attach the dropdown to the <dialog>: outside the scrolling card, but still in the top layer
    dropdownContainer: inModal ? modal : null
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
  const phone = form.querySelector('input[type="tel"]');
  const phoneErr = document.getElementById(phone.id + '-err');
  function setPhoneError(on) {
    phoneErr.hidden = !on;
    if (on) phone.setAttribute('aria-invalid', 'true');
    else phone.removeAttribute('aria-invalid');
  }
  phone.addEventListener('input', () => setPhoneError(false));
  phone.addEventListener('countrychange', () => setPhoneError(false));

  form.addEventListener('submit', e => {
    e.preventDefault();
    errBox.style.display = 'none';
    setPhoneError(false);
    if (!form.reportValidity()) return;

    // Phone is optional, but if entered it must be valid
    const rawPhone = phone.value.trim();
    if (rawPhone && iti?.isValidNumber() === false) {
      setPhoneError(true);
      phone.focus();
      return;
    }
    const fullPhone = !iti ? rawPhone : rawPhone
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

    let failed = false;
    // async wrapper: a missing emailjs becomes a rejection and shows the error box
    (async () => emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params))()
      .then(() => {
        wrap.style.display = 'none';
        success.style.display = 'block';
        success.querySelector('h3').focus();
        form.reset();
        iti?.setCountry('in'); // reset flag/dial code back to India
      })
      .catch(err => {
        failed = true;
        console.error('EmailJS Error:', err);
        errBox.style.display = 'block';
      })
      .finally(() => {
        btn.textContent = orig;
        btn.disabled = false;
        if (failed) btn.focus(); // disabling the button dropped keyboard focus
      });
  });
}

handleForm(document.getElementById('contactForm'), 'contactFormWrap', 'cfSuccess', 'cfError', 'CPluto AI — Website Enquiry', itiContact);
handleForm(document.getElementById('demoForm'), 'dmFormWrap', 'dmSuccess', 'dmError', 'CPluto AI — Demo Request', itiDemo);
