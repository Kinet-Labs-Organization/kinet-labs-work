// To receive form messages without opening the visitor's email app, paste a form
// service endpoint here (for example from Formspree or Web3Forms-style services).
const FORM_ENDPOINT = "";
const SITE = window.SITE || {};
const EMAIL = SITE.email;

// put the values from config.js everywhere they are shown
document.querySelectorAll("[data-cfg]").forEach(e => {
  const v = SITE[e.dataset.cfg];
  if (v) { e.textContent = v; e.classList.remove("todo"); }
});
const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.address || "");
document.querySelectorAll("[data-cfg-href]").forEach(a => {
  const k = a.dataset.cfgHref, v = k === "map" ? SITE.address && mapUrl : SITE[k];
  if (!v) return;
  a.href = k === "email" ? "mailto:" + v : k === "phone" ? "tel:" + v.replace(/[^\d+]/g, "") : k === "map" ? mapUrl : v;
});

// prices: an empty value shows "Custom quote"
document.querySelectorAll("[data-price]").forEach(e => {
  const v = SITE[e.dataset.price];
  e.textContent = v ? e.dataset.tpl.replace("{}", v) : "Custom quote";
});
document.querySelectorAll("[data-nburl]").forEach(a => { if (SITE.nudgeBeatUrl) a.href = SITE.nudgeBeatUrl; else a.hidden = true; });

// links to other websites always open in a new tab (email and phone links are left alone)
document.querySelectorAll("a[href]").forEach(a => {
  if (!/^https?:$/.test(a.protocol) || a.host === location.host) return;
  a.target = "_blank";
  if (!/\bnoopener\b/.test(a.rel)) a.rel = (a.rel + " noopener").trim();
});

// office hours in other time zones, following daylight saving changes (India has none)
(() => {
  if (!SITE.officeOpen || !SITE.officeClose) return;
  const dayIn = (d, tz) => new Intl.DateTimeFormat("en-CA", {timeZone: tz}).format(d);
  const today = dayIn(new Date(), "Asia/Kolkata");
  const at = t => new Date(`${today}T${t}:00+05:30`);
  document.querySelectorAll("[data-tz]").forEach(li => {
    const tz = li.dataset.tz;
    const show = d => {
      const day = dayIn(d, tz), shift = day < today ? " (day before)" : day > today ? " (next day)" : "";
      return new Intl.DateTimeFormat("en-US", {timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true}).format(d) + shift;
    };
    const zone = tz === "Asia/Kolkata" ? "IST" : new Intl.DateTimeFormat(tz === "Europe/London" ? "en-GB" : "en-US", {timeZone: tz, timeZoneName: "short"})
      .formatToParts(at(SITE.officeOpen)).find(p => p.type === "timeZoneName").value;
    li.querySelector("span").textContent = `${li.dataset.name} (${zone})`;
    li.querySelector("strong").textContent = `${show(at(SITE.officeOpen))} to ${show(at(SITE.officeClose))}`;
  });
})();

// company details for search engines
const org = document.createElement("script");
org.type = "application/ld+json";
org.textContent = JSON.stringify({"@context": "https://schema.org", "@type": "Organization", name: "Kinet Labs", legalName: "Kinet Labs Work", url: "https://www.kinetlabswork.com/",
  email: SITE.email, telephone: SITE.phone, address: document.querySelector("form[data-contact]") ? SITE.address : undefined, sameAs: [SITE.facebook, SITE.instagram, SITE.linkedin].filter(Boolean)});
document.head.append(org);

// Nudge Beat details for search engines, tying the product site and its social pages to Kinet Labs
if (location.pathname.replace(/\.html$|\/$/, "") === "/nudge-beat" && SITE.nudgeBeatUrl) {
  const app = document.createElement("script");
  app.type = "application/ld+json";
  app.textContent = JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", name: "Nudge Beat", url: SITE.nudgeBeatUrl,
    description: SITE.nudgeBeatAbout, applicationCategory: "MultimediaApplication", operatingSystem: "Web",
    sameAs: [SITE.nudgeBeatLinkedin, SITE.nudgeBeatInstagram, SITE.nudgeBeatFacebook].filter(Boolean),
    publisher: {"@type": "Organization", name: "Kinet Labs", url: "https://www.kinetlabswork.com/"}});
  document.head.append(app);
}

// phones show the Products submenu open, so Nudge Beat is one tap away
if (matchMedia("(max-width: 900px)").matches) document.querySelectorAll(".drop").forEach(d => {
  d.classList.add("open"); d.querySelector(".caret").setAttribute("aria-expanded", "true");
});

document.addEventListener("click", e => {
  const c = e.target.closest(".caret");
  if (c) c.setAttribute("aria-expanded", c.parentElement.classList.toggle("open"));
  else if (!e.target.closest(".drop") && innerWidth > 900) document.querySelectorAll(".drop.open").forEach(d => {
    d.classList.remove("open"); d.querySelector(".caret").setAttribute("aria-expanded", "false");
  });
  const b = e.target.closest(".menu");
  if (!b) return;
  const open = document.querySelector("nav.main").classList.toggle("open");
  b.setAttribute("aria-expanded", open);
});

document.addEventListener("submit", async e => {
  const f = e.target.closest("form[data-contact]");
  if (!f) return;
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f));
  const out = f.querySelector(".status");
  const text = `Name: ${d.name}\nEmail: ${d.email}\nAbout: ${d.topic}\n\n${d.message}`;
  out.hidden = false;
  if (FORM_ENDPOINT) {
    out.textContent = "Sending your message…";
    try {
      const r = await fetch(FORM_ENDPOINT, {method: "POST", headers: {Accept: "application/json"}, body: new FormData(f)});
      if (!r.ok) throw 0;
      out.textContent = "Message sent. We'll reply to " + d.email + ".";
      f.reset();
    } catch { out.textContent = "The message didn't send. Email it to " + EMAIL + ":\n\n" + text; }
    return;
  }
  out.textContent = "Your email app should open with this message. If it doesn't, copy it and send it to " + EMAIL + ".\n\n" + text;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry: " + d.topic)}&body=${encodeURIComponent(text)}`;
});

