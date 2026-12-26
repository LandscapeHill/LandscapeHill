// Garlic Types: optional stock badges. Add a variety here to show a badge next
// to its name; leave it out (or set it to "") to show nothing.
// Allowed values: "available", "low", "sold out".
const stock = {
  // "White Crookneck": "available",
  // "Perhonnen": "low",
  // "Italian Late": "sold out",
};

document.querySelectorAll(".garlicName").forEach(h => {
  const state = (stock[h.innerText.trim()] || "").toLowerCase();
  if(!state) return;
  const b = document.createElement("span");
  b.className = "stockBadge " + state.replace(/\s+/g, "-");
  b.innerText = state === "low" ? "low stock" : state;
  h.appendChild(b);
});
