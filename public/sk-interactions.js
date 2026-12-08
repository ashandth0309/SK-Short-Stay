/* Progressive enhancement: native anchors, form, dialog and accessible navigation. */
(() => {
  "use strict";
  if (document.documentElement.dataset.skReady === "true") return;
  /* SK-PREMIUM-NAV-START */
  const header = document.getElementById("site-header");
  const menu = document.querySelector(".menu-toggle");
  const mobile = document.getElementById("mobile-nav");
  const desktop = window.matchMedia("(min-width:1101px)");
  const setMenu = (open, restore = false) => {
    if (!menu || !mobile) return;
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobile.hidden = !open;
    if (restore) menu.focus();
  };
  menu?.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  mobile?.addEventListener("click", e => {
    const link = e.target instanceof Element ? e.target.closest("a") : null;
    if (!link) return;
    const href = link.getAttribute("href");
    const target = href?.startsWith("#") ? document.getElementById(href.slice(1)) : null;
    setMenu(false, !target);
    if (target) {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({preventScroll:true});
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu?.getAttribute("aria-expanded") === "true") { e.preventDefault(); setMenu(false,true); }
  });
  document.addEventListener("pointerdown", e => {
    if (menu?.getAttribute("aria-expanded") === "true" && e.target instanceof Node && !header?.contains(e.target)) setMenu(false,true);
  });
  document.addEventListener("focusin", e => {
    if (menu?.getAttribute("aria-expanded") === "true" && e.target instanceof Node && !header?.contains(e.target)) setMenu(false);
  });
  desktop.addEventListener("change", e => { if (e.matches) setMenu(false); });
  const nav = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = [...new Set(nav.map(a => a.getAttribute("data-nav")))].map(id => document.getElementById(id)).filter(Boolean);
  /* SK-SCROLL-PERF-V1 */
  const headerShell = header?.querySelector(".header-shell");
  let ticking = false;
  let lastCurrent;
  let lastProgress;
  const updateNav = () => {
    const threshold = (headerShell?.getBoundingClientRect().height || 76) + 45;
    let current = sections[0]?.id;
    for (const section of sections) if (section.getBoundingClientRect().top <= threshold) current = section.id;
    const maxScroll = Math.max(0,document.documentElement.scrollHeight - window.innerHeight);
    if (maxScroll > 0 && window.scrollY >= maxScroll - 5) current = sections.at(-1)?.id;
    if (current !== lastCurrent || lastProgress === undefined) {
      nav.forEach(a => {
        const active = a.getAttribute("data-nav") === current;
        if (active && a.getAttribute("aria-current") !== "location") a.setAttribute("aria-current", "location");
        else if (!active && a.hasAttribute("aria-current")) a.removeAttribute("aria-current");
      });
      lastCurrent = current;
    }
    header?.classList.toggle("is-scrolled", window.scrollY > 20);
    const progress = String(maxScroll ? Math.min(1,Math.max(0,window.scrollY / maxScroll)) : 0);
    if (progress !== lastProgress) {
      header?.style.setProperty("--sk-scroll-progress", progress);
      lastProgress = progress;
    }
    ticking = false;
  };
  const scheduleNav = () => { if (!ticking) { ticking = true; requestAnimationFrame(updateNav); } };
  window.addEventListener("scroll",scheduleNav,{passive:true});
  window.addEventListener("resize",scheduleNav,{passive:true});
  window.addEventListener("hashchange",scheduleNav);
  window.addEventListener("load",scheduleNav,{once:true});
  if ("ResizeObserver" in window) new ResizeObserver(scheduleNav).observe(document.body);
  updateNav();
  /* SK-PREMIUM-NAV-END */
  /* SK-GALLERY-CINEMA-START */
  const dialog = document.getElementById("gallery-dialog");
  const photos = Array.from(document.querySelectorAll("[data-photo-index]"));
  let index = 0, requested = 0, opener = null, revision = 0, touch = null;
  const image = document.getElementById("lightbox-image");
  const status = document.getElementById("lightbox-status");
  const commitPhoto = (value) => {
    index = value;
    const data = photos[index].dataset;
    image.alt = data.alt;
    image.src = data.src;
    document.getElementById("lightbox-title").textContent = data.title;
    document.getElementById("lightbox-caption").textContent = data.caption;
    document.getElementById("lightbox-count").textContent = `${index+1} / ${photos.length}`;
    if (status) status.textContent = "";
  };
  // Keep the previous image visible while the next full-size image is decoded.
  const showPhoto = async (value, immediate = false) => {
    requested = (value % photos.length + photos.length) % photos.length;
    const target = requested, ticket = ++revision;
    if (immediate) { commitPhoto(target); return; }
    const candidate = new Image();
    candidate.src = photos[target].dataset.src;
    try {
      await candidate.decode();
      if (ticket !== revision || !dialog.open) return;
      commitPhoto(target);
    } catch {
      if (ticket !== revision || !dialog.open) return;
      requested = index;
      if (status) status.textContent = "This photograph could not be loaded. Please try again.";
    }
  };
  if (dialog instanceof HTMLDialogElement && image && photos.length) {
    photos.forEach((button,i) => button.addEventListener("click", () => {
      opener = button;
      showPhoto(i,true);
      dialog.showModal();
      document.body.classList.add("gallery-active");
      dialog.querySelector("[data-gallery-close]")?.focus({preventScroll:true});
    }));
    dialog.querySelector("[data-gallery-close]")?.addEventListener("click", () => dialog.close());
    dialog.querySelector("[data-gallery-prev]")?.addEventListener("click", () => showPhoto(requested-1));
    dialog.querySelector("[data-gallery-next]")?.addEventListener("click", () => showPhoto(requested+1));
    dialog.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") {e.preventDefault();showPhoto(requested-1);}
      if (e.key === "ArrowRight") {e.preventDefault();showPhoto(requested+1);}
    });
    const frame = dialog.querySelector(".lightbox-image-wrap");
    frame?.addEventListener("pointerdown", e => { if(e.pointerType === "touch") touch={x:e.clientX,y:e.clientY,id:e.pointerId}; });
    frame?.addEventListener("pointerup", e => {
      if (!touch || touch.id !== e.pointerId) return;
      const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;
      if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) showPhoto(requested+(dx<0?1:-1));
    });
    frame?.addEventListener("pointercancel",()=>{touch=null;});
    dialog.addEventListener("close", () => {revision++;touch=null;document.body.classList.remove("gallery-active");opener?.focus({preventScroll:true});});
    dialog.addEventListener("click", e => {if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  }
  /* SK-GALLERY-CINEMA-END */
  const form = document.getElementById("enquiry-form");
  if (form instanceof HTMLFormElement) {
    const checkIn = form.elements.namedItem("checkIn"), checkOut = form.elements.namedItem("checkOut"), guests = form.elements.namedItem("guests"), message = form.elements.namedItem("message"), mattress = form.elements.namedItem("mattress"), largerGroup = form.elements.namedItem("largerGroup");
    const price = Number(form.dataset.rate), standardGuests=Number(form.dataset.standardGuests), mattressFrom=Number(form.dataset.mattressFrom), phone=form.dataset.whatsapp;
    const estimate = document.getElementById("estimate-price"), duration=document.getElementById("estimate-nights"), error=document.getElementById("booking-error"), mattressRow=form.querySelector(".mattress-request"), largerRow=document.getElementById("larger-group");
    const guestCount = () => guests.value === "more" ? Number(largerGroup.value) : Number(guests.value);
    const today = () => new Intl.DateTimeFormat("sv-SE", { timeZone:"Asia/Colombo",year:"numeric",month:"2-digit",day:"2-digit" }).format(new Date());
    const nights = () => checkIn.value && checkOut.value ? (Date.parse(checkOut.value)-Date.parse(checkIn.value))/86400000 : 0;
    const money = value => new Intl.NumberFormat("en-LK").format(value);
    const fail = text => {error.textContent=text;error.hidden=false;};
    const update = () => {
      checkIn.min = today();checkOut.min=checkIn.value || today();
      const n=nights();const valid=Number.isFinite(n)&&n>0&&checkIn.value>=today();
      estimate.textContent=valid?`LKR ${money(n*price)}`:"—";
      duration.textContent=valid?`${n} ${n===1?"night":"nights"}`:"Select your travel dates";
      const larger = guests.value === "more";
      largerRow.hidden = !larger;
      largerRow.style.display = larger ? "" : "none";
      largerGroup.disabled = !larger;
      largerGroup.required = larger;
      if (!larger) largerGroup.value = "";
      mattressRow.hidden = !(larger || guestCount() >= mattressFrom);
      if(mattressRow.hidden)mattress.checked=false;
      error.hidden=true;
    };
    form.addEventListener("input",update);form.addEventListener("change",update);update();
    form.querySelector("button[type=submit]").disabled=false;
    form.addEventListener("submit", e => {
      e.preventDefault();update();const n=nights(),g=guestCount();
      if(!checkIn.value||!checkOut.value){fail("Please select your arrival and departure dates.");return;}
      if(checkIn.value<today()){fail("Please select an arrival date from today onwards.");return;}
      if(!Number.isFinite(n)||n<=0||!Number.isInteger(n)){fail("Check-out must be after your check-in date.");return;}
      if(!Number.isSafeInteger(g)||g<1||(guests.value==="more" ? g<=standardGuests : g>standardGuests)){fail(guests.value==="more" ? `Please enter the exact number of guests (at least ${standardGuests+1}).` : "Please select a valid number of guests.");return;}
      const lines=["Hello SK Short Stays!", "I would like to enquire about your Colombo 06 residence.",`Check-in: ${checkIn.value}`,`Check-out: ${checkOut.value}`,`Duration: ${n} night(s)`,`Guests: ${g}`,`Estimated base accommodation cost: LKR ${money(n*price)} (subject to host confirmation)`];
      if(mattress.checked) lines.push("Additional floor mattress requested.");
      if(g>=mattressFrom) lines.push("Please confirm sleeping arrangements and guest capacity for this group.");
      if(message.value.trim())lines.push(`Additional message: ${message.value.trim()}`);
      lines.push("Please confirm availability, final pricing and guest arrangements. Thank you!");
      window.location.assign(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`);
    });
  }
  const openPrivacy = () => { if(location.hash==="#privacy"){const privacy=document.getElementById("privacy");if(privacy instanceof HTMLDetailsElement)privacy.open=true;} };
  window.addEventListener("hashchange",openPrivacy);openPrivacy();
  document.documentElement.dataset.skReady="true";
})();

/* SK-SCROLL-MOTION-START — full-page cinematic text reveals v2 */
(() => {
  if (!window.IntersectionObserver || !Element.prototype.animate || document.documentElement.dataset.skMotion === 'true') return;
  document.documentElement.dataset.skMotion = 'true';
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  // SK-MOBILE-MOTION-V1 — native touch scroll, lightweight one-shot text reveals.
  const touchLayout = matchMedia('(pointer: coarse), (max-width: 760px)');
  // Animate independent text blocks, not layout containers, photos, buttons or forms.
  // The approved hero opening and hover zoom remain controlled by existing CSS.
  const selectors = [
    '#the-stay .residence-copy > .section-label', '#the-stay .residence-copy > h2',
    '#the-stay .residence-copy > p', '#the-stay .residence-figure figcaption',
    '#the-stay .residence-sleep-heading', '#the-stay .room-summary > div',
    '#gallery .section-head > div:first-child', '#gallery .gallery-heading-copy',
    '#gallery .gallery-item figcaption', '#gallery .gallery-endnote > span',
    '#facilities .section-head > div', '#facilities .section-head > p',
    '#facilities .facilities-subhead', '#facilities .facilities-grid article > div',
    '#facilities .arrival-intro', '#facilities .arrival-panel > div:not(.arrival-intro)',
    '#facilities .house-rules-heading', '#facilities .stay-notices article > h4',
    '#facilities .stay-notices article > p', '#facilities .house-rule-band > div',
    '#location .location-copy > .section-label', '#location .location-copy > h2',
    '#location .location-copy > p', '#location .location-address-panel > address',
    '#location .location-caption', '#nearby .section-head > div', '#nearby .section-head > p',
    '#nearby .nearby-highlights > div > strong', '#nearby .nearby-highlights > div > span',
    '#nearby .nearby-guide-heading > div', '#nearby .nearby-guide-heading > p',
    '#nearby .nearby-category-title', '#booking-enquiry .section-head > div',
    '#booking-enquiry .section-head > p', '#booking-enquiry .channel-heading > div',
    '#booking-enquiry .external-channel > p:not(.fine-print)',
    '#booking-enquiry .platform-list > div', '#booking-enquiry .platform-photo figcaption',
    '#faq .faq-editorial-head > div:first-child', '#faq .faq-editorial-intro > p',
    '#faq .faq-group-heading', '#faq .faq-question',
    '#contact .footer-lead > div:first-child', '#contact .footer-invitation > p',
    '#contact .footer-brand-column > p', '#contact .footer-columns h3',
    '#contact .footer-columns address', '#contact .footer-credit > span:first-child'
  ];
  const forbidden = 'img, picture, video, canvas, iframe, form, input, textarea, select, button, a, dialog, [contenteditable]';
  const candidates = Array.from(document.querySelectorAll(selectors.join(','))).filter(node =>
    !node.matches(forbidden) && !node.querySelector(forbidden) && !node.closest('dialog, form, #home, #site-header')
  );
  const set = new Set(candidates);
  const targets = candidates.filter(node => {
    for (let p = node.parentElement; p; p = p.parentElement) if (set.has(p)) return false;
    return true;
  });
  const seen = new WeakSet();
  const running = new Map();
  const viewportHeight = () => document.documentElement.clientHeight || innerHeight;
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    const height = viewportHeight();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const target = entry.target;
      observer.unobserve(target);
      seen.add(target);
      const top = entry.boundingClientRect.top;
      // Use the observer's geometry snapshot instead of requesting fresh layout.
      // Never reanimate already visible content after a rapid jump or restore.
      const mobile = touchLayout.matches;
      const h = height;
      // Touch flings can cross the old 72px entry band before the observer fires.
      // Never animate content already well inside the viewport or under keyboard focus.
      const entryLimit = mobile ? h * .55 : h - 72;
      if (preference.matches || top < entryLimit || target.contains(document.activeElement) || (mobile && running.size >= 4)) continue;
      const animation = target.animate([
        {transform: mobile ? 'translateY(8px)' : 'translateY(14px)', opacity: mobile ? 0.90 : 0.86},
        {transform: 'translateY(0)', opacity: 1}
      ], {duration: mobile ? 400 : 780, delay: mobile ? Math.min(order++ * 25, 75) : Math.min(order++ * 45, 135), easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards'});
      running.set(target, animation);
      const release = () => { if (running.get(target) === animation) running.delete(target); };
      animation.addEventListener('finish', release, {once: true});
      animation.addEventListener('cancel', release, {once: true});
    }
  }, {threshold: 0, rootMargin: '0px 0px 24px 0px'});
  const enable = () => {
    if (preference.matches) return;
    targets.forEach(target => {
      if (seen.has(target)) return;
      const rect = target.getBoundingClientRect();
      if (rect.top < viewportHeight() || !rect.width || !rect.height) { seen.add(target); return; }
      observer.observe(target);
    });
  };
  const stop = () => {
    observer.disconnect();
    for (const animation of running.values()) animation.cancel();
    running.clear();
  };
  enable();
  preference.addEventListener?.('change', event => { if (event.matches) stop(); else enable(); });
  // Cancel a reveal if keyboard focus reaches its content; never impede accessibility.
  document.addEventListener('focusin', event => {
    for (const [target, animation] of running) if (target.contains(event.target)) animation.cancel();
  });
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', event => { if (event.persisted) enable(); });
})();
/* SK-SCROLL-MOTION-END */
