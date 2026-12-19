(() => {
  "use strict";
  let activeProduct = "p1";
  const productDialog = document.getElementById("product-dialog");
  const enquiryDialog = document.getElementById("enquiry-dialog");
  const form = document.getElementById("enquiry-form");
  const result = document.getElementById("enquiry-result");
  const interest = document.getElementById("interest");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuButton = document.querySelector(".menu-toggle");
  const productGallery = document.getElementById("product-gallery");
  const products = {
    p1: {
      label: window.translateLabel("P1 SOLO / PERSONAL FLIGHT"),
      title: window.translateLabel("One seat. Open sky."),
      copy: window.translateLabel("P1 Solo pairs an open cockpit with four ducted lift fans. The design targets about 40 minutes in the air for a single pilot."),
      alt: window.translateLabel("P1 Solo in a dark studio."),
      image: "img/p1-campaign-v2-studio.webp",
      specs: [
        [window.translateLabel("Seats"), "1"],
        [window.translateLabel("Range"), window.translateLabel("about 100 km")],
        [window.translateLabel("Cruise speed"), window.translateLabel("about 150 km/h")],
        [window.translateLabel("Flight time"), window.translateLabel("about 40 minutes")],
      ],
    },
    p2: {
      label: window.translateLabel("P2 / PERSONAL FLIGHT"),
      title: window.translateLabel("A sky for two."),
      copy: window.translateLabel("The first time you see your hometown from above, you want to point it out to someone. P2 places two seats side by side beneath one panoramic canopy."),
      alt: window.translateLabel("P2 in pearl white with a dark canopy and champagne gold detailing."),
      image: "img/p2-pearl-clean.webp",
      specsLabel: window.translateLabel("Design overview"),
      specs: [
        [window.translateLabel("Seating"), window.translateLabel("Two, side by side")],
        [window.translateLabel("Cabin"), window.translateLabel("Enclosed")],
        [window.translateLabel("Lift"), window.translateLabel("Four wing ducts")],
        [window.translateLabel("Forward thrust"), window.translateLabel("Twin rear fans")],
      ],
    },
    c5: {
      label: window.translateLabel("C5 / LIGHT CARGO"),
      title: window.translateLabel("Across the river."),
      copy: window.translateLabel("C5 combines a high wing with four lift propellers. Its target payload is 5 kg, with a design range of about 130 km."),
      alt: window.translateLabel("C5 light cargo aircraft in a light studio."),
      image: "img/c5-campaign-studio.webp",
      specs: [
        [window.translateLabel("Powertrain"), window.translateLabel("All-electric")],
        [window.translateLabel("Payload"), "5 kg"],
        [window.translateLabel("Range"), window.translateLabel("about 130 km")],
        [window.translateLabel("Cruise speed"), window.translateLabel("about 80 km/h")],
        [window.translateLabel("Takeoff weight"), window.translateLabel("under 55 lb")],
      ],
    },
    c30: {
      label: window.translateLabel("C30 / CARGO TRANSPORT"),
      title: window.translateLabel("The longer route."),
      copy: window.translateLabel("C30 is our flagship cargo aircraft. Its hybrid-electric powertrain is designed for long routes between regional hubs. It supports automatic takeoff, autonomous return to home and automatic landing."),
      alt: window.translateLabel("C30 cargo aircraft with twin rotor booms and landing skids."),
      image: "img/c30-campaign-studio.webp",
      specs: [
        [window.translateLabel("Powertrain"), window.translateLabel("Hybrid-electric")],
        [window.translateLabel("Payload"), window.translateLabel("20 to 30 kg")],
        [window.translateLabel("Range"), window.translateLabel("more than 400 km")],
        [window.translateLabel("Cruise speed"), window.translateLabel("about 100 km/h")],
      ],
    },
    s20: {
      label: window.translateLabel("S20 SHUTTLE / SHORT-HOP CARGO"),
      title: window.translateLabel("Closer, by air."),
      copy: window.translateLabel("S20 Shuttle is designed for repeated trips between nearby sites. We designed the aircraft and its ground charger together, with a target range of 45 km per flight."),
      specs: [
        [window.translateLabel("Powertrain"), window.translateLabel("All-electric")],
        [window.translateLabel("Payload"), "20 kg"],
        [window.translateLabel("Range"), window.translateLabel("about 45 km per flight")],
        [window.translateLabel("Cruise speed"), window.translateLabel("about 115 km/h")],
      ],
      defaultView: "charging",
      views: {
        aircraft: {
          alt: window.translateLabel("S20 Shuttle tail-sitter cargo aircraft standing upright on orange tail fins."),
          image: "img/s20-campaign-studio.webp",
        },
        charging: {
          alt: window.translateLabel("S20 Shuttle connected by a visible black cable to a VALSHAMR ground charging station."),
          image: "img/s20-charging-campaign-studio.webp",
        },
      },
    },
  };
  // Keep the three-quarter, side and rear views in sync with the expanded gallery.
  const stage = document.getElementById("p2-stage");
  const shots = [...stage.querySelectorAll("[data-view]")];
  const controls = document.querySelector(".p2-views");
  const lightbox = document.getElementById("p2-lightbox");
  const enlarged = document.getElementById("p2-enlarged");
  const enlargedControls = controls.cloneNode(true);
  enlargedControls.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-controls", enlarged.id);
  });
  lightbox.append(enlargedControls);

  let angle = 0;
  function showAngle(index) {
    angle = (index + shots.length) % shots.length;
    const current = shots[angle];
    shots.forEach((img) => {
      img.classList.toggle("is-current", img === current);
      img.setAttribute("aria-hidden", String(img !== current));
    });
    document.querySelectorAll("[data-angle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.angle === current.dataset.view));
    });
    enlarged.src = current.src;
    enlarged.alt = current.alt;
  }
  [controls, enlargedControls].forEach((group) => {
    group.querySelectorAll("button").forEach((button, index) => {
      button.addEventListener("click", () => showAngle(index));
    });
  });
  document.querySelector(".p2-expand").addEventListener("click", () => {
    showAngle(angle);
    lightbox.showModal();
    syncModalState();
  });
  document.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return;
    if (!lightbox.open && (document.querySelector("dialog[open]") ||
        !mobileMenu.hidden || stage.getBoundingClientRect().bottom < window.innerHeight * 0.5)) return;
    event.preventDefault();
    showAngle(angle + (event.key === "ArrowLeft" ? -1 : 1));
    const group = event.target.closest(".p2-views");
    if (group) group.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
  });
  [stage, enlarged].forEach((surface) => {
    let start;
    surface.addEventListener("touchstart", (event) => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    surface.addEventListener("touchend", (event) => {
      if (!start || event.touches.length) return;
      const dx = event.changedTouches[0].clientX - start.clientX;
      const dy = event.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > Math.max(40, 1.5 * Math.abs(dy))) showAngle(angle + (dx < 0 ? 1 : -1));
      start = null;
    }, { passive: true });
  });

  // Image markers and the design index are two ways to inspect the same part.
  const features = document.querySelectorAll("[data-feature]");
  features.forEach((control) => {
    control.addEventListener("click", () => {
      const name = control.dataset.feature;
      const collapse = control.getAttribute("aria-expanded") === "true";
      features.forEach((item) => {
        const selected = item.dataset.feature === name && !collapse;
        const state = item.hasAttribute("aria-expanded") ? "aria-expanded" : "aria-pressed";
        item.setAttribute(state, String(selected));
        document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
      });
    });
  });

  function updateProduct() {
    const product = products[activeProduct];
    productDialog.dataset.product = activeProduct;
    document.getElementById("product-dialog-label").textContent = product.label;
    document.getElementById("product-dialog-title").textContent = product.title;
    document.getElementById("product-dialog-copy").textContent = product.copy;
    productDialog.querySelector(".product-specs-label").textContent = product.specsLabel || window.translateLabel("Design targets");
    const specs = document.getElementById("product-dialog-specs");
    specs.replaceChildren(
      ...product.specs.map(([term, value]) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = term;
        dd.textContent = value;
        row.append(dt, dd);
        return row;
      }),
    );
    productGallery.hidden = !product.views;
    setProductView(product.defaultView);
  }
  function setProductView(view) {
    const product = products[activeProduct];
    const visual = product.views?.[view] || product;
    const img = document.getElementById("product-dialog-image");
    img.src = visual.image;
    img.alt = visual.alt;
    productGallery.querySelectorAll("[data-product-view]").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.productView === view),
      );
    });
  }
  productGallery.querySelectorAll("[data-product-view]").forEach((button) => {
    button.addEventListener("click", () =>
      setProductView(button.dataset.productView),
    );
  });
  function buildSummary(data) {
    const option = [...interest.options].find(
      (item) => item.value === data.interest,
    );
    const labels = [
      window.translateLabel("Name"),
      window.translateLabel("Email"),
      window.translateLabel("Company / organization"),
      window.translateLabel("Interest"),
      window.translateLabel("Message"),
    ];
    const values = [
      data.name,
      data.email,
      data.company || "—",
      option.textContent,
      data.message,
    ];
    return (
      "VALSHAMR\n\n" +
      labels.map((label, i) => label + ": " + values[i]).join("\n\n")
    );
  }
  function syncModalState() {
    document.body.classList.toggle(
      "modal-open",
      !!document.querySelector("dialog[open]"),
    );
  }
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("close", syncModalState);
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      )
        dialog.close();
    });
    dialog
      .querySelector("[data-close-dialog]")
      .addEventListener("click", () => dialog.close());
  });
  document.querySelectorAll("[data-open-product]").forEach((button) => {
    button.addEventListener("click", () => {
      activeProduct = button.dataset.openProduct;
      updateProduct();
      productDialog.showModal();
      productDialog.scrollTop = 0;
      syncModalState();
    });
  });
  function openEnquiry(topic) {
    if (productDialog.open) productDialog.close();
    form.hidden = false;
    result.hidden = true;
    interest.value = topic;
    enquiryDialog.showModal();
    syncModalState();
  }
  document.querySelectorAll("[data-enquiry]").forEach((button) => {
    button.addEventListener("click", () => openEnquiry(button.dataset.enquiry));
  });
  document
    .getElementById("product-enquiry")
    .addEventListener("click", () => openEnquiry(activeProduct));
  const ENQUIRY_ENDPOINT =
    "https://script.google.com/macros/s/AKfycbwJYHzcLdLwrbAvtbQfZWFN19gbcCStis7jyat2tNFLJqG8Cq0pNam_OP7fRCK40FEzkQ/exec";
  const submitButton = form.querySelector('button[type="submit"]');
  const resultLabel = result.querySelector(".result-label");
  const resultSubtitle = result.querySelector(".result-subtitle");
  const resultActions = result.querySelector(".result-actions");
  const failedLabel = resultLabel.textContent;
  const failedSubtitle = resultSubtitle.innerHTML;
  let sending = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    const option = [...interest.options].find(
      (item) => item.value === data.interest,
    );
    document.getElementById("enquiry-summary").textContent = buildSummary(data);
    document.getElementById("copy-status").textContent = "";
    sending = true;
    submitButton.disabled = true;
    submitButton.textContent = window.translateLabel("Sending…");
    let sent = false;
    try {
      const response = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        body: new URLSearchParams({
          name: data.name,
          email: data.email,
          company: data.company || "",
          interest: option.dataset.original || option.textContent,
          message: data.message,
          website: data.website || "",
        }),
      });
      sent = (await response.json()).result === "ok";
    } catch (_) {
      sent = false;
    }
    sending = false;
    submitButton.disabled = false;
    submitButton.textContent = window.translateLabel("Send enquiry");
    if (sent) {
      resultLabel.textContent = window.translateLabel("Thank you. Your enquiry has been sent.");
      resultSubtitle.textContent =
        window.translateLabel("We will reply to the email address you gave. Here is a copy of what you sent.");
      form.reset();
    } else {
      resultLabel.textContent = failedLabel;
      resultSubtitle.innerHTML = failedSubtitle;
    }
    resultActions.hidden = sent;
    form.hidden = true;
    result.hidden = false;
    if (!sent) document.getElementById("copy-enquiry").focus();
  });
  document.getElementById("edit-enquiry").addEventListener("click", () => {
    form.hidden = false;
    result.hidden = true;
    form.elements.name.focus();
  });
  document
    .getElementById("copy-enquiry")
    .addEventListener("click", async () => {
      const summary = document.getElementById("enquiry-summary");
      const status = document.getElementById("copy-status");
      try {
        await navigator.clipboard.writeText(summary.textContent);
        status.textContent = window.translateLabel("Copied.");
      } catch (_) {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(summary);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = window.translateLabel("Text selected. Use your device’s Copy command.");
      }
    });
  function closeMenu() {
    mobileMenu.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", window.translateLabel("Open navigation"));
  }
  menuButton.addEventListener("click", () => {
    mobileMenu.hidden = !mobileMenu.hidden;
    menuButton.setAttribute("aria-expanded", String(!mobileMenu.hidden));
    menuButton.setAttribute(
      "aria-label",
      mobileMenu.hidden ? window.translateLabel("Open navigation") : window.translateLabel("Close navigation"),
    );
  });
  document
    .querySelectorAll(".mobile-menu a, .site-header a")
    .forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu.hidden) {
      closeMenu();
      menuButton.focus();
    }
  });
})();

