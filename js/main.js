// Header: pick up a dark, blurred backing once the page scrolls.
const header = document.getElementById("site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Interest form: POST to Formspree as JSON, then show the "on the list" state.
for (const form of document.querySelectorAll("form.interest-form")) {
  const saved = form.nextElementSibling;
  const button = form.querySelector("button");
  const label = form.querySelector("[data-label]");
  const glyph = form.querySelector("[data-glyph]");
  const status = form.querySelector("[data-status]");
  const endpoint = form.dataset.endpoint;
  const configured = endpoint && !endpoint.includes("YOUR_FORM_ID");
  let busy = false;

  const setState = (state, message = "") => {
    button.disabled = state === "sending";
    form.setAttribute("aria-busy", String(state === "sending"));
    label.textContent = state === "error" ? "Try again" : "Count me in";
    glyph.textContent = state === "sending" ? "…" : "→";
    status.textContent = message;
    status.setAttribute("role", state === "error" ? "alert" : "status");
  };

  // Mark empty required fields as invalid while the user fixes them.
  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true" && e.target.checkValidity()) {
      e.target.removeAttribute("aria-invalid");
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (busy) return;

    const invalid = [...form.elements].filter((el) => el.willValidate && !el.checkValidity());
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    if (invalid.length) {
      invalid.forEach((el) => el.setAttribute("aria-invalid", "true"));
      invalid[0].focus();
      const email = form.elements.email;
      setState("error", invalid.includes(email) && email.value
        ? "That email address doesn't look right."
        : "Please add your name and email.");
      label.textContent = "Count me in";
      return;
    }

    if (!configured) {
      setState("error", "The form isn't connected yet. Set data-endpoint in index.html.");
      return;
    }

    busy = true;
    setState("sending");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
      const data = Object.fromEntries(new FormData(form));
      data._subject = `CoevCon RTP interest: ${data.name}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      form.hidden = true;
      const lede = form.closest(".panel-body")?.querySelector(".panel-lede");
      if (lede) lede.hidden = true;
      saved.hidden = false;
      saved.focus({ preventScroll: true });
      form.closest(".panel")?.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch {
      setState("error", "We couldn't save your response. Please try again.");
    } finally {
      busy = false;
      clearTimeout(timer);
    }
  });
}
