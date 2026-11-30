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
  const products = {
    p1: {
      label: "P1 SOLO / PERSONAL FLIGHT",
      title: "One seat. Open sky.",
      copy: "Our first focus is a personal flight concept: an open cockpit, a sculpted wing and a distinctive four-fan design. P1 explores the idea of making flight an intensely personal experience.",
      alt: "P1 Solo conceptual aircraft in a dark studio.",
      image: "img/p1-campaign-v2.webp",
    },
    c5: {
      label: "C5 / LIGHT CARGO",
      title: "A practical perspective.",
      copy: "C5 is a compact unmanned aircraft concept for light cargo, being explored alongside P1. Its high wing, lift propellers and clean silhouette express an ambition to connect more places through flight.",
      alt: "C5 light cargo drone concept in a light studio.",
      image: "img/c5-campaign.webp",
    },
  };
  function updateProduct() {
    const product = products[activeProduct];
    productDialog.dataset.product = activeProduct;
    document.getElementById("product-dialog-label").textContent = product.label;
    document.getElementById("product-dialog-title").textContent = product.title;
    document.getElementById("product-dialog-copy").textContent = product.copy;
    const img = document.getElementById("product-dialog-image");
    img.src = product.image;
    img.alt = product.alt;
  }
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
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    document.getElementById("enquiry-summary").textContent = buildSummary(data);
    document.getElementById("copy-status").textContent = "";
    form.hidden = true;
    result.hidden = false;
    document.getElementById("copy-enquiry").focus();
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
        status.textContent = "Copied. Your enquiry has not been sent.";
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
