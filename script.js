/* =========================================================
   AWA Agriculture Limited: site settings
   Change these three values before you deploy.
   WHATSAPP_NUMBER: international format, digits only, no "+"
   e.g. 08012345678 becomes 2348012345678
   ========================================================= */
const SETTINGS = {
  WHATSAPP_NUMBER: "2349073757945",
  EMAIL: "awaagriculturefarm@gmail.com",
  INSTAGRAM: "awaagriculturefarm"
};

(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Contact details
  const local = "0" + SETTINGS.WHATSAPP_NUMBER.replace(/^234/, "");
  const phone = $("#contact-phone");
  phone.textContent = local;
  phone.href = `https://wa.me/${SETTINGS.WHATSAPP_NUMBER}`;
  const email = $("#contact-email");
  email.textContent = SETTINGS.EMAIL;
  email.href = `mailto:${SETTINGS.EMAIL}`;
  const ig = $("#contact-ig");
  ig.textContent = "@" + SETTINGS.INSTAGRAM;
  ig.href = `https://instagram.com/${SETTINGS.INSTAGRAM}`;
  $("#wa-float").href = `https://wa.me/${SETTINGS.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello AWA Agriculture, I would like to make an enquiry.")}`;
  $("#wa-float").target = "_blank";
  $("#year").textContent = new Date().getFullYear();

  // Nav background on scroll and mobile menu
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40 || $(".links").classList.contains("open"));
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const menuBtn = $(".menu-btn");
  menuBtn.addEventListener("click", () => {
    const open = $(".links").classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    onScroll();
  });
  $$(".links a").forEach(a => a.addEventListener("click", () => { $(".links").classList.remove("open"); onScroll(); }));

  // Product buttons pre-tick the form and scroll to it
  $$("[data-product]").forEach(btn => btn.addEventListener("click", () => {
    const want = btn.dataset.product;
    $$("input[name=products]").forEach(cb => { cb.checked = cb.value === want; });
    $("#enquiry").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("input[name=name]").focus({ preventScroll: true }), 600);
  }));

  // Videos play when visible
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
  }), { threshold: 0.4 });
  $$("video").forEach(v => io.observe(v));

  // Gallery lightbox
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = "<img alt=''>";
  document.body.appendChild(lb);
  $$(".gallery img").forEach(img => img.addEventListener("click", () => {
    $("img", lb).src = img.src; $("img", lb).alt = img.alt; lb.classList.add("open");
  }));
  lb.addEventListener("click", () => lb.classList.remove("open"));
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("open"); });

  // Enquiry form
  const form = $("#enquiry-form");
  const err = $(".form-error");
  const buildMessage = () => {
    const d = new FormData(form);
    const products = d.getAll("products");
    const name = (d.get("name") || "").trim();
    const tel = (d.get("phone") || "").trim();
    if (!name || !tel) { err.textContent = "Please add your name and phone number."; return null; }
    if (!products.length) { err.textContent = "Please choose at least one product."; return null; }
    err.textContent = "";
    const lines = [
      "Hello AWA Agriculture, I would like to make an enquiry.",
      "",
      `Name: ${name}`,
      `Phone: ${tel}`,
      `Products: ${products.join(", ")}`,
      d.get("quantity") ? `Quantity of interest: ${d.get("quantity")}` : "",
      `Buyer type: ${d.get("buyer")}`,
      d.get("location") ? `Location: ${d.get("location")}` : "",
      d.get("message") ? `Message: ${d.get("message")}` : ""
    ].filter((l, i) => l !== "" || i === 1);
    return lines.join("\n");
  };
  form.addEventListener("submit", e => {
    e.preventDefault();
    const msg = buildMessage();
    if (msg) window.open(`https://wa.me/${SETTINGS.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  });
  $("#send-email").addEventListener("click", () => {
    const msg = buildMessage();
    if (msg) window.location.href = `mailto:${SETTINGS.EMAIL}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(msg)}`;
  });
})();
