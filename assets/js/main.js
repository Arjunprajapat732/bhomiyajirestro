(function () {
  const root = document.body;
  if (!root) return;

  const phone = root.dataset.phone || "+91XXXXXXXXXX";
  const whatsapp = root.dataset.whatsapp || "91XXXXXXXXXX";
  const mapUrl = root.dataset.mapUrl || "#";

  const digitsOnly = (value) => String(value || "").replace(/\D/g, "");
  const waNumber = digitsOnly(whatsapp);

  // Footer year
  document.querySelectorAll(".js-year").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Wire up Call links
  document.querySelectorAll(".js-call").forEach((a) => {
    if (a.tagName !== "A") return;
    a.setAttribute("href", `tel:${phone}`);
  });

  // Wire up Directions links
  document.querySelectorAll(".js-directions").forEach((a) => {
    if (a.tagName !== "A") return;
    a.setAttribute("href", mapUrl);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });

  const openWhatsApp = (text) => {
    if (!waNumber) return;
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // WhatsApp order buttons
  document.querySelectorAll(".js-whatsapp-order").forEach((btn) => {
    btn.addEventListener("click", () => {
      const custom = btn.getAttribute("data-message");
      const text =
        custom ||
        "Hi Bhomiyaji Icecream Parlour & Restaurant, I would like to order. Please share today’s available items and prices.";
      openWhatsApp(text);
    });
  });

  // WhatsApp form (Contact page)
  document.querySelectorAll(".js-whatsapp-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const mobile = String(fd.get("phone") || "").trim();
      const message = String(fd.get("message") || "").trim();

      if (!name || !message) {
        form.classList.add("was-validated");
        return;
      }

      const textLines = [
        `Name: ${name}`,
        mobile ? `Mobile: ${mobile}` : null,
        "",
        message
      ].filter(Boolean);

      openWhatsApp(textLines.join("\n"));
    });
  });

  // Simple reveal-on-scroll animation
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (revealEls.length) {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }
})();
