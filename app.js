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
      label: "P1 SOLO / PERSONAL FLIGHT",
      title: "One seat. Open sky.",
      copy: "An open cockpit, a sculpted wing and a distinctive four-fan design. P1 makes flight an intensely personal experience.",
      alt: "P1 Solo in a dark studio.",
      image: "img/p1-campaign-v2.webp",
      specs: [
        ["Seats", "1"],
        ["Range", "about 100 km"],
        ["Cruise speed", "about 150 km/h"],
        ["Flight time", "about 40 minutes"],
      ],
    },
    p2: {
      label: "P2 / TWO-SEAT ROAD & AIR",
      title: "A horizon for two.",
      copy: "P2 is a two-seat vehicle for the road and the sky. An enclosed cabin, a high wing and three wheels: personal travel with room to share the experience.",
      alt: "P2 two-seat road and air vehicle in a dark studio.",
      image: "img/p2-campaign.webp",
      specs: [
        ["Seats", "2, plus luggage"],
        ["Range in the air", "400 km"],
        ["Cruise speed", "about 160 km/h"],
        ["On the road", "Three wheels"],
      ],
    },
    c5: {
      label: "C5 / LIGHT CARGO",
      title: "A practical perspective.",
      copy: "C5 is a compact unmanned aircraft for light cargo. Its high wing, lift propellers and clean silhouette express an ambition to connect more places through flight.",
      alt: "C5 light cargo aircraft in a light studio.",
      image: "img/c5-campaign.webp",
      specs: [
        ["Payload", "5 kg"],
        ["Range", "about 130 km"],
        ["Cruise speed", "about 80 km/h"],
        ["Takeoff weight", "under 55 lb"],
      ],
    },
    c30: {
      label: "C30 / CARGO TRANSPORT",
      title: "A larger ambition.",
      copy: "C30 extends the cargo family with a larger aircraft. Its dedicated cargo body, high wing and twin-boom silhouette take on a broader role in moving goods between places.",
      alt: "C30 cargo aircraft with twin rotor booms and landing skids.",
      image: "img/c30-campaign.webp",
      specs: [
        ["Payload", "20 to 30 kg"],
        ["Range", "more than 400 km"],
        ["Cruise speed", "about 100 km/h"],
      ],
    },
    s20: {
      label: "S20 SHUTTLE / SHORT-HOP CARGO",
      title: "Closer, by air.",
      copy: "S20 Shuttle is made for short-hop cargo, with aircraft and ground charging designed together. It stands upright and connects to a dedicated charging station between flights.",
      specs: [
        ["Payload", "20 kg"],
        ["Range", "about 45 km per flight"],
        ["Cruise speed", "about 115 km/h"],
      ],
      defaultView: "charging",
      views: {
        aircraft: {
          alt: "S20 Shuttle tail-sitter cargo aircraft standing upright on orange tail fins.",
          image: "img/s20-campaign.webp",
        },
        charging: {
          alt: "S20 Shuttle connected by a visible black cable to a 55.land ground charging station.",
          image: "img/s20-charging-campaign.webp",
        },
      },
    },
  };
  function updateProduct() {
    const product = products[activeProduct];
    productDialog.dataset.product = activeProduct;
    document.getElementById("product-dialog-label").textContent = product.label;
    document.getElementById("product-dialog-title").textContent = product.title;
    document.getElementById("product-dialog-copy").textContent = product.copy;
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
      "Name",
      "Email",
      "Company / organization",
      "Interest",
      "Message",
    ];
    const values = [
      data.name,
      data.email,
      data.company || "—",
      option.textContent,
      data.message,
    ];
    return (
      "55.land\n\n" +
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
    submitButton.textContent = "Sending…";
    let sent = false;
    try {
      const response = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        body: new URLSearchParams({
          name: data.name,
          email: data.email,
          company: data.company || "",
          interest: option.textContent,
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
    submitButton.textContent = "Send enquiry";
    if (sent) {
      resultLabel.textContent = "Thank you. Your enquiry has been sent.";
      resultSubtitle.textContent =
        "We will reply to the email address you gave. Here is a copy of what you sent.";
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
        status.textContent = "Copied. Send it to hello@55.land.";
      } catch (_) {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(summary);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "Text selected. Use your device’s Copy command.";
      }
    });
  function closeMenu() {
    mobileMenu.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }
  menuButton.addEventListener("click", () => {
    mobileMenu.hidden = !mobileMenu.hidden;
    menuButton.setAttribute("aria-expanded", String(!mobileMenu.hidden));
    menuButton.setAttribute(
      "aria-label",
      mobileMenu.hidden ? "Open navigation" : "Close navigation",
    );
  });
  mobileMenu
    .querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu.hidden) {
      closeMenu();
      menuButton.focus();
    }
  });
})();
