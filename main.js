"use strict";

/* Select placeholder colour fix */
const sel = document.getElementById("type-select");
if (sel) {
  sel.addEventListener("change", function () {
    this.classList.toggle("has-value", this.value !== "");
  });
}
