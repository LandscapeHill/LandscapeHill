// Garlic Types: season badges next to each variety name, driven by season.js.
(function () {
  const month = new Date().getMonth() + 1;
  document.querySelectorAll(".garlicName").forEach(h => {
    const v = garlicSeason.find(x => x.name === h.innerText.trim());
    if (!v) return;
    const s = seasonState(v, month);
    const b = document.createElement("span");
    b.className = "stockBadge " + s.state;
    b.innerText = s.label;
    h.appendChild(b);
  });
  const now = nowOnStall(month);
  const line = document.getElementById("onStallNow");
  if (line) line.innerHTML = now.length
    ? "<strong>On the stall this month:</strong> " + now.join(", ") + "."
    : "<strong>On the stall this month:</strong> between varieties &ndash; ask us what is coming next.";
})();
